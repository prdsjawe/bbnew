<script lang="ts">
	import { Button, Icon } from '$lib/components/ui';
	import design from '$lib/stores/design';
	import moveable from '$lib/utils/moveable/workspace';
	import Contextmenu from './contextmenu.svelte';

	let { item }: { item: Design.Layer } = $props();

	let visibleIcon: Icon.Name = $state('Eye');
	const handleClick = (e: MouseEvent) => {
		e.preventDefault();
		design.selectLayer(item.id);

		if (item.hidden === false) {
			moveable.selectLayer(item.id);
		}
	};

	const handleToggleVisibility = (e: Utils.CustomButtonEvent) => {
		e.preventDefault();
		e.stopPropagation();

		design.updateLayer(item.id, (l) => {
			if (!l.hidden !== true) {
				moveable.deselectAll();
			}

			l.hidden = !l.hidden;
		});
	};

	$effect(() => {
		if (item.hidden) visibleIcon = 'EyeSlash';
		else visibleIcon = 'Eye';
	});

	const handleKeydown = () => {};
</script>

<div
	role="button"
	onclick={handleClick}
	onkeydown={handleKeydown}
	tabindex="0"
	id="layer-item-{item.id}"
	class="flex w-full items-center justify-between gap-2 rounded-lg border-1 bg-white px-2 py-1 text-sm {item.selected
		? 'border-primary-600'
		: 'border-gray-300'}"
>
	<div class="flex items-center gap-2">
		<button
			onclick={handleToggleVisibility}
			class="cursor-pointer rounded-md p-1 transition-all hover:bg-gray-100"
		>
			<Icon name={visibleIcon} class="size-4 fill-gray-500" />
		</button>
		<div class="size-12 overflow-hidden rounded-sm bg-gray-200">
			{#if item.type === 'image'}
				<img
					src={item.preview}
					alt=""
					class="pointer-events-none size-full object-cover select-none"
				/>
			{/if}
		</div>
		<span>{item.name}</span>
	</div>

	<Contextmenu {item} />
</div>
