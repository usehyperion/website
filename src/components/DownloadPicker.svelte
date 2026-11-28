<script lang="ts">
	import { OS_LABEL, OS_ORDER, type OS, type Platform } from "../lib/platform";
	import { recommend, type LatestSummary } from "../lib/release-shared";
	import { formatBytes, formatDate } from "../lib/format";
	import Button from "./Button.svelte";
	import Icon from "./Icon.svelte";
	import Segmented from "./Segmented.svelte";

	interface Props {
		latest: LatestSummary;
		platform: Platform;
	}

	const { latest, platform }: Props = $props();

	let os = $derived<OS>(platform.os ?? "macos");

	const available = $derived(OS_ORDER.filter((os) => latest.installers.some((i) => i.os === os)));
	const installers = $derived(latest.installers.filter((i) => i.os === os));
	const recommended = $derived(
		recommend(latest.installers, {
			os,
			arch: os === platform.os ? platform.arch : os === "macos" ? "arm64" : "x64",
		}),
	);
</script>

<div class="panel grid gap-3 p-3">
	<div class="flex flex-wrap items-center justify-between gap-3 px-1 pt-1">
		<Segmented
			label="Operating system"
			options={available.map((value) => ({ value, label: OS_LABEL[value] }))}
			bind:value={os}
		/>

		<p class="pr-2 font-mono text-caption text-subtle tabular-nums">
			v{latest.version} · {formatDate(latest.date)}
		</p>
	</div>

	<ul class="well overflow-hidden" aria-label="{OS_LABEL[os]} downloads">
		{#each installers as installer (installer.name)}
			{const primary = installer === recommended}
			<li
				class="grid grid-cols-[1fr_auto_auto] items-center gap-5 px-4 py-3.5 not-first:border-t max-xs:grid-cols-[1fr_auto] max-xs:gap-x-3 max-xs:gap-y-1"
			>
				<div class="grid min-w-0 gap-0.5">
					<span class="font-medium">{installer.label}</span>
					<span class="truncate font-mono text-caption text-subtle tabular-nums"
						>{installer.name}</span
					>
				</div>

				<span
					class="font-mono text-caption text-muted tabular-nums max-xs:row-start-2 max-xs:text-xs"
					>{formatBytes(installer.size)}</span
				>

				<Button
					href={installer.url}
					download
					size="sm"
					variant={primary ? "light" : "default"}
					class="max-xs:col-start-2 max-xs:row-span-2 max-xs:row-start-1"
				>
					<Icon name="download" />
					Download <span class="sr-only">{installer.name}</span>
				</Button>
			</li>
		{/each}
	</ul>

	{#if os === "linux"}
		<p class="px-1.5 pb-1 text-sm text-subtle">
			Linux builds run but haven't been thoroughly tested yet.
		</p>
	{:else if os === "macos"}
		<p class="px-1.5 pb-1 text-sm text-subtle">
			Not sure which Mac you have? Apple menu → About This Mac. "Chip: Apple M…" means Apple
			Silicon.
		</p>
	{/if}
</div>
