<script lang="ts">
	import { Link } from "@void/svelte";
	import { formatDate } from "../../lib/format";
	import type { Release } from "../../lib/releases";
	import Icon from "../Icon.svelte";

	interface Props {
		latest: Release;
	}

	const { latest }: Props = $props();

	const changes = $derived.by(() => {
		const changes = [];

		for (const section of latest.sections) {
			let kind: string;

			if (/fix/i.test(section.title)) {
				kind = "Fix";
			} else if (/feat/i.test(section.title)) {
				kind = "New";
			} else {
				kind = section.title;
			}

			for (const item of section.items) {
				changes.push({ ...item, kind });
			}
		}

		return changes;
	});
</script>

<section class="wrap pt-[clamp(72px,9vw,128px)]" aria-labelledby="latest-title">
	<div class="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
		<div class="grid max-w-[40em] gap-3.5">
			<h2 id="latest-title" class="text-headline font-semibold">
				What's new in {latest.version}
			</h2>

			<p class="max-w-[34em] text-lede text-muted">
				Released {formatDate(latest.date)}. Updates install automatically.
			</p>
		</div>

		<Link
			class="group inline-flex items-center gap-1.5 font-medium text-fg no-underline"
			href="/releases"
		>
			All releases

			<span class="transition-transform duration-200 ease-out group-hover:translate-x-0.75">
				<Icon name="arrowRight" size={16} />
			</span>
		</Link>
	</div>

	<div class="panel p-2.5">
		<ul class="well">
			{#each changes.slice(0, 7) as change (change.html + change.refs
					.map((ref) => ref.label)
					.join())}
				<li
					class="grid grid-cols-[56px_1fr] items-baseline gap-4 px-4 py-3.5 not-first:border-t max-sm:grid-cols-[44px_1fr] max-sm:gap-3 max-sm:p-3"
				>
					<span
						class="inline-flex h-6 items-center justify-self-start rounded-full border border-line-strong bg-raised px-2.25 font-mono text-xs leading-none font-medium whitespace-nowrap max-sm:px-1.75 {change.kind ===
						'New'
							? 'text-fg'
							: 'text-muted'}"
					>
						{change.kind}
					</span>

					<span class="text-fg [&_code]:text-[0.8125em]">
						{#if change.scope}<span
								class="mr-2.5 font-mono text-caption text-muted tabular-nums"
								>{change.scope}</span
							>{/if}
						{@html change.html}
					</span>
				</li>
			{/each}
		</ul>

		{#if changes.length > 7}
			<Link
				class="flex items-center gap-1.5 px-4 pt-3.5 pb-1.5 text-ui text-muted no-underline hover:text-fg"
				href="/releases"
			>
				{changes.length - 7} more changes in this release
				<Icon name="arrowRight" size={16} />
			</Link>
		{/if}
	</div>
</section>
