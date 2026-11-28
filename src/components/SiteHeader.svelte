<script lang="ts">
	import { Link, useShared } from "@void/svelte";
	import Button from "./Button.svelte";
	import DownloadButton from "./DownloadButton.svelte";
	import Icon from "./Icon.svelte";
	import { REPO_URL } from "../lib/release-shared";

	const shared = useShared();

	const NAV = [
		{ href: "/", label: "Home", prefix: false },
		{ href: "/themes", label: "Themes", prefix: true },
		{ href: "/releases", label: "Releases", prefix: false },
	] as const;
</script>

<header class="sticky top-0 z-10 bg-bg">
	<div class="wrap flex h-18 items-center gap-4 max-xs:h-16 max-xs:gap-2.5">
		<Link
			class="mr-1 inline-flex h-8 items-center gap-2.5 border-r pr-4 text-title font-semibold tracking-[-0.02em] no-underline max-xs:mr-0 max-xs:border-r-0 max-xs:pr-0"
			href="/"
			aria-label="Hyperion home"
		>
			<img
				class="size-7.5 drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)]"
				src="/app-icon.png"
				width="30"
				height="30"
				alt=""
			/>

			<span class="max-xs:hidden">Hyperion</span>
		</Link>

		<nav
			class="inline-flex gap-0.5 rounded-full border bg-well p-1 inset-shadow-well"
			aria-label="Primary"
		>
			{#each NAV as item (item.href)}
				<Link
					class={[
						"inline-flex h-8 items-center rounded-full border border-transparent px-3.5 text-ui font-medium text-muted no-underline transition-colors duration-200 ease-out hover:text-fg max-xs:px-2.75 max-xs:text-sm",
						"data-void-active:border-line-strong data-void-active:bg-thumb data-void-active:text-fg data-void-active:shadow-thumb data-void-pending:opacity-60",
					]}
					href={item.href}
					activeMatch={item.prefix ? "prefix" : undefined}
				>
					{item.label}
				</Link>
			{/each}
		</nav>

		<div class="ml-auto flex items-center gap-2">
			<Button
				class="max-xs:size-9"
				href={REPO_URL}
				external
				icon
				variant="ghost"
				aria-label="Hyperion on GitHub"
			>
				<Icon name="github" />
			</Button>

			<div class="max-md:hidden">
				<DownloadButton latest={shared.latest} platform={shared.platform} />
			</div>
		</div>
	</div>
</header>
