<script lang="ts">
	import './checkbox.css';
	import { classnames } from '$lib/utils';
	import { CGSC, CSC } from './checkbox.record';
	import Icon from '../icon/icon.svelte';

	let {
		size = 'sm',
		label = '',
		name = '',
		description = '',
		disabled = false,
		class: className = '',
		ariaLabel = '',
		checked = false
	}: Partial<Checkbox.Props> = $props();

	let toggled = $state(checked);

	let checkboxGroupClass = $derived.by(() => {
		return classnames('cbx-gp', CGSC[size], className);
	});

	let checkboxClass = $derived.by(() => {
		return classnames('cbx', CSC[size], disabled && 'cbx-disabled', className);
	});

	let triggerClass = $derived.by(() => {
		return classnames('trigger', 'fill-white', toggled && 'toggled');
	});
	const ontoggleclick = (event: Utils.CustomButtonEvent) => {
		toggled = !toggled;
	};
</script>

{#snippet toggle()}
	<button class={checkboxClass} aria-label={ariaLabel} onclick={ontoggleclick} class:toggled>
		<Icon name="Check" class={triggerClass} />
	</button>

	<input type="checkbox" class="sr-only" bind:checked={toggled} {name} {disabled} />
{/snippet}

{#if label}
	<label class={checkboxGroupClass}>
		{@render toggle()}
		{#if label}
			<div class="flex flex-col" class:gap-1={size === 'md'}>
				<span>{label}</span>
				{#if description}
					<span class="text-gray-500">{description}</span>
				{/if}
			</div>
		{/if}
	</label>
{:else}
	{@render toggle()}
{/if}
