<script lang="ts">
	import Icon from '$lib/components/ui/icon/icon.svelte';
	import design from '$lib/stores/design';
	import LayerItem from './item.svelte';
	import { flip } from 'svelte/animate';

	let listEl: HTMLElement;

	type DragPosition = 'above' | 'below' | null;

	let draggingId: string | null = null;
	let overId: string | null = null;
	let overPosition: DragPosition = null;

	// Visual order: top → bottom (higher z first, background last)
	$: sortedLayers = [...$design.layers].sort((a, b) => b.z - a.z);

	function handleDragStart(event: DragEvent, layerId: string) {
		draggingId = layerId;

		if (event.dataTransfer) {
			event.dataTransfer.effectAllowed = 'move';
			event.dataTransfer.setData('text/plain', layerId);
		}
	}

	function handleDragOver(event: DragEvent, targetId: string) {
		if (!draggingId || draggingId === targetId) return;

		event.preventDefault();

		const targetEl = event.currentTarget as HTMLElement;
		const rect = targetEl.getBoundingClientRect();
		const offsetY = event.clientY - rect.top;

		const position: DragPosition = offsetY < rect.height / 2 ? 'above' : 'below';

		overId = targetId;
		overPosition = position;
	}

	function clearDragState() {
		draggingId = null;
		overId = null;
		overPosition = null;
	}

	function handleDrop(event: DragEvent, targetId: string) {
		event.preventDefault();

		if (!draggingId || !overPosition) {
			clearDragState();
			return;
		}

		const visualOrder = sortedLayers;
		const fromIndex = visualOrder.findIndex((l) => l.id === draggingId);
		const targetIndex = visualOrder.findIndex((l) => l.id === targetId);

		if (fromIndex === -1 || targetIndex === -1) {
			clearDragState();
			return;
		}

		let newIndex = targetIndex;

		if (overPosition === 'below') {
			newIndex = targetIndex + 1;
		}

		if (fromIndex < newIndex) {
			newIndex -= 1;
		}

		if (newIndex < 0) newIndex = 0;
		if (newIndex >= visualOrder.length) newIndex = visualOrder.length - 1;

		const movedId = draggingId;
		if (!movedId) {
			clearDragState();
			return;
		}

		// At this moment, draggingId is still set
		// so the next render knows which item must NOT flip.
		design.updateLayerOrder(movedId, newIndex);

		// Now we clear the drag state
		clearDragState();
	}

	function handleDragEnd() {
		clearDragState();
	}
</script>

<div class="flex flex-col gap-2 py-4">
	<div role="list" class="flex w-full flex-col gap-2" bind:this={listEl}>
		{#each sortedLayers as item, index (item.id)}
			<div
				role="listitem"
				id={`layer-${item.id}`}
				class="relative"
				draggable="true"
				on:dragstart={(event) => handleDragStart(event, item.id)}
				on:dragover={(event) => handleDragOver(event, item.id)}
				on:drop={(event) => handleDrop(event, item.id)}
				on:dragend={handleDragEnd}
				animate:flip={item.id === draggingId ? undefined : { duration: 500 }}
			>
				{#if overId === item.id && overPosition === 'above'}
					<div class="pointer-events-none z-10 h-0.5 bg-primary-600"></div>
				{/if}

				<div
					class={`transition-transform duration-150 ${
						overId === item.id && overPosition === 'above' ? 'translate-y-1' : ''
					} ${overId === item.id && overPosition === 'below' ? '-translate-y-1' : ''}`}
				>
					<LayerItem {item} />
				</div>

				{#if overId === item.id && overPosition === 'below'}
					<div class="pointer-events-none z-10 h-0.5 bg-primary-600"></div>
				{/if}
			</div>
		{/each}
	</div>

	<div
		id="layer-item-background"
		class="flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-2 py-1 text-sm"
	>
		<div class="flex items-center gap-2">
			<button class="cursor-pointer rounded-md p-1 transition-all hover:bg-gray-100">
				<Icon name="Lock" class="size-4 fill-gray-500" />
			</button>
			<div class="size-12 overflow-hidden rounded-sm bg-gray-200"></div>
			<span>Background</span>
		</div>
	</div>
</div>
