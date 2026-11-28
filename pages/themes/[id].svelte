<script lang="ts">
	import { Link } from "@void/svelte";

	import Button from "../../src/components/Button.svelte";
	import Icon from "../../src/components/Icon.svelte";
	import type { Props } from "./[id].server";

	let { theme }: Props = $props();

	const folders = [
		["macOS", "~/Library/Application Support/com.hyperion.chat/themes"],
		["Windows", "%APPDATA%\\com.hyperion.chat\\themes"],
		["Linux", "~/.config/com.hyperion.chat/themes"],
	] as const;

	const STEPS = ["Download", "Move it into the themes folder", "Select it"] as const;
</script>

<div class="wrap pt-[clamp(28px,4vw,48px)]">
	<nav
		class="mb-6 inline-flex items-center gap-1.5 rounded-full border bg-well py-1 pr-3.5 pl-1 text-ui font-medium text-subtle"
		aria-label="Breadcrumb"
	>
		<Link
			href="/themes"
			class="inline-flex h-7.5 items-center rounded-full border border-line-strong bg-thumb px-3 text-fg no-underline shadow-highlight"
			>Themes</Link
		>
		<Icon name="chevronRight" size={16} />
		<span class="text-muted" aria-current="page">{theme.name}</span>
	</nav>

	<div class="grid items-start gap-4 min-[960px]:grid-cols-[minmax(0,1fr)_360px]">
		<figure class="panel grid gap-3 p-3">
			<div class="well aspect-[1.59] overflow-hidden">
				{#if theme.previewUrl}
					<img
						class="size-full object-cover object-top"
						src={theme.previewUrl}
						width="2940"
						height="1846"
						alt="Hyperion with the {theme.name} theme installed."
						decoding="async"
					/>
				{:else}
					<p class="grid size-full place-items-center text-sm text-subtle"
						>No preview yet</p
					>
				{/if}
			</div>
			{#if theme.previewUrl}
				<figcaption class="px-1.5 pb-0.5 text-caption text-subtle">
					Screenshot supplied with the theme.
				</figcaption>
			{/if}
		</figure>

		<aside class="grid gap-4 min-[960px]:sticky min-[960px]:top-23">
			<div class="panel grid gap-4 p-6">
				<div class="flex items-center justify-between gap-3">
					<h1 class="text-[2rem] leading-[1.04] font-semibold tracking-[-0.03em]"
						>{theme.name}</h1
					>
					<span
						class="inline-flex h-6 items-center rounded-full border border-line-strong bg-raised px-2.25 font-mono text-xs leading-none font-medium text-muted"
						>v{theme.version}</span
					>
				</div>
				{#if theme.description}<p class="text-base/[1.55] text-muted">{theme.description}</p
					>{/if}

				<dl class="grid border-t text-ui">
					<div class="flex justify-between gap-4 border-b py-2.75">
						<dt class="text-subtle">Author</dt>
						<dd class="min-w-0 truncate text-right">{theme.author}</dd>
					</div>
					<div class="flex justify-between gap-4 border-b py-2.75">
						<dt class="text-subtle">Folder</dt>
						<dd class="min-w-0 truncate text-right font-mono text-caption tabular-nums"
							>{theme.id}</dd
						>
					</div>
					{#if theme.repository}
						<div class="flex justify-between gap-4 border-b py-2.75">
							<dt class="text-subtle">Repository</dt>
							<dd class="min-w-0 truncate text-right">
								<a
									href={theme.repository}
									target="_blank"
									rel="noreferrer noopener"
								>
									{theme.repository
										.replace(/^https?:\/\/(www\.)?/, "")
										.replace(/\/$/, "")}
								</a>
							</dd>
						</div>
					{/if}
				</dl>

				<div class="mt-1 flex flex-wrap gap-2">
					<Button
						href="/api/themes/{theme.id}/download"
						download="{theme.id}.zip"
						variant="light"
						class="flex-1"
					>
						<Icon name="download" />
						Download theme
					</Button>
					<Button href={theme.sourceUrl} external>
						<Icon name="github" />
						Source
					</Button>
				</div>
			</div>
		</aside>
	</div>

	{#if theme.readmeHtml}
		<section class="pt-18" aria-labelledby="readme-title">
			<h2 id="readme-title" class="mb-4 text-2xl font-semibold tracking-[-0.032em]">
				About this theme
			</h2>
			<div class="prose">{@html theme.readmeHtml}</div>
		</section>
	{/if}

	<section class="pt-[clamp(72px,9vw,128px)]" aria-labelledby="install-title">
		<h2 id="install-title" class="mb-9 text-headline font-semibold">Install</h2>

		<ol class="panel grid px-6 py-2">
			{#each STEPS as step, i (step)}
				<li
					class="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-x-5 gap-y-1.5 py-5.5 not-first:border-t min-[960px]:grid-cols-[28px_minmax(0,15em)_minmax(0,1fr)]"
				>
					<span
						class="inline-grid size-7 place-items-center rounded-full border border-line-strong bg-raised font-mono text-caption text-muted tabular-nums"
					>
						{i + 1}
					</span>

					<h3 class="pt-0.75 text-title font-semibold">{step}</h3>

					<div
						class="col-start-2 grid gap-2 pt-0.5 text-ui text-muted min-[960px]:col-start-3 min-[960px]:row-start-1 [&_strong]:font-medium [&_strong]:text-fg"
					>
						{#if i === 0}
							<p>
								Unzip <span class="font-mono text-caption tabular-nums"
									>{theme.id}.zip</span
								>. You'll get a
								<span class="font-mono text-caption tabular-nums">{theme.id}</span>
								folder with <code>manifest.json</code>, <code>main.css</code>, and
								the rest of the theme's files.
							</p>
						{:else if i === 1}
							<p>
								In Hyperion, open Settings → Appearance and click <strong
									>Open folder</strong
								>. Or go there yourself:
							</p>
							<dl class="mt-1 grid gap-2">
								{#each folders as [os, path] (os)}
									<div
										class="grid gap-0.5 rounded-chip border bg-well px-3 py-2.5"
									>
										<dt class="text-xs text-subtle">{os}</dt>
										<dd class="font-mono text-xs wrap-anywhere text-fg">
											{path}
										</dd>
									</div>
								{/each}
							</dl>
						{:else}
							<p>
								Click <strong>Reload themes</strong>, then pick {theme.name} under Custom
								theme. Edited the CSS? Run <code>/reload-theme</code> in any chat to
								apply it.
							</p>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>
</div>
