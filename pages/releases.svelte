<script lang="ts">
	import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/svelte/collapsible";

	import Button from "../src/components/Button.svelte";
	import Icon from "../src/components/Icon.svelte";
	import { formatBytes, formatDate } from "../src/lib/format";
	import { OS_LABEL, OS_ORDER } from "../src/lib/platform";
	import { REPO_URL } from "../src/lib/release-shared";
	import type { Props } from "./releases.server";

	let { releases, failed }: Props = $props();

	const anchor = (version: string) => `v${version}`;

	const MONO = "font-mono text-caption tabular-nums";
	const TAG =
		"inline-flex h-6 items-center rounded-full border border-line-strong bg-raised px-[9px] font-mono text-xs leading-none font-medium whitespace-nowrap";
	const TRIGGER =
		"group/trigger flex w-fit cursor-pointer items-center gap-2 rounded-lg px-2.5 pt-2 pb-1.5 text-ui/[1.2] font-medium text-muted hover:text-fg [&_svg]:text-subtle";
	const PANEL =
		"h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-300 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none";

	function grouped(installers: Props["releases"][number]["installers"]) {
		return OS_ORDER.map((os) => ({ os, items: installers.filter((i) => i.os === os) })).filter(
			(group) => group.items.length > 0,
		);
	}
</script>

{#snippet notes(release: Props["releases"][number])}
	<div class="well px-5 py-1.5 max-xs:px-3.5 max-xs:py-1">
		{#if release.sections.length}
			{#each release.sections as section (section.title)}
				<section class="py-3.5 not-first:border-t">
					<h3 class="mb-2 text-caption font-medium text-muted">{section.title}</h3>

					<ul class="grid gap-2">
						{#each section.items as item (item.html + item.refs
								.map((ref) => ref.label)
								.join())}
							<li class="leading-normal">
								{#if item.scope}<span
										class="mr-2 inline-block rounded-md border bg-raised px-1.75 py-px font-mono text-xs text-muted"
										>{item.scope}</span
									>{/if}

								<span class="[&_code]:text-[0.8125em]">{@html item.html}</span>

								{#each item.refs as ref (ref.url)}
									<a
										class="ml-2 font-mono text-xs text-subtle no-underline hover:text-fg hover:underline"
										href={ref.url}
										target="_blank"
										rel="noreferrer noopener">{ref.label}</a
									>
								{/each}
							</li>
						{/each}
					</ul>
				</section>
			{/each}
		{:else if release.fallbackHtml}
			<div class="prose py-3.5">{@html release.fallbackHtml}</div>
		{:else}
			<p class="py-3.5 text-subtle">No notes for this release.</p>
		{/if}
	</div>
{/snippet}

<div class="wrap pt-[clamp(40px,6vw,72px)]">
	<header class="mb-9 grid max-w-[40em] gap-3.5">
		<h1 class="text-display font-semibold">Releases</h1>

		<p class="max-w-[34em] text-lede text-muted">
			Everything that has shipped, newest first. The app updates itself, so you only need
			these for a fresh install or an older build.
		</p>
	</header>

	{#if failed}
		<div class="panel grid justify-items-start gap-4 p-6 text-muted">
			<p>GitHub didn't respond, so the release list couldn't load. It's also on GitHub.</p>

			<Button href="{REPO_URL}/releases" external>
				View releases on GitHub <Icon name="arrowUpRight" />
			</Button>
		</div>
	{:else}
		<div class="grid items-start gap-12 min-[900px]:grid-cols-[168px_minmax(0,1fr)]">
			<nav
				class="sticky top-23 max-h-[calc(100svh-120px)] overflow-y-auto max-[899px]:hidden"
				aria-label="Versions"
			>
				<ul class="grid gap-0.5">
					{#each releases as release (release.tag)}
						<li>
							<a
								class="flex items-baseline justify-between gap-2 rounded-lg px-2.5 py-1.5 text-muted no-underline hover:bg-raised hover:text-fg"
								href="#{anchor(release.version)}"
							>
								<span class={MONO}>{release.version}</span>
								<span class="font-mono text-micro text-subtle tabular-nums"
									>{formatDate(release.date)}</span
								>
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<ol class="grid gap-5">
				{#each releases as release, i (release.tag)}
					<li id={anchor(release.version)} class="panel grid scroll-mt-23 gap-2.5 p-2.5">
						<header
							class="flex items-center justify-between gap-3 pt-1.5 pr-1.5 pb-0.5 pl-3"
						>
							<div class="flex items-center gap-3">
								<h2
									class="font-mono text-[1.375rem] font-medium tracking-[-0.02em] tabular-nums"
								>
									v{release.version}
								</h2>

								{#if release.latest}<span class="{TAG} text-fg">Latest</span>{/if}

								{#if release.prerelease}<span class="{TAG} text-muted"
										>Pre-release</span
									>{/if}
							</div>

							<div class="flex items-center gap-3 whitespace-nowrap text-subtle">
								<time class={MONO} datetime={release.date}>
									{formatDate(release.date)}
								</time>

								<Button
									href={release.url}
									external
									icon
									size="sm"
									aria-label="Open v{release.version} on GitHub"
								>
									<Icon name="arrowUpRight" size={16} />
								</Button>
							</div>
						</header>

						{#if i < 3}
							{@render notes(release)}
						{:else}
							<Collapsible>
								<CollapsibleTrigger class={TRIGGER}>
									Release notes <span class="sr-only">for v{release.version}</span
									>
									<span
										class="grid transition-[rotate] duration-300 ease-out group-data-open/trigger:rotate-45 motion-reduce:transition-none"
										aria-hidden="true"
									>
										<Icon name="plus" size={15} />
									</span>
								</CollapsibleTrigger>

								<CollapsiblePanel class={PANEL} hiddenUntilFound>
									{@render notes(release)}
								</CollapsiblePanel>
							</Collapsible>
						{/if}

						{#if release.installers.length}
							<Collapsible defaultOpen={i === 0}>
								<CollapsibleTrigger class={TRIGGER}>
									<Icon name="download" size={16} />

									Downloads <span class="sr-only">for v{release.version}</span>

									<span class="font-mono text-xs text-subtle tabular-nums">
										{release.installers.length}
										{release.installers.length === 1 ? "file" : "files"}
									</span>
								</CollapsibleTrigger>

								<CollapsiblePanel class={PANEL}>
									<div class="grid gap-2.5 pt-1.5 pb-0.5 min-[900px]:grid-cols-3">
										{#each grouped(release.installers) as group (group.os)}
											<div>
												<h4
													class="mb-1.5 pl-2.5 text-caption font-medium text-subtle"
												>
													{OS_LABEL[group.os]}
												</h4>

												<ul class="grid gap-1">
													{#each group.items as installer (installer.name)}
														<li>
															<a
																class="grid grid-cols-[1fr_auto_auto] items-center gap-2.5 rounded-chip border bg-raised px-3 py-2.25 text-sm no-underline transition-colors duration-180 ease-out hover:bg-thumb [&_svg]:text-muted"
																href={installer.url}
																download
															>
																<span>{installer.label}</span>
																<span
																	class="font-mono text-xs text-subtle tabular-nums"
																	>{formatBytes(
																		installer.size,
																	)}</span
																>
																<Icon name="download" size={15} />
															</a>
														</li>
													{/each}
												</ul>
											</div>
										{/each}
									</div>
								</CollapsiblePanel>
							</Collapsible>
						{/if}
					</li>
				{/each}
			</ol>
		</div>
	{/if}
</div>
