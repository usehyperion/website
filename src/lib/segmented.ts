type Size = "sm" | "md";

export function segmentedRoot(size: Size = "md") {
	return [
		"relative isolate inline-flex max-w-full gap-0.5 rounded-full border border-line bg-well p-1 inset-shadow-well",
		// Before hydration measures the indicator, the chosen item carries its own fill.
		"[&:not(:has([data-slot$=indicator][style*=width]))_:is([data-checked],[data-selected])]:bg-thumb",
		"[&:not(:has([data-slot$=indicator][style*=width]))_:is([data-checked],[data-selected])]:shadow-thumb",
		size === "sm" ? "text-caption" : "text-ui",
	].join(" ");
}

export function segmentedItem(size: Size = "md") {
	return [
		"inline-flex cursor-pointer items-center gap-2 rounded-full font-medium leading-none whitespace-nowrap text-muted transition-colors duration-200 ease-out",
		"hover:text-fg data-checked:text-fg data-selected:text-fg",
		"focus-visible:outline-offset-1",
		"before:-mr-0.5 before:size-[5px] before:scale-40 before:rounded-full before:bg-accent before:opacity-0 before:transition-[opacity,scale] before:duration-300 before:ease-out",
		"data-checked:before:scale-100 data-checked:before:opacity-100 data-selected:before:scale-100 data-selected:before:opacity-100",
		size === "sm" ? "h-7 px-3" : "h-[34px] px-4",
	].join(" ");
}

const THUMB =
	"absolute -z-10 rounded-full bg-thumb shadow-thumb transition-[top,left,width,height] duration-320 ease-out data-[activation-direction=none]:transition-none motion-reduce:transition-none";

export const segmentedThumb = `${THUMB} top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width)`;
