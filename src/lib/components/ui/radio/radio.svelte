<script lang="ts">
	import './radio.css';
	import { classnames } from '$lib/utils';
	import { RGSC, RSC } from './radio.record';
	import Icon from '../icon/icon.svelte';

	let {
		size = 'sm',
		label = '',
		name = '',
		value = '',
		group = $bindable(),
		description = '',
		disabled = false,
		class: className = '',
		ariaLabel = '',
		check = false
	}: Partial<Radio.Props> = $props();

	let toggled = $derived.by(() => group === value);

	let checkboxGroupClass = $derived.by(() => {
		return classnames('rdo-gp', RGSC[size], className);
	});

	let checkboxClass = $derived.by(() => {
		return classnames(
			check ? 'rdo-check' : 'rdo-circle',
			RSC[size],
			disabled && 'rdo-disabled',
			className
		);
	});

	let triggerClass = $derived.by(() => {
		return classnames('trigger', 'fill-white', toggled && 'toggled');
	});
	const ontoggleclick = (event: Utils.CustomButtonEvent) => {
		group = value;
	};
</script>

{#snippet toggle()}
	<button class={checkboxClass} aria-label={ariaLabel} onclick={ontoggleclick} class:toggled>
		{#if check}
			<Icon name="Check" class={triggerClass} />
		{:else}
			<div class={triggerClass}></div>
		{/if}
	</button>

	<input type="radio" class="sr-only" bind:group {name} {disabled} />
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
