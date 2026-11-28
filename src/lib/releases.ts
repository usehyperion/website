import { cached } from "./cache";
import { renderInline, renderMarkdown } from "./markdown";
import type { Arch, OS } from "./platform";
import { REPO, type Installer, type LatestSummary } from "./release-shared";

export { REPO, REPO_URL, recommend, type Installer, type LatestSummary } from "./release-shared";

interface GitHubRelease {
	tag_name: string;
	name: string | null;
	html_url: string;
	body: string | null;
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	created_at: string;
	assets: { name: string; size: number; browser_download_url: string }[];
}

export interface NoteItem {
	scope: string | null;
	/** Conventional-commit type when the notes carry one (feat, fix, …). */
	type?: string | null;
	html: string;
	refs: { label: string; url: string; kind: "commit" | "pr" | "link" }[];
}

export interface NoteSection {
	title: string;
	items: NoteItem[];
}

export interface Release {
	tag: string;
	version: string;
	url: string;
	date: string;
	prerelease: boolean;
	latest: boolean;
	sections: NoteSection[];
	/** Rendered body when it doesn't follow the release-please format. */
	fallbackHtml: string | null;
	installers: Installer[];
}

const FORMATS: Record<string, { os: OS; format: Installer["format"] }> = {
	dmg: { os: "macos", format: "dmg" },
	exe: { os: "windows", format: "exe" },
	msi: { os: "windows", format: "msi" },
	AppImage: { os: "linux", format: "AppImage" },
	deb: { os: "linux", format: "deb" },
	rpm: { os: "linux", format: "rpm" },
};

function toInstaller(asset: GitHubRelease["assets"][number]): Installer | null {
	const ext = asset.name.match(/\.(dmg|exe|msi|AppImage|deb|rpm)$/)?.[1];
	if (!ext) return null; // updater bundles, signatures, latest.json

	const { os, format } = FORMATS[ext];
	const arch: Arch = /aarch64|arm64/i.test(asset.name) ? "arm64" : "x64";

	const archLabel =
		os === "macos"
			? arch === "arm64"
				? "Apple Silicon"
				: "Intel"
			: arch === "arm64"
				? "ARM64"
				: "x64";
	const label = os === "linux" ? `${format} · ${archLabel}` : archLabel;

	return {
		name: asset.name,
		url: asset.browser_download_url,
		size: asset.size,
		os,
		arch,
		format,
		label,
	};
}

const ORDER: Installer["format"][] = ["dmg", "exe", "msi", "AppImage", "deb", "rpm"];

function sortInstallers(list: Installer[]) {
	return [...list].sort(
		(a, b) =>
			ORDER.indexOf(a.format) - ORDER.indexOf(b.format) ||
			(a.arch === b.arch
				? 0
				: a.os === "macos"
					? a.arch === "arm64"
						? -1
						: 1
					: a.arch === "x64"
						? -1
						: 1),
	);
}

const TRAILING_REF = /\s*\(\[([^\]]+)\]\(([^)\s]+)\)\)\s*$/;

function parseItem(line: string): NoteItem {
	let text = line.trim();
	const refs: NoteItem["refs"] = [];

	let match: RegExpMatchArray | null;
	while ((match = text.match(TRAILING_REF))) {
		const [, label, url] = match;
		const kind = /^[0-9a-f]{7,40}$/.test(label)
			? "commit"
			: /^#\d+$/.test(label)
				? "pr"
				: "link";
		refs.unshift({ label, url, kind });
		text = text.slice(0, match.index).trimEnd();
	}

	// GitHub's generated notes: "feat(chat): pinned messages by @user in <pull url>"
	const generated = text.match(
		/^(.*?)\s+by\s+@[\w-]+\s+in\s+(https:\/\/github\.com\/\S+\/pull\/(\d+))$/,
	);
	if (generated) {
		refs.push({ label: `#${generated[3]}`, url: generated[2], kind: "pr" });
		text = generated[1];
	}

	let scope: string | null = null;
	let type: string | null = null;

	const bold = text.match(/^\*\*([^*]+?):\*\*\s*(.*)$/);
	const conventional = text.match(/^(\w+)(?:\(([^)]+)\))?!?:\s+(.*)$/);

	if (bold) {
		scope = bold[1];
		text = bold[2];
	} else if (conventional) {
		type = conventional[1].toLowerCase();
		scope = conventional[2] ?? null;
		text = conventional[3];
	}

	// Release notes start lower-case ("jump to replies"); sentence-case them.
	text = text.charAt(0).toUpperCase() + text.slice(1);

	return { scope, type, html: renderInline(text), refs };
}

function parseNotes(body: string): NoteSection[] {
	const sections: NoteSection[] = [];
	let current: NoteSection | null = null;

	for (const raw of body.split(/\r?\n/)) {
		const heading = raw.match(/^#{2,4}\s+(.+?)\s*$/);

		if (heading) {
			// The "## [0.14.0](compare-url) (date)" line repeats the header.
			if (/^\[?\d+\.\d+/.test(heading[1])) continue;
			current = { title: heading[1], items: [] };
			sections.push(current);
			continue;
		}

		const bullet = raw.match(/^\s*[*-]\s+(.+)$/);
		if (bullet) {
			if (!current) {
				current = { title: "Changes", items: [] };
				sections.push(current);
			}
			current.items.push(parseItem(bullet[1]));
		}
	}

	return sections.filter((section) => section.items.length > 0).flatMap(regroup);
}

const TYPE_SECTIONS: Record<string, string> = {
	feat: "Features",
	fix: "Bug Fixes",
	perf: "Performance",
};

// Split a generated "What's Changed" list into the same groups release-please uses.
function regroup(section: NoteSection): NoteSection[] {
	if (!section.items.some((item) => item.type)) return [section];

	const groups = new Map<string, NoteItem[]>();
	for (const item of section.items) {
		const title = (item.type && TYPE_SECTIONS[item.type]) || "Other changes";
		groups.set(title, [...(groups.get(title) ?? []), item]);
	}

	const order = ["Features", "Bug Fixes", "Performance", "Other changes"];
	return order
		.filter((title) => groups.has(title))
		.map((title) => ({ title, items: groups.get(title)! }));
}

export async function getReleases(): Promise<Release[]> {
	const data = await cached<GitHubRelease[]>(
		`https://api.github.com/repos/${REPO}/releases?per_page=100`,
		{ ttl: 300 },
	);

	const published = data.filter((release) => !release.draft);
	const latestTag = published.find((release) => !release.prerelease)?.tag_name;

	return published.map((release) => {
		const body = release.body?.trim() ?? "";
		const sections = parseNotes(body);

		return {
			tag: release.tag_name,
			version: release.tag_name.replace(/^v/, ""),
			url: release.html_url,
			date: release.published_at ?? release.created_at,
			prerelease: release.prerelease,
			latest: release.tag_name === latestTag,
			sections,
			fallbackHtml: sections.length === 0 && body ? renderMarkdown(body) : null,
			installers: sortInstallers(release.assets.map(toInstaller).filter((i) => i !== null)),
		};
	});
}

export async function getLatest(): Promise<LatestSummary | null> {
	const latest = (await getReleases()).find((release) => release.latest);
	if (!latest) return null;

	return {
		version: latest.version,
		date: latest.date,
		url: latest.url,
		installers: latest.installers,
	};
}
