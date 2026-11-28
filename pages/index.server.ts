import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";

import { getReleases } from "../src/lib/releases";
import { listThemes } from "../src/lib/themes";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async () => {
	const [releases, themes] = await Promise.all([
		getReleases().catch(() => []),
		listThemes().catch(() => []),
	]);

	return {
		latest: releases.find((release) => release.latest) ?? null,
		themes,
	};
});

export const head = defineHead(() => ({
	title: "Hyperion: a native chat client for Twitch",
	meta: [
		{
			name: "description",
			content:
				"A sleek, batteries-included chat client for Twitch. Splits, tabs, and pinned channels keep every chat you follow in one window.",
		},
	],
}));
