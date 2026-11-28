<script lang="ts">
	import Button from "../src/components/Button.svelte";
	import type { ErrorPageProps } from "@void/svelte";

	const { error }: ErrorPageProps = $props();
</script>

<div class="wrap grid justify-items-start gap-4.5 pt-[clamp(64px,12vw,160px)]">
	<p class="font-mono text-caption text-subtle tabular-nums">{error.status}</p>

	<h1 class="text-display font-semibold">Nothing here.</h1>

	<p class="max-w-[34em] text-lede text-muted">
		{error.message && error.status === 404
			? error.message
			: "That page doesn't exist, or it moved."}
	</p>

	<div class="mt-2 flex gap-2.5">
		<Button href="/" route variant="light">Go home</Button>
		<Button href="/themes" route>Browse themes</Button>
	</div>
</div>
