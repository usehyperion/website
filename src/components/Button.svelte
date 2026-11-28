<script lang="ts">
	import { Button } from "@ui-sdk/svelte/button";
	import { Link } from "@void/svelte";
	import type { Snippet } from "svelte";

	interface Props {
		class?: string;
		href?: string;
		route?: boolean;
		external?: boolean;
		download?: string | boolean;
		variant?: "default" | "light" | "ghost";
		size?: "sm" | "md" | "lg";
		icon?: boolean;
		"aria-label"?: string;
		onclick?: (event: MouseEvent) => unknown;
		children: Snippet;
	}

	const {
		class: className = "",
		href,
		route = false,
		external = false,
		download,
		variant = "default",
		size = "md",
		icon = false,
		"aria-label": ariaLabel,
		onclick,
		children,
	}: Props = $props();

	const BASE =
		"inline-flex shrink-0 cursor-pointer items-center justify-center border no-underline transition-[background-color,border-color,translate] duration-180 ease-out active:translate-y-px";

	const SHAPE = {
		icon: {
			sm: "size-8 rounded-[9px] [&_svg]:size-4",
			md: "size-10 rounded-chip [&_svg]:size-[18px]",
			lg: "size-11 rounded-chip [&_svg]:size-5",
		},
		pill: {
			sm: "h-8 gap-2 rounded-full px-3 text-sm [&_svg]:size-[15px]",
			md: "h-10 gap-2 rounded-full px-4 text-ui [&_svg]:size-[17px]",
			lg: "h-[46px] gap-2 rounded-full px-5 text-base [&_svg]:size-[17px]",
		},
	};

	const VARIANT = {
		default:
			"border-line-strong bg-raised text-fg shadow-raised hover:border-white/16 hover:bg-thumb",
		light: "border-transparent bg-light text-on-light shadow-light hover:bg-white",
		ghost: "border-transparent bg-transparent text-muted hover:bg-raised hover:text-fg",
	};

	const tone = $derived(icon && variant === "light" ? "default" : variant);

	const classes = $derived(
		[
			BASE,
			SHAPE[icon ? "icon" : "pill"][size],
			!icon && "font-medium leading-none tracking-[-0.005em] whitespace-nowrap",
			VARIANT[tone],
			className,
		]
			.filter(Boolean)
			.join(" "),
	);

	const downloadAttr = $derived(download === true ? "" : download || undefined);
</script>

{#if href}
	<Button
		class={classes}
		aria-label={ariaLabel}
		data-variant={tone}
		data-size={size}
		data-shape={icon ? "icon" : "pill"}
		{onclick}
	>
		{#snippet render({ props: { type: _, ...props } })}
			{#if route}
				<Link {...props} href={href as never}>{@render children()}</Link>
			{:else}
				<a
					{...props}
					{href}
					download={downloadAttr}
					target={external ? "_blank" : undefined}
					rel={external ? "noreferrer noopener" : undefined}
				>
					{@render children()}
				</a>
			{/if}
		{/snippet}
	</Button>
{:else}
	<Button
		class={classes}
		aria-label={ariaLabel}
		data-variant={tone}
		data-size={size}
		data-shape={icon ? "icon" : "pill"}
		{onclick}
	>
		{@render children()}
	</Button>
{/if}
