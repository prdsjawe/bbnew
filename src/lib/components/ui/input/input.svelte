<script lang="ts">
	import './input.css';
	import { classnames } from '$lib/utils';
	import { ISC } from './input.record';
	import Icon from '../icon/icon.svelte';

	let {
		id = '',
		label = '',
		name = '',
		class: className = '',
		type = 'text',
		required = true,
		size = 'sm',
		helper = '',
		error = '',
		disabled = false,
		value = '',
		placeholder = '',
		leftSlot,
		rightSlot,
		outerRightSlot,
		oninput
	}: Partial<Input.Props> = $props();

	let inputClass = $derived.by(() => {
		return classnames(
			'ipt',
			ISC[size],
			error && 'ipt-error',
			disabled && 'ipt-disabled',
			className
		);
	});
</script>

<div class="form-group">
	{#if label}
		<label for={id}>
			{label}
			{#if required}
				<span class="text-red-500">*</span>
			{/if}
		</label>
	{/if}
	<div class="flex flex-1 items-center">
		<div class={inputClass}>
			{#if leftSlot}
				{@render leftSlot()}
			{/if}
			<input {disabled} {id} {type} {name} {required} {value} {placeholder} {oninput} />
			{#if rightSlot}
				{@render rightSlot()}
			{/if}
		</div>
		{#if outerRightSlot}
			{@render outerRightSlot()}
		{/if}
	</div>
	<div class="flex flex-col">
		{#if error}
			<span class="form-error">{error}</span>
		{:else if helper}
			<span class="form-helper">{helper}</span>
		{/if}
	</div>
</div>
