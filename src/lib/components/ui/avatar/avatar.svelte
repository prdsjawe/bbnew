<script lang="ts">
	import './avatar.css';
	import { classnames } from '$lib/utils';
	import { ASC, ASTC, AVT } from './avatar.record';
	import Icon from '../icon/icon.svelte';

	let {
		size = 'md',
		variant = 'image',
		status = 'none',
		initial = '',
		verifiedColor = '',
		href = '',
		target = '_self',
		class: className = '',
		imgUrl = '',
		altText = '',
		profile = false,
		onclick,
		trigger = $bindable()
	}: Partial<Avatar.Props> = $props();

	let avatarClass = $derived.by(() => {
		return classnames(
			'avt',
			profile && 'avt-profile',
			ASC[size],
			AVT[variant],
			ASTC[status],
			className
		);
	});
</script>

{#snippet avatar()}
	<div class={avatarClass} bind:this={trigger}>
		{#if variant === 'image'}
			<div class="relative inline-flex items-center justify-center overflow-hidden">
				<img
					src={imgUrl}
					alt={altText}
					class="h-full w-full rounded-full object-contain"
					loading="lazy"
				/>
			</div>
		{:else if variant === 'icon'}
			<Icon name="User" class="avt-user" />
		{:else}
			<span>{initial}</span>
		{/if}

		{#if status === 'online'}
			<span class="avt-online"></span>
		{:else if status === 'verified'}
			<div class="avt-verified">
				<div class="relative">
					<Icon
						name="Verified"
						class="relative size-full {verifiedColor ? verifiedColor : 'fill-blue-500'}"
					/>
					<Icon
						name="Check"
						class="absolute top-1/2 left-1/2 z-50 size-8/12 -translate-x-1/2 -translate-y-1/2 fill-white"
					/>
				</div>
			</div>
		{/if}
	</div>
{/snippet}

{#if onclick}
	<button class="cursor-pointer" {onclick}>
		{@render avatar()}
	</button>
{:else if href}
	<a class="cursor-pointer" {href} {target}>
		{@render avatar()}
	</a>
{:else}
	{@render avatar()}
{/if}
