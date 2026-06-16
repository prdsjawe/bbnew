<script lang="ts">
	import design from '$lib/stores/design';
	import { loadImage } from '$lib/utils';
	import Image from './image.svelte';

	let { width, height } = $props();
	const canvasBackground = design.canvasBackground;

	let state: Design.ImageLoadState = $state('loading');

	$effect(() => {
		if ($design.canvas.background.type === 'image' && $design.canvas.background.imageSrc) {
			state = 'loading';
		}

		if ($design.canvas.background.type === 'image') {
			loadImage($design.canvas.background.imageSrc).then((img) => {
				if (!!img) state = 'loaded';
			});
		}
	});

	const handleClick = () => {};

	const handleKeydown = () => {};
</script>

<div
	data-ignore-moveable
	role="button"
	tabindex="0"
	onclick={handleClick}
	onkeydown={handleKeydown}
	style:position="absolute"
	style:top="0"
	style:left="0"
	style:width="{width}px"
	style:height="{height}px"
	style={$canvasBackground}
>
	{#if $design.canvas.background.type === 'solid' || $design.canvas.background.type === 'gradient'}
		<div
			data-ignore-moveable
			style={$canvasBackground}
			style:width="100%"
			style:height="100%"
			style:overflow="hidden"
		></div>
	{:else}
		<Image {state} />
	{/if}
</div>
