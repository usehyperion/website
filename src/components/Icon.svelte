<script lang="ts" module>
	const paths = {
		download: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14",
		arrowRight: "M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5",
		arrowUpRight: "M7.5 16.5l9-9m0 0H9m7.5 0V15",
		chevronRight: "M9.5 6.5 15 12l-5.5 5.5",
		plus: "M12 5.5v13M5.5 12h13",
		minus: "M5.5 12h13",
		folder: "M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z",
		refresh: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3m2.2-2.2v4.2h-4.2",
		terminal: "M5 7.5 9.5 12 5 16.5M12 17h7",
		sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-12.5V5m0 14v1.5M3.5 12H5m14 0h1.5M6 6l1 1m10 10 1 1M6 18l1-1M17 7l1-1",
		moon: "M19.5 14.2A7.5 7.5 0 0 1 9.8 4.5a7.5 7.5 0 1 0 9.7 9.7Z",
		check: "m5.5 12.5 4 4 9-9.5",
	} as const;

	export type IconName = keyof typeof paths | "github";
</script>

<script lang="ts">
	interface Props {
		name: IconName;
		size?: number;
		label?: string;
	}

	let { name, size = 18, label }: Props = $props();
</script>

{#if name === "github"}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="currentColor"
		role={label ? "img" : undefined}
		aria-label={label}
		aria-hidden={label ? undefined : "true"}
	>
		<path
			d="M12 1.8a10.2 10.2 0 0 0-3.2 19.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.3-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.2 10.2 0 0 0 12 1.8Z"
		/>
	</svg>
{:else}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.6"
		stroke-linecap="round"
		stroke-linejoin="round"
		role={label ? "img" : undefined}
		aria-label={label}
		aria-hidden={label ? undefined : "true"}
	>
		<path d={paths[name]} />
	</svg>
{/if}
