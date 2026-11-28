<script lang="ts">
	import "./style.css";
	import type { Snippet } from "svelte";

	import SiteFooter from "../src/components/SiteFooter.svelte";
	import SiteHeader from "../src/components/SiteHeader.svelte";

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();
</script>

<a
	class="absolute -top-15 left-3 z-20 rounded-full bg-light px-3.5 py-2 font-medium text-on-light no-underline focus:top-3"
	href="#main"
>
	Skip to content
</a>

<SiteHeader />

<main id="main">
	{@render children()}
</main>

<SiteFooter />
