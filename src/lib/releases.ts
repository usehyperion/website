import { cached } from "./cache";
import type { Arch, OS } from "./platform";
import { REPO, type Installer, type LatestSummary } from "./release-shared";

export { REPO, REPO_URL, recommend, type Installer, type LatestSummary } from "./release-shared";

interface GitHubRelease {
	tag_name: string;
	name: string | null;
	html_url: string;
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	created_at: string;
	assets: { name: string; size: number; browser_download_url: string }[];
}

export interface Release {
	tag: string;
	version: string;
	url: string;
	date: string;
	prerelease: boolean;
	latest: boolean;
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

export async function getReleases(): Promise<Release[]> {
	const data = await cached<GitHubRelease[]>(
		`https://api.github.com/repos/${REPO}/releases?per_page=100`,
		{ ttl: 300 },
	);

	const published = data.filter((release) => !release.draft);
	const latestTag = published.find((release) => !release.prerelease)?.tag_name;

	return published.map((release) => ({
		tag: release.tag_name,
		version: release.tag_name.replace(/^v/, ""),
		url: release.html_url,
		date: release.published_at ?? release.created_at,
		prerelease: release.prerelease,
		latest: release.tag_name === latestTag,
		installers: sortInstallers(release.assets.map(toInstaller).filter((i) => i !== null)),
	}));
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
