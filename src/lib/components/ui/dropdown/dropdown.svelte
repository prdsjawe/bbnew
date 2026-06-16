<script lang="ts">
	import './dropdown.css';
	import { createTippy } from '$lib/utils';
	import { onMount } from 'svelte';
	import Button from '../button/button.svelte';
	import Avatar from '../avatar/avatar.svelte';

	let {
		label = '',
		trigger: triggerElem = 'button',
		avatar = '',
		menuList,
		accountProfile,
		header
	}: Partial<Dropdown.Props> = $props();

	let trigger = $state<HTMLElement>();
	let content = $state<HTMLElement>();

	onMount(() => {
		if (trigger && content) {
			createTippy(trigger, content, {
				trigger: 'click',
				placement: 'bottom-start',
				offset: [0, 4],
				onMount: () => {
					content?.classList.remove('hidden');
				}
			});
		}
	});
</script>

{#if triggerElem === 'button'}
	<Button bind:trigger role="secondary" rightIcon="CaretDown" size="sm">{label}</Button>
{:else if triggerElem === 'icon'}
	<Button
		bind:trigger
		icon="DotsThree"
		role="secondary"
		size="lg"
		class="border-transparent !drop-shadow-none"
	>
		{label}
	</Button>
{:else if triggerElem === 'avatar'}
	<Avatar bind:trigger imgUrl={avatar} size="md" status="online" onclick={() => {}}></Avatar>
{/if}

<div bind:this={content} class="hidden rounded-md border border-gray-300 bg-white shadow-sm">
	{#if accountProfile}
		{@render accountProfile()}
	{/if}
	{#if header}
		{@render header()}
	{/if}
	{#if menuList}
		<div class="flex flex-col py-1">
			{@render menuList()}
		</div>
	{/if}
</div>
