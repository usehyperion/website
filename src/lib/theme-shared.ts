export const THEMES_REPO = "usehyperion/themes";
export const THEMES_REPO_URL = `https://github.com/${THEMES_REPO}`;

export interface ThemeSummary {
	id: string;
	name: string;
	description: string;
	author: string;
	version: string;
	repository: string | null;
	previewUrl: string | null;
}
