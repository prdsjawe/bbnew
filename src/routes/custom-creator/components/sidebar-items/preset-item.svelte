<script lang="ts">
	import { createTippy } from '$lib/utils';
	import { onMount } from 'svelte';

	let { item }: CustomCreator.PresetItemProps = $props();

	let content: HTMLElement;
	let trigger: HTMLElement;
	let instance: Utils.Instance | null = null;

	onMount(() => {
		instance = createTippy(trigger, content, {
			trigger: 'mouseenter focus',
			placement: 'bottom',
			arrow: true,
			offset: [0, 4],
			onMount: () => {
				content?.classList.remove('hidden');
			}
		});
	});
</script>

<div
	bind:this={trigger}
	class="group btn btn-secondary btn-outline flex aspect-square cursor-pointer items-center justify-center rounded-md"
>
	<img src={item.image} class="size-8 transition-all group-hover:scale-110" alt={item.name} />
</div>

<div
	bind:this={content}
	class="rounded-sm border border-zinc-900 bg-zinc-700 px-2 py-1 text-xs text-white"
>
	{item.name}
</div>
