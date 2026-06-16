<script lang="ts">
	import './button.css';
	import Icon from '../icon/icon.svelte';
	import { classnames } from '$lib/utils';
	import { BSC, BRC, BVC } from './button.record';

	let {
		id = '',
		size = 'md',
		role = 'primary',
		variant = 'default',
		children,
		grow = false,
		tabindex = 0,
		type = 'button',
		ariaLabel,
		leftIcon = '',
		rightIcon = '',
		icon = '',
		class: className,
		trigger = $bindable(),
		onclick,
		leftSlot
	}: Partial<Button.Props> = $props();

	let buttonClass = $derived(
		classnames('btn', BSC[size], BRC[role], BVC[variant], icon !== '' && 'btn-icon', className)
	);
</script>

<button
	{id}
	{type}
	{tabindex}
	class={buttonClass}
	aria-label={ariaLabel}
	disabled={variant === 'disabled'}
	{onclick}
	bind:this={trigger}
>
	{#if !!icon}
		<span class="icon">
			<Icon name={icon} />
		</span>
	{:else}
		{#if leftIcon}
			<span class="left-icon">
				<Icon name={leftIcon} />
			</span>
		{/if}
		{#if leftSlot}
			<div class="left-slot">
				{@render leftSlot()}
			</div>
		{/if}

		{#if children}
			<span class="label whitespace-nowrap" class:text-left={grow}>
				{@render children()}
			</span>
		{/if}

		{#if rightIcon}
			<span class="right-icon">
				<Icon name={rightIcon} />
			</span>
		{/if}
	{/if}
</button>
