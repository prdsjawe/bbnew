<script lang="ts">
	import { loadImage } from '$lib/utils';
	import { onMount } from 'svelte';

	let { key, layer }: Workspace.LayerProps = $props();
	let loaded: Design.ImageLoadState = $state('loading');

	let imageRef: HTMLElement;
	let imageLayer = layer as Design.ImageLayer;

	onMount(() => {
		loadImage(imageLayer.src).then((img) => {
			if (img) {
				loaded = 'loaded';
			}
		});
	});

	const handleClick = () => {};

	const handleKeydown = () => {};

	const handleRightClick = () => {};
</script>

<div
	id={key}
	bind:this={imageRef}
	role="button"
	tabindex="0"
	data-layer={layer.type}
	onclick={handleClick}
	onkeydown={handleKeydown}
	oncontextmenu={handleRightClick}
	style:position="absolute"
	style:top="0"
	style:left="0"
	style:user-select="none"
	style:z-index={layer.z}
	style:width={layer.transform.width}
	style:height={layer.transform.height}
	style:display={layer.hidden ? 'none' : 'block'}
	style:transform="translate({layer.transform.x}px, {layer.transform.y}px) rotate({layer.transform
		.rotation}deg) scale({layer.transform.flipX ? -1 : 1}, {layer.transform.flipY ? -1 : 1})"
>
	<img
		alt=""
		src={imageLayer.src}
		data-ignore-moveable
		style:width="100%"
		style:height="100%"
		style:object-fit="cover"
		style:user-select="none"
		style:pointer-events="none"
	/>
</div>
