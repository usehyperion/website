import { defineHead } from "void";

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
