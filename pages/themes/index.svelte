<script lang="ts">
	import Button from "../../src/components/Button.svelte";
	import Icon from "../../src/components/Icon.svelte";
	import ThemeCard from "../../src/components/ThemeCard.svelte";
	import { THEMES_REPO_URL } from "../../src/lib/theme-shared";
	import type { Props } from "./index.server";

	let { themes, failed }: Props = $props();
</script>

<div class="wrap pt-[clamp(40px,6vw,72px)]">
	<header class="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
		<div class="grid max-w-[40em] gap-3.5">
			<h1 class="text-display font-semibold">Themes</h1>

			<p class="max-w-[34em] text-lede text-muted">
				Each theme is a folder with a <code>manifest.json</code> and a <code>main.css</code>
				that restyles the app, plus any stylesheets, fonts, or icons it brings. Pick one, download
				it, and drop it into the app's themes folder.
			</p>
		</div>

		<p class="pb-1.5 font-mono text-caption text-subtle tabular-nums">
			{themes.length}
			{themes.length === 1 ? "theme" : "themes"}
		</p>
	</header>

	{#if failed}
		<div class="panel grid justify-items-start gap-4 p-6 text-muted">
			<p>The theme registry didn't respond. Try again in a minute, or browse it on GitHub.</p>

			<Button href={THEMES_REPO_URL} external>
				Open usehyperion/themes <Icon name="arrowUpRight" />
			</Button>
		</div>
	{:else}
		<ul class="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-4">
			{#each themes as theme (theme.id)}
				<li class="grid"><ThemeCard {theme} /></li>
			{/each}

			<li class="grid">
				<article
					class="grid min-h-full content-between justify-items-start gap-6 rounded-well border p-7"
				>
					<div class="grid gap-2.5">
						<h2 class="text-xl font-semibold tracking-[-0.02em]">Make your own</h2>

						<p class="text-ui text-muted">
							Copy an existing theme, change its stylesheets, and open a pull request
							against
							<span class="font-mono text-caption tabular-nums">
								usehyperion/themes
							</span>.
						</p>
					</div>

					<Button href={THEMES_REPO_URL} external>
						<Icon name="github" />
						Submit a theme
					</Button>
				</article>
			</li>
		</ul>
	{/if}
</div>
