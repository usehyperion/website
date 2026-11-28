<script lang="ts">
	import type { ThemeSummary } from "../lib/theme-shared";

	interface Props {
		theme: ThemeSummary;
	}

	const { theme }: Props = $props();
</script>

<article
	class="panel group relative grid grid-rows-[auto_1fr] gap-1 p-2.5 transition-[border-color] duration-250 ease-out hover:border-line-strong"
>
	<div class="well aspect-[1.59] overflow-hidden">
		{#if theme.previewUrl}
			<img
				class="size-full object-cover object-top transition-transform duration-450 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
				src={theme.previewUrl}
				alt="Hyperion with the {theme.name} theme installed."
				width="2940"
				height="1846"
				loading="lazy"
				decoding="async"
			/>
		{:else}
			<p class="grid size-full place-items-center text-sm text-subtle">No preview yet</p>
		{/if}
	</div>

	<div class="grid content-start gap-1.5 px-2 pt-3 pb-1.5">
		<div class="flex items-baseline justify-between gap-3">
			<h3 class="text-title font-semibold">{theme.name}</h3>

			<span class="font-mono text-caption text-subtle tabular-nums">v{theme.version}</span>
		</div>

		{#if theme.description}
			<p class="text-ui text-muted">{theme.description}</p>
		{/if}

		<p class="mt-1 text-sm text-subtle">by {theme.author}</p>
	</div>
</article>
