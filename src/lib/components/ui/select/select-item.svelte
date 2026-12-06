<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import CheckIcon from '@lucide/svelte/icons/check';
	import { cn } from '#lib/services/utils.js';
	import type { Component } from 'svelte';

	let {
		class: className,
		value,
		label,
		icon: Icon,
		iconLabel,
		...restProps
	}: SelectPrimitive.ItemProps & {
		icon?: Component<{ class?: string; 'aria-label'?: string }>;
		iconLabel?: string;
	} = $props();
</script>

<SelectPrimitive.Item
	{value}
	{label}
	class={cn(
		'relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		className
	)}
	{...restProps}
>
	{#snippet children({ selected })}
		<span class="absolute right-2 flex size-3.5 items-center justify-center">
			{#if selected}
				<CheckIcon class="size-4" />
			{/if}
		</span>
		{#if Icon}
			<Icon class="mr-2 size-4 shrink-0" aria-label={iconLabel} />
		{/if}
		{label ?? value}
	{/snippet}
</SelectPrimitive.Item>
