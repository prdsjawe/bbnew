<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import design from '$lib/stores/design';
	import { Background } from '../';
	import ImageLayer from '../image-layer/image-layer.svelte';
	import { Button } from '$lib/components/ui';
	import sidebar from '$lib/stores/sidebar';
	import moveable from '$lib/utils/moveable/workspace';
	import TextLayer from '../text-layer/text-layer.svelte';

	let parentEl: HTMLDivElement;
	let containerEl = $state<HTMLElement | null>(null);

	let ro: ResizeObserver;
	let isParentElMin = $state(false);

	onMount(() => {
		ro = new ResizeObserver((entries) => {
			const cr = entries[0]?.contentRect;
			if (cr) {
				if (cr.height > 300) {
					design.setParentSize(cr.width, cr.height);
					isParentElMin = false;
				} else {
					isParentElMin = true;
				}
			}
		});

		ro.observe(parentEl);
	});

	$effect(() => {
		if (containerEl) {
			moveable.init(containerEl);
		}
	});

	onDestroy(() => {
		ro?.disconnect();
		moveable.destroy();
	});

	const canUndo = design.canUndo;
	const canRedo = design.canRedo;
</script>

<div
	class="absolute top-[66px] left-[448px] z-50 h-[calc(100vh-66px)] w-[calc(100vw-448px)] pt-0 pr-2 pb-2"
>
	<div
		bind:this={parentEl}
		class="relative flex size-full flex-col items-center {isParentElMin
			? 'justify-start'
			: 'justify-center'}"
	>
		<div class="absolute top-0 left-0 w-full">
			<div
				class="flex w-full items-center justify-between rounded-xl border border-zinc-900 bg-gradient-to-r from-zinc-800 to-zinc-600 p-1"
			>
				<Button
					variant="ghost"
					role="accent"
					size="xs"
					leftIcon="3DBook"
					onclick={sidebar.setLayerActive}
				>
					Layers
				</Button>
			</div>
		</div>
		{#if $design.canvas.width > 0 && $design.canvas.height > 0}
			<div
				bind:this={containerEl}
				class="relative flex-none overflow-hidden shadow-lg"
				style="width: {$design.canvas.width}px;height: {$design.canvas
					.height}px;box-sizing: border-box; background-color: white;"
			>
				<Background width={$design.canvas.width} height={$design.canvas.height}></Background>

				{#each $design.layers as layer (layer.id)}
					{#if layer.type === 'image'}
						<ImageLayer {layer} key={layer.id} />
					{:else if layer.type === 'text'}
						<TextLayer {layer} key={layer.id} />
					{/if}
				{/each}
			</div>
		{/if}
	</div>
</div>
