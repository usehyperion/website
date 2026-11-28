import { cached } from "./cache";
import { renderMarkdown } from "./markdown";
import { THEMES_REPO, THEMES_REPO_URL, type ThemeSummary } from "./theme-shared";

export { THEMES_REPO, THEMES_REPO_URL, type ThemeSummary } from "./theme-shared";

const BRANCH = "main";
const RAW = `https://raw.githubusercontent.com/${THEMES_REPO}/${BRANCH}`;

// Mirrors the app's validation in hyperion/src/lib/themes.ts.
const ID_REGEX = /^[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?$/i;

export interface ThemeDetail extends ThemeSummary {
	readmeHtml: string | null;
	sourceUrl: string;
	files: string[];
}

// Kept out of downloads: the app never reads them.
const NOT_INSTALLED = new Set(["preview.png", "README.md"]);
const MAX_FILES = 200;

function text(value: unknown, max: number, fallback: string) {
	if (typeof value !== "string") return fallback;

	const clean = value
		.replace(/[\p{Cc}\p{Cf}]/gu, "")
		.trim()
		.slice(0, max);

	return clean || fallback;
}

function httpUrl(value: unknown) {
	if (typeof value !== "string") return null;

	try {
		const url = new URL(value.trim());
		return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
	} catch {
		return null;
	}
}

type Tree = { tree: { path: string; type: "blob" | "tree"; size?: number }[] };

async function index() {
	const { tree } = await cached<Tree>(
		`https://api.github.com/repos/${THEMES_REPO}/git/trees/${BRANCH}?recursive=1`,
		{ ttl: 600 },
	);

	const files = new Map<string, string[]>();

	for (const entry of tree) {
		const match = entry.path.match(/^themes\/([^/]+)\/(.+)$/);
		if (!match || entry.type !== "blob" || !ID_REGEX.test(match[1])) continue;
		files.set(match[1], [...(files.get(match[1]) ?? []), match[2]]);
	}

	// A theme needs both files to load in the app.
	for (const [id, list] of files) {
		if (!list.includes("manifest.json") || !list.includes("main.css")) files.delete(id);
	}

	return files;
}

export const rawUrl = (id: string, file: string) =>
	`${RAW}/themes/${id}/${file.split("/").map(encodeURIComponent).join("/")}`;

async function load(id: string, files: string[]): Promise<ThemeSummary | null> {
	try {
		const manifest = await cached<Record<string, unknown>>(rawUrl(id, "manifest.json"), {
			ttl: 600,
		});

		const name = text(manifest.name, 64, "");
		if (!name) return null;

		return {
			id,
			name,
			description: text(manifest.description, 256, ""),
			author: text(manifest.author, 64, "Unknown"),
			version: text(manifest.version, 32, "0.0.0"),
			repository: httpUrl(manifest.repository),
			previewUrl: files.includes("preview.png") ? rawUrl(id, "preview.png") : null,
		};
	} catch {
		return null;
	}
}

export async function listThemes(): Promise<ThemeSummary[]> {
	const files = await index();
	const themes = await Promise.all([...files].map(([id, list]) => load(id, list)));

	return themes
		.filter((theme): theme is ThemeSummary => theme !== null)
		.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getTheme(id: string): Promise<ThemeDetail | null> {
	if (!ID_REGEX.test(id)) return null;

	const list = (await index()).get(id);
	if (!list) return null;

	const theme = await load(id, list);
	if (!theme) return null;

	let readmeHtml: string | null = null;
	if (list.includes("README.md")) {
		const readme = await cached<string | null>(rawUrl(id, "README.md"), {
			ttl: 600,
			as: "text",
			optional: true,
		});
		// Drop a leading H1 that only repeats the theme's name.
		const body = readme?.replace(/^#\s+.+\n+/, "").trim();
		if (body && body !== theme.description) readmeHtml = renderMarkdown(body);
	}

	return {
		...theme,
		readmeHtml,
		sourceUrl: `${THEMES_REPO_URL}/tree/${BRANCH}/themes/${id}`,
		files: list.filter((file) => !NOT_INSTALLED.has(file)).slice(0, MAX_FILES),
	};
}
