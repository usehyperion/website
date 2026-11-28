<script lang="ts">
	import { Link } from "@void/svelte";
	import Logo from "./Logo.svelte";
	import { REPO_URL } from "../lib/release-shared.js";
	import { THEMES_REPO_URL } from "../lib/theme-shared.js";
</script>

<footer class="mt-[clamp(96px,12vw,160px)] border-t">
	<div
		class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-8 pb-10 text-sm"
	>
		<div class="inline-flex items-center gap-2.5 font-semibold">
			<Logo size={18} />
			<span>Hyperion</span>
			<span class="border-l pl-2.5 font-normal text-muted">Open source under GPL-3.0</span>
		</div>

		<nav
			class="flex flex-wrap gap-x-5.5 gap-y-1.5 [&_a]:text-muted [&_a]:no-underline [&_a:hover]:text-fg"
			aria-label="Footer"
		>
			<Link href="/releases">Releases</Link>
			<Link href="/themes">Themes</Link>
			<a href={REPO_URL} target="_blank" rel="noreferrer noopener">Source</a>
			<a href="{REPO_URL}/issues/new/choose" target="_blank" rel="noreferrer noopener">
				Report a bug
			</a>
			<a href={THEMES_REPO_URL} target="_blank" rel="noreferrer noopener">Submit a theme</a>
		</nav>
	</div>
</footer>
