<script lang="ts">
	import './textarea.css';
	import { classnames } from '$lib/utils';
	import { TXSC } from './textarea.record';

	let {
		id = '',
		label = 'Label',
		name = '',
		class: className = '',
		required = true,
		size = 'sm',
		helper = '',
		error = '',
		disabled = false,
		value = '',
		placeholder = '',
		oninput,
		rows = 4
	}: Partial<Textarea.Props> = $props();

	let inputClass = $derived.by(() => {
		return classnames(
			'txa',
			TXSC[size],
			error && 'txa-error',
			disabled && 'txa-disabled',
			className
		);
	});
</script>

<div class="form-group">
	<label for={id}>
		{label}
		{#if required}
			<span class="text-red-500">*</span>
		{/if}
	</label>
	<div class="flex flex-1 items-center">
		<div class={inputClass}>
			<textarea {disabled} {id} {rows} {name} {required} {value} {placeholder} {oninput}></textarea>
		</div>
	</div>
	<div class="flex flex-col">
		{#if error}
			<span class="form-error">{error}</span>
		{:else if helper}
			<span class="form-helper">{helper}</span>
		{/if}
	</div>
</div>
