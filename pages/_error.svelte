<script lang="ts">
	import Button from "../src/components/Button.svelte";
	import type { ErrorPageProps } from "@void/svelte";

	const { error }: ErrorPageProps = $props();

	const DEFAULT_ERR_MSG =
		"An unexpected error stopped this page from loading. Try again in a moment.";
</script>

<div class="wrap grid justify-items-start gap-4.5 pt-[clamp(64px,12vw,160px)]">
	<p class="font-mono text-caption text-subtle tabular-nums">{error.status}</p>

	<h1 class="text-display font-semibold">
		{error.status === 404 ? "Nothing here." : "Something broke."}
	</h1>

	<p class="max-w-[34em] text-lede text-muted">
		{error.message || DEFAULT_ERR_MSG}
	</p>

	<div class="mt-2">
		<Button href="/" route variant="light">Go home</Button>
	</div>
</div>
