<script lang="ts">
	import design from '$lib/stores/design';
	import { loadImage } from '$lib/utils';
	import { blur } from 'svelte/transition';

	let { state } = $props();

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
</script>

{#if $design.canvas.background.type === 'image'}
	<div
		data-ignore-moveable
		style:width="100%"
		style:height="100%"
		style:overflow="hidden"
		style:postion="relative"
	>
		<img
			alt=""
			data-ignore-moveable
			src={$design.canvas.background.previewSrc}
			style:width="100%"
			style:height="100%"
			style:object-fit="cover"
			style:filter="blur(12px)"
			style:transform="scale(1.03)"
			style:transition="opacity 200ms ease-out"
			style={state === 'loading' ? 'opacity: 1;' : 'transition-delay: 500ms; opacity: 0;'}
		/>

		{#if state === 'loaded'}
			<img
				data-ignore-moveable
				transition:blur
				src={$design.canvas.background.imageSrc}
				alt={$design.canvas.background.alt}
				style:width="100%"
				style:height="100%"
				style:object-fit="cover"
				style:object-position="center"
				style:position="absolute"
				style:inset="0"
				style:transition="opacity 200ms ease-out"
			/>
		{/if}
	</div>
{/if}
