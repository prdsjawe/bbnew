<script lang="ts">
	import { Button } from '$lib/components/ui';
	import Icon from '$lib/components/ui/icon/icon.svelte';
	import design from '$lib/stores/design';
	import { createTippy } from '$lib/utils';
	import { onDestroy, onMount } from 'svelte';

	let trigger: HTMLElement;
	let content: HTMLElement;
	let instance: TippyJs.Instance | null = null;

	let { item }: { item: Design.Layer } = $props();
	onMount(() => {
		instance = createTippy(trigger, content, {
			trigger: 'click',
			animation: 'shift-away',
			placement: 'bottom-end',
			offset: [0, 4]
		});
	});

	const handleDeleteClick = () => {
		design.deleteLayer(item.id);
	};

	onDestroy(() => {
		if (instance) {
			instance.destroy();
		}
	});
</script>

<button bind:this={trigger} class="cursor-pointer rounded-md p-1 transition-all hover:bg-gray-100">
	<Icon name="DotsThree" class="size-5 fill-gray-500" />
</button>

<div bind:this={content} class="tippy-content w-[250px]">
	<div class="flex w-full flex-col gap-1 p-0.5">
		<Button variant="ghost" role="secondary" size="sm" grow onclick={handleDeleteClick}>
			Delete
		</Button>
	</div>
</div>

<style lang="postcss">
	@reference "tailwindcss";

	.tippy-content {
		@apply relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-all duration-300;
	}
</style>
