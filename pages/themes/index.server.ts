import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";

import { listThemes } from "../../src/lib/themes";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async () => {
	try {
		return { themes: await listThemes(), failed: false };
	} catch {
		return { themes: [], failed: true };
	}
});

export const head = defineHead(() => ({
	title: "Themes",
	meta: [
		{
			name: "description",
			content: "Themes for Hyperion, with screenshots and one-click downloads.",
		},
	],
}));
