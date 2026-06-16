<script lang="ts">
	import './badge.css';
	import { classnames } from '$lib/utils';
	import { BCC, BVC, BTC, BSC, BOC } from './badge.record';
	import Icon from '../icon/icon.svelte';

	let {
		id = '',
		class: className,
		color = 'primary',
		variant = 'color',
		type = 'badge',
		size = 'sm',
		icon = 'none',
		order = 'leading',
		iconName,
		children
	}: Partial<Badge.Props> = $props();

	const badgeClass = $derived.by(() => {
		return classnames('bdg', BSC[size], BTC[type], BCC[color], BVC[variant], BOC[order], className);
	});
</script>

<span {id} class={badgeClass}>
	{#if icon === 'dot'}
		<span class="dot">
			<Icon name="Dot" />
		</span>
	{:else if icon === 'icon'}
		<span class="icon">
			<Icon name={iconName} />
		</span>
	{:else if icon === 'close'}
		<span class="icon">
			<Icon name="Cross" />
		</span>
	{/if}
	{#if children}
		<span class="label">{@render children()}</span>
	{/if}
</span>
