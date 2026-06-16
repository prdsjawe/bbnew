<script lang="ts">
	import { onMount } from 'svelte';
	import SortableLayers from './sortable-layers.svelte';
	import { OptionWrapper } from '$lib/components/tools';
</script>

<OptionWrapper>
	{#snippet main()}
		<div class="flex size-full flex-col items-start justify-start gap-4">
			<h2 class="text-xl font-semibold">Layers</h2>
			<div class="relative flex w-full flex-grow overflow-x-hidden overflow-y-auto">
				<div class="absolute size-full px-0.5">
					<div class="flex w-full flex-col gap-2">
						<SortableLayers />
					</div>
				</div>
			</div>
		</div>
	{/snippet}
</OptionWrapper>

<div aria-hidden="true" class="pointer-events-none fixed -top-[9999px] -left-[9999px] opacity-0">
	<div class="sortable-chosen sortable-ghost sortable-drag"></div>
</div>

<style lang="postcss">
	@reference "tailwindcss";

	/* Scrollbar (kept) */
	::-webkit-scrollbar {
		@apply h-2 w-2;
	}
	::-webkit-scrollbar-track {
		@apply bg-gray-100;
	}
	::-webkit-scrollbar-thumb {
		@apply rounded-full bg-gray-300;
	}
	::-webkit-scrollbar-thumb:hover {
		@apply bg-gray-400;
	}

	.sortable-ghost {
		@apply opacity-60 outline-2 outline-gray-400 outline-dashed;
	}
</style>
