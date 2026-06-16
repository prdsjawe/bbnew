<script lang="ts">
	import './badge-group.css';
	import { classnames } from '$lib/utils';
	import Badge from '../badge/badge.svelte';
	import { BGCC, BGDC, BGSC, BGVC } from './badge-group.record';
	import Icon from '../icon/icon.svelte';

	let {
		label = '',
		class: className,
		children,
		color = 'primary',
		direction = 'trailing',
		size = 'sm',
		variant = 'outline',
		showIcon = true
	}: Partial<BadgeGroup.Props> = $props();

	let badgeProps: Partial<Badge.Props> = $derived.by(() => {
		const props: Partial<Badge.Props> = {
			icon: 'none',
			type: 'pill',
			size,
			color,
			variant,
			class: '!bg-white'
		};

		if (direction === 'trailing') {
			props.icon = 'icon';
			props.iconName = 'ArrowRight';
			props.order = 'trailing';

			if (variant === 'modern') {
				props.color = 'secondary';
			}
		}

		// if (variant == "modern") {
		// 	props.icon = "dot";
		// }

		return props;
	});

	let badgeGroupClass = $derived.by(() => {
		return classnames('bdg-gp', BGSC[size], BGCC[color], BGDC[direction], BGVC[variant], className);
	});
</script>

<div class={badgeGroupClass}>
	<Badge {...badgeProps}>{label}</Badge>
	<div class="bdg-gp-label">
		{#if showIcon && variant === 'modern' && direction === 'trailing'}
			<span class="bdg-gp-dot">
				<Icon name="Dot" />
			</span>
		{/if}
		{#if children}
			{@render children()}
		{/if}
		{#if showIcon && direction === 'leading'}
			<span class="bdg-gp-icon">
				<Icon name="ArrowRight" />
			</span>
		{/if}
	</div>
</div>
