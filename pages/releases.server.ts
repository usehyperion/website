import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";

import { getReleases } from "../src/lib/releases";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async () => {
	try {
		return { releases: await getReleases(), failed: false };
	} catch {
		return { releases: [], failed: true };
	}
});

export const head = defineHead(() => ({
	title: "Releases",
	meta: [
		{
			name: "description",
			content:
				"Every Hyperion release, with notes and downloads for macOS, Windows, and Linux.",
		},
	],
}));
