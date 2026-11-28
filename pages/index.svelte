<script lang="ts">
	import FeatureAccordion from "../src/components/FeatureAccordion.svelte";
	import type { Props } from "./index.server";
	import LatestRelease from "../src/components/home/LatestRelease.svelte";
	import Hero from "../src/components/home/Hero.svelte";
	import Themes from "../src/components/home/Themes.svelte";
	import Download from "../src/components/home/Download.svelte";

	let { latest, themes }: Props = $props();
</script>

<Hero />

<section
	id="features"
	class="wrap grid items-start gap-x-16 gap-y-8 pt-[clamp(72px,9vw,128px)] min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
	aria-labelledby="features-title"
>
	<div class="grid gap-3.5 min-[900px]:sticky min-[900px]:top-26">
		<h2 id="features-title" class="text-headline font-semibold">
			Built for more than one stream.
		</h2>

		<p class="max-w-[34em] text-lede text-muted">
			Hyperion is a desktop app that keeps every chat you follow open at once, with moderation
			tools for the channels you help run.
		</p>
	</div>

	<FeatureAccordion />
</section>

<Themes {themes} />

{#if latest}
	<LatestRelease {latest} />
{/if}

<Download />
