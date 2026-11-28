import type { Arch, OS, Platform } from "./platform";

export const REPO = "usehyperion/hyperion";
export const REPO_URL = `https://github.com/${REPO}`;

export interface Installer {
	name: string;
	url: string;
	size: number;
	os: OS;
	arch: Arch;
	format: "dmg" | "exe" | "msi" | "AppImage" | "deb" | "rpm";
	/** e.g. "Apple Silicon", "x64", "AppImage · ARM64" */
	label: string;
}

export interface LatestSummary {
	version: string;
	date: string;
	url: string;
	installers: Installer[];
}

/** The installer to put behind the one-click button. */
export function recommend(installers: Installer[], platform: Pick<Platform, "os" | "arch">) {
	if (!platform.os) return null;

	const forOS = installers.filter((i) => i.os === platform.os);

	return forOS.find((i) => i.arch === platform.arch) ?? forOS[0] ?? null;
}
