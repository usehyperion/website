<script lang="ts">
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger,
	} from "@ui-sdk/svelte/accordion";

	import { FEATURES } from "../lib/features";
	import Icon from "./Icon.svelte";
</script>

<Accordion
	class="panel overflow-hidden p-1.5"
	aria-label="Features"
	defaultValue={[FEATURES[0].id]}
	hiddenUntilFound
>
	{#each FEATURES as group (group.id)}
		<AccordionItem
			class="rounded-2xl transition-colors duration-250 ease-out not-first:mt-0.5 data-open:bg-raised data-open:shadow-highlight"
			value={group.id}
		>
			<AccordionHeader class="m-0">
				<AccordionTrigger
					class="group/trigger grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl p-4.5 text-start max-sm:grid-cols-[1fr_auto]"
				>
					<span class="text-title font-medium text-fg">{group.title}</span>
					<span
						class="truncate text-ui text-subtle group-data-open/trigger:opacity-0 max-sm:hidden"
						aria-hidden="true">{group.summary}</span
					>
					<span class="grid text-muted" aria-hidden="true">
						<span
							class="grid transition-[opacity,rotate] duration-300 ease-out [grid-area:1/1] group-data-open/trigger:rotate-90 group-data-open/trigger:opacity-0"
						>
							<Icon name="plus" size={18} />
						</span>

						<span
							class="grid -rotate-90 opacity-0 transition-[opacity,rotate] duration-300 ease-out [grid-area:1/1] group-data-open/trigger:rotate-0 group-data-open/trigger:opacity-100"
						>
							<Icon name="minus" size={18} />
						</span>
					</span>
				</AccordionTrigger>
			</AccordionHeader>

			<AccordionPanel
				class="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-350 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
			>
				<ul class="grid px-4.5 pb-2.5">
					{#each group.items as item (item.title)}
						<li
							class="grid grid-cols-[minmax(0,11em)_1fr] gap-x-6 gap-y-1 border-t py-3.5 max-sm:grid-cols-1"
						>
							<h4 class="text-ui font-medium text-fg">{item.title}</h4>
							<p class="text-ui text-muted">{item.text}</p>
						</li>
					{/each}
				</ul>
			</AccordionPanel>
		</AccordionItem>
	{/each}
</Accordion>
