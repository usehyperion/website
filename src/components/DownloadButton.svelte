<script lang="ts">
	import { OS_LABEL, type Platform } from "../lib/platform";
	import { recommend, type LatestSummary } from "../lib/release-shared";
	import Button from "./Button.svelte";
	import Icon from "./Icon.svelte";

	interface Props {
		latest: LatestSummary | null;
		platform: Platform;
		size?: "md" | "lg";
	}

	const { latest, platform, size = "md" }: Props = $props();

	const installer = $derived(latest ? recommend(latest.installers, platform) : null);
	const text = $derived(
		installer && platform.os ? `Download for ${OS_LABEL[platform.os]}` : "Download",
	);
</script>

<Button
	href={installer ? installer.url : "/#download"}
	download={installer ? true : undefined}
	variant="light"
	{size}
>
	<Icon name="download" />
	{text}
</Button>
