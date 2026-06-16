<script lang="ts">
	import './toggle.css';
	import { classnames } from '$lib/utils';
	import { TGSC, TSC } from './toggle.record';

	let {
		size = 'sm',
		label = '',
		description = '',
		disabled = false,
		class: className = '',
		ariaLabel = '',
		checked = false
	}: Partial<Toggle.Props> = $props();

	let toggled = $state(checked);

	let toggleGroupClass = $derived.by(() => {
		return classnames('tgl-gp', TGSC[size], className);
	});

	let toggleClass = $derived.by(() => {
		return classnames('tgl', TSC[size], disabled && 'tgl-disabled', className);
	});

	const ontoggleclick = (event: Utils.CustomButtonEvent) => {
		toggled = !toggled;
	};
</script>

{#snippet toggle()}
	<button class={toggleClass} aria-label={ariaLabel} onclick={ontoggleclick} class:toggled>
		<span class="trigger" class:toggled></span>
	</button>
{/snippet}

{#if label}
	<label class={toggleGroupClass}>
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
