<script lang="ts">
	import './tags.css';
	import { classnames } from '$lib/utils';
	import { TASC } from './tags.record';

	let {
		id = '',
		size = 'sm',
		avatar = false,
		cross = false,
		class: className = '',
		children,
		leftSlot,
		rightSlot
	}: Partial<Tags.Props> = $props();

	let tagClass = $derived.by(() => {
		return classnames('tag', TASC[size], className);
	});
</script>

<span {id} class={tagClass}>
	{#if leftSlot}
		<span class="left-slot">{@render leftSlot()}</span>
	{/if}
	{#if children}
		{@render children()}
	{/if}
	{#if rightSlot}
		<span class="right-slot">{@render rightSlot()}</span>
	{/if}
</span>
