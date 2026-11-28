<script lang="ts" generics="T extends string">
	import {
		SegmentedControl,
		SegmentedControlIndicator,
		SegmentedControlItem,
	} from "@ui-sdk/svelte/segmented-control";

	import { segmentedItem, segmentedRoot, segmentedThumb } from "../lib/segmented";

	interface Option {
		value: T;
		label: string;
	}

	interface Props {
		options: Option[];
		value: T;
		label: string;
		size?: "sm" | "md";
	}

	let { options, value = $bindable(), label, size = "md" }: Props = $props();
</script>

<SegmentedControl
	class={segmentedRoot(size)}
	aria-label={label}
	bind:value={() => value, (next) => (next !== null ? (value = next as T) : undefined)}
>
	<SegmentedControlIndicator class={segmentedThumb} />

	{#each options as option (option.value)}
		<SegmentedControlItem class={segmentedItem(size)} value={option.value}>
			{option.label}
		</SegmentedControlItem>
	{/each}
</SegmentedControl>
