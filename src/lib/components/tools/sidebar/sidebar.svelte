<script lang="ts">
	import { onMount } from 'svelte';
	import SidebarItem from './sidebar-item.svelte';
	import sidebar from '$lib/stores/sidebar';
	import { fade } from 'svelte/transition';
	import SidebarWrapper from './sidebar-wrapper.svelte';

	export let items: Sidebar.Item[] = [];

	onMount(() => {
		sidebar.setList(items);
		sidebar.setActive(items[0]);
	});

	const handleClick = (item: Sidebar.Item) => () => {
		sidebar.setActive(item);
	};
</script>

<div class="absolute top-[66px] left-0 z-50 h-[calc(100vh-66px)] p-2 pt-0">
	<div
		class="flex h-full w-18 flex-col items-center justify-start gap-3 overflow-x-hidden overflow-y-auto rounded-xl border border-zinc-900 bg-gradient-to-b from-zinc-800 to-zinc-600 px-2 py-3.5"
	>
		{#each $sidebar.list as item}
			{#if item.hidden === false}
				<SidebarItem
					icon={item.icon}
					label={item.label}
					active={item.key === $sidebar.active.key}
					onclick={handleClick(item)}
				/>
			{/if}
		{/each}
	</div>
</div>

<div
	transition:fade={{ duration: 100 }}
	class="absolute top-[66px] left-[87px] z-20 h-[calc(100vh-66px)] p-2 pt-0 pl-0"
>
	<SidebarWrapper>
		<svelte:component this={$sidebar.active.component} />
	</SidebarWrapper>
</div>

<style lang="postcss">
	@reference "tailwindcss";

	::-webkit-scrollbar {
		@apply size-1.5;
	}

	::-webkit-scrollbar-track {
		@apply my-2 bg-transparent;
	}

	::-webkit-scrollbar-thumb {
		@apply rounded-full bg-zinc-500;
	}

	::-webkit-scrollbar-thumb:hover {
		@apply bg-zinc-400;
	}
</style>
