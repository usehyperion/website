import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";

import { getReleases } from "../src/lib/releases";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async () => {
	const releases = await getReleases().catch(() => []);

	return {
		latest: releases.find((release) => release.latest) ?? null,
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
