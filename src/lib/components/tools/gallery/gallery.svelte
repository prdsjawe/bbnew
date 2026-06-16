<script lang="ts">
	import { Button } from '$lib/components/ui';
	import pixabay from '$lib/stores/pixabay';
	import { createInfiniteScrollObserver } from '$lib/utils';
	import { onMount, tick } from 'svelte';
	import Image from './image.svelte';

	let parentEl: HTMLElement;
	let gap: number = 8;

	let images: Pixabay.JustifiedRow[] = $state([]);
	let sentinel: HTMLElement = $state({} as HTMLElement);

	let initialized = false;
	let loading = false;

	const prepareImages = () => {
		const hits = $pixabay.hits;
		const containerWidth = parentEl.offsetWidth;
		images = Array.from({ length: Math.ceil(hits.length / 2) }, (_, i) => {
			const a = hits[i * 2];
			const b = hits[i * 2 + 1];
			if (!a) return null;

			// handle both images' aspect ratios
			const arA = a.webformatWidth / a.webformatHeight;
			const arB = b ? b.webformatWidth / b.webformatHeight : 0;

			// solve height so both + gap fit container
			const H = b ? (containerWidth - gap) / (arA + arB) : containerWidth / arA;

			const items = [a, b].filter(Boolean).map((img) => ({
				id: img.id,
				previewSrc: img.previewURL,
				imageSrc: img.webformatURL,
				aspectRatio: img.webformatWidth / img.webformatHeight,
				width: (img.webformatWidth / img.webformatHeight) * H,
				height: H
			}));

			return { rowHeight: H, items };
		})
			.filter(Boolean)
			.filter((item) => item != null);
	};

	async function init(onMount = false) {
		if (loading) return;
		loading = true;

		await pixabay.getImages(onMount);
		await tick();
		prepareImages();

		loading = false;
		if (onMount) initialized = true; // first load completed
	}

	onMount(() => {
		init(true); // run exactly once on mount

		const { observe, disconnect } = createInfiniteScrollObserver(parentEl, sentinel, async () => {
			if (!initialized || loading) return;
			await init();
		});

		observe();

		return () => {
			images = [];
			disconnect();
		};
	});
</script>

<div class="relative flex w-full flex-grow overflow-x-hidden overflow-y-auto">
	<div class="absolute w-full px-0.5">
		<div class="mr-2 flex min-h-[80vh] flex-wrap gap-2" bind:this={parentEl}>
			{#if $pixabay.loaded}
				{#each images as row, rowIndex (rowIndex)}
					<div class="flex flex-row" style="gap:{gap}px;line-height:0">
						{#each row.items as image, imageIndex (`${rowIndex}-${imageIndex}`)}
							<Image index={imageIndex} {image} />
						{/each}
					</div>
				{/each}
			{/if}
		</div>
		<div bind:this={sentinel} class="h-1 w-full"></div>
	</div>
</div>

<style lang="postcss">
	@reference "tailwindcss";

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
</style>
