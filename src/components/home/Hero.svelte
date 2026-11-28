<script lang="ts">
	import { useShared } from "@void/svelte";
	import Button from "../Button.svelte";
	import DownloadButton from "../DownloadButton.svelte";
	import { recommend, REPO_URL } from "../../lib/release-shared";
	import Icon from "../Icon.svelte";

	const shared = useShared();

	const heroInstaller = $derived(
		shared.latest ? recommend(shared.latest.installers, shared.platform) : null,
	);
</script>

<section class="wrap pt-[clamp(32px,5vw,64px)]" aria-labelledby="hero-title">
	<div class="grid max-w-190 gap-5.5">
		<h1 id="hero-title" class="max-w-[13em] text-display font-semibold">
			Many chats, one window.
		</h1>

		<p class="max-w-[34em] text-lede text-muted">
			A sleek, batteries-included chat client for Twitch. Split channels side by side, pin the
			ones you live in, and get 7TV, BTTV, and FFZ emotes without installing an extension.
		</p>

		<div class="mt-1.5 flex flex-wrap gap-2.5">
			<DownloadButton latest={shared.latest} platform={shared.platform} size="lg" />

			<Button href={REPO_URL} external size="lg">
				<Icon name="github" />
				View source
			</Button>
		</div>

		<p
			class="flex flex-wrap gap-y-1.5 font-mono text-caption text-subtle tabular-nums [&>*+*]:before:mx-2.5 [&>*+*]:before:content-['·']"
		>
			{#if shared.latest}
				<span>v{shared.latest.version}</span>
				{#if heroInstaller}<span>{heroInstaller.label}</span>{/if}

				<a href="#download" class="text-muted hover:text-fg">
					{shared.platform.mobile ? "Desktop only: see builds" : "Other platforms"}
				</a>
			{:else}
				<span>macOS · Windows · Linux</span>
			{/if}
		</p>
	</div>

	<figure
		class="panel mt-[clamp(36px,4.5vw,52px)] animate-rise p-3 motion-reduce:animate-none max-sm:p-2"
	>
		<div
			class="well relative isolate overflow-hidden bg-black p-[clamp(20px,5vw,36px)] max-sm:h-[108vw] max-sm:pt-4 max-sm:pr-0 max-sm:pb-0 max-sm:pl-4"
		>
			<img
				class="absolute inset-0 size-full object-cover"
				src="/hero-bg.webp"
				width="1920"
				alt=""
				fetchpriority="high"
			/>

			<!-- Mobile -->
			<img
				class="relative h-auto w-full rounded-chip shadow-shot outline outline-white/10 -outline-offset-1 max-sm:w-[230%] max-sm:max-w-none max-sm:rounded-none max-sm:rounded-tl-lg"
				src="/hero.webp"
				width="1920"
				alt="Hyperion with two channels' chats open side by side in splits, followed channels in the sidebar, and a pinned message at the top of the right-hand chat."
				fetchpriority="high"
			/>
		</div>
	</figure>
</section>
