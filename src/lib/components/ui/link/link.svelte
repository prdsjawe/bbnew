<script lang="ts">
	import './link.css';
	import '../button/button.css';
	import { classnames } from '$lib/utils';
	import Icon from '../icon/icon.svelte';
	import { BSC, BRC, BVC } from '../button/button.record';
	import { LRC } from './link.record';

	let {
		id = '',
		href = '/',
		class: className,
		variant = 'default',
		button = false,
		size = 'md',
		role = 'primary',
		ariaLabel = '',
		target,
		leftIcon = '',
		rightIcon = '',
		children
	}: Partial<Link.Props> = $props();

	let linkClass = $derived.by(() => {
		if (button === true) {
			return classnames('btn', BSC[size], BRC[role], BVC[variant], className);
		}

		return classnames('link', LRC[role], className);
	});
</script>

<a {id} {href} aria-label={ariaLabel} {target} class={linkClass}>
	{#if leftIcon}
		<span class="left-icon">
			<Icon name={leftIcon} />
		</span>
	{/if}

	{#if children}
		<span class="label">
			{@render children()}
		</span>
	{/if}

	{#if rightIcon}
		<span class="right-icon">
			<Icon name={rightIcon} />
		</span>
	{/if}
</a>
