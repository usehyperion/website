export type OS = "macos" | "windows" | "linux";
export type Arch = "arm64" | "x64";

export interface Platform {
	os: OS | null;
	arch: Arch;
	mobile: boolean;
}

export const OS_LABEL: Record<OS, string> = {
	macos: "macOS",
	windows: "Windows",
	linux: "Linux",
};

export const OS_ORDER: OS[] = ["macos", "windows", "linux"];

export function detectPlatform(ua: string): Platform {
	const mobile = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
	const armHint = /arm64|aarch64/i.test(ua);

	if (mobile) {
		return { os: null, arch: "arm64", mobile };
	}

	// Mac user agents report "Intel" on every machine, so default to Apple
	// Silicon.
	if (/Macintosh|Mac OS X/i.test(ua)) {
		return { os: "macos", arch: "arm64", mobile };
	}

	if (/Windows/i.test(ua)) {
		return { os: "windows", arch: armHint ? "arm64" : "x64", mobile };
	}

	if (/Linux|X11|CrOS/i.test(ua)) {
		return { os: "linux", arch: armHint ? "arm64" : "x64", mobile };
	}

	return { os: null, arch: "x64", mobile };
}
