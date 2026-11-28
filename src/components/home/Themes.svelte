<script lang="ts">
	import ThemeCard from "../ThemeCard.svelte";
	import { THEMES_REPO_URL, type ThemeSummary } from "../../lib/theme-shared";
	import Button from "../Button.svelte";
	import Icon from "../Icon.svelte";

	interface Props {
		themes: ThemeSummary[];
	}

	const { themes }: Props = $props();

	const featured = $derived(themes.slice(0, 3));
</script>

<section class="wrap pt-[clamp(72px,9vw,128px)]" aria-labelledby="themes-title">
	<div class="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
		<div class="grid max-w-[40em] gap-3.5">
			<h2 id="themes-title" class="text-headline font-semibold">
				Change how Hyperion looks.
			</h2>

			<p class="max-w-[34em] text-lede text-muted">
				Themes are plain CSS that restyle the whole app. Install one of these, or write your
				own and send it to the themes repository.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-x-5 gap-y-3">
			<Button href="/themes" route class="[&_svg]:size-4">
				Browse themes <Icon name="arrowRight" />
			</Button>

			<a
				class="group inline-flex items-center gap-1.5 font-medium text-muted no-underline"
				href={THEMES_REPO_URL}
				target="_blank"
				rel="noreferrer noopener"
			>
				Submit yours

				<span
					class="transition-transform duration-200 ease-out group-hover:translate-x-0.75"
				>
					<Icon name="arrowUpRight" size={16} />
				</span>
			</a>
		</div>
	</div>

	{#if featured.length}
		<ul class="grid gap-4 md:grid-cols-3">
			{#each featured as theme (theme.id)}
				<li class="grid"><ThemeCard {theme} /></li>
			{/each}
		</ul>
	{/if}
</section>
