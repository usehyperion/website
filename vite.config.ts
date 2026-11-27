import { defineConfig } from "vite";
import { voidPlugin } from "void";
import { voidSvelte } from "@void/svelte/plugin";
import tailwindcss from "@tailwindcss/vite";

// Pre-bundle these at startup: discovering them on the first request re-optimizes
// mid-render and loads a second copy of Svelte for that request.
const prebundle = [
	"@ui-sdk/svelte/accordion",
	"@ui-sdk/svelte/button",
	"@ui-sdk/svelte/collapsible",
	"@ui-sdk/svelte/segmented-control",
	"@ui-sdk/svelte/tabs",
];

export default defineConfig({
	plugins: [tailwindcss(), voidPlugin(), voidSvelte()],
	optimizeDeps: {
		include: prebundle,
	},
	environments: {
		void_worker: {
			optimizeDeps: {
				include: prebundle,
			},
		},
	},
});
