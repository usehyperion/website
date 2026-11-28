<script lang="ts">
	import "./style.css";
	import type { Snippet } from "svelte";

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();
</script>

<main id="main">
	{@render children()}
</main>
