<script lang="ts">
	import design from '$lib/stores/design';
	import pixabay from '$lib/stores/pixabay';
	import { loadImage } from '$lib/utils';
	import { onMount } from 'svelte';
	import { blur } from 'svelte/transition';
	let { index, image }: { index: number; image: Pixabay.JustifiedImage } = $props();

	let state: Design.ImageLoadState = $state('loading');

	const handleClick = () => {
		const hit = $pixabay.hits.find((item) => item.id === image.id) as Pixabay.Hit;
		design.addPixabayImageLayer(hit);
	};

	onMount(() => {
		loadImage(image.imageSrc).then((img) => {
			if (img) {
				state = 'loaded';
			}
		});
	});
</script>

<button onclick={handleClick}>
	<div
		data-key={index}
		class="group block cursor-pointer overflow-hidden rounded-sm bg-gray-300"
		style="width:{image.width}px;height:{image.height}px;"
	>
		<div style={`width: 100%; height: 100%; overflow: hidden; position: relative;`}>
			<img
				alt=""
				src={image.imageSrc}
				class="transform-all h-full w-full scale-103 object-cover object-center blur-md duration-200 ease-out"
				style="{state === 'loading' ? 'opacity: 1;' : 'transition-delay: 500ms; opacity: 0;'};"
			/>

			{#if state === 'loaded'}
				<img
					transition:blur
					src={image.imageSrc}
					alt=""
					style={`width: 100%; height: 100%; object-fit: cover; object-position: center; position: absolute; inset: 0; transition: opacity 200ms ease-out;`}
				/>
			{/if}
		</div>
	</div>
</button>
