<script lang="ts">
	import { useShared } from "@void/svelte";
	import DownloadPicker from "../DownloadPicker.svelte";
	import Button from "../Button.svelte";
	import { REPO_URL } from "../../lib/release-shared";
	import Icon from "../Icon.svelte";

	const shared = useShared();
</script>

<section id="download" class="wrap pt-[clamp(72px,9vw,128px)]" aria-labelledby="download-title">
	<div class="mb-9 grid max-w-[40em] gap-3.5">
		<h2 id="download-title" class="text-headline font-semibold">Download Hyperion</h2>

		<p class="max-w-[34em] text-lede text-muted">
			Hyperion is free and open source, for macOS, Windows, and Linux. It's still early, so
			expect some bugs, and please report the ones you find.
		</p>
	</div>

	<div class="grid items-start gap-4 min-[900px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
		{#if shared.latest}
			<DownloadPicker latest={shared.latest} platform={shared.platform} />
		{:else}
			<div class="panel grid justify-items-start gap-4 p-6 text-muted">
				<p>
					The release downloads didn't load. Try again in a minute, or get them from
					GitHub.
				</p>

				<Button href="{REPO_URL}/releases" external>
					Get it from GitHub <Icon name="arrowUpRight" />
				</Button>
			</div>
		{/if}

		<aside class="panel grid gap-3.5 p-6">
			<h3 class="text-title font-semibold">Build from source</h3>
			<ol class="grid list-decimal gap-2.5 pl-[1.3em] text-muted [&_a]:text-fg">
				<li>
					Clone
					<a href={REPO_URL} target="_blank" rel="noreferrer noopener">
						usehyperion/hyperion
					</a>
				</li>
				<li>
					Install the <a
						href="https://v2.tauri.app/start/prerequisites/"
						target="_blank"
						rel="noreferrer noopener"
					>
						Tauri prerequisites
					</a>
				</li>
				<li>Run <code>pnpm tauri build</code></li>
			</ol>
		</aside>
	</div>
</section>
