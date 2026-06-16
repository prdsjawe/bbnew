import { derived } from 'svelte/store';
import { createStore } from '../utils';
import { createImmerStore } from '$lib/utils/store/history';

const initialState: Design.Store = {
	loaded: false,
	id: crypto.randomUUID(),
	userId: '0',
	projectName: 'Untitled Project',
	version: '-001',
	units: 'px',
	dpi: 300,
	width: 0,
	height: 0,
	parentWidth: 0,
	parentHeight: 0,
	scaleFactor: 0.75,
	imageScaleFactor: 0.7,
	createdAt: '',
	modifiedAt: '',
	canvas: {
		width: 0,
		height: 0,
		adSize: true,
		background: {
			type: 'solid',
			color: 'white'
		},
		snap: { enabled: false }
	},
	layers: []
};

const store = createImmerStore(initialState);

let $state = initialState;
store.subscribe((state) => ($state = state));

export default {
	subscribe: store.subscribe,
	reset: store.reset,
	undo: store.undo,
	redo: store.redo,
	canRedo: store.canRedo,
	canUndo: store.canUndo,
	canvasWidth: derived(store, (state) => state.width.toString()),
	canvasHeight: derived(store, (state) => state.height.toString()),
	canvasBackground: derived(store, (state) => {
		const bg = state.canvas.background;
		if (bg.type === 'solid') {
			const opacity = bg.opacity ?? 1;
			return `background-color: ${bg.color}; opacity: ${opacity};`;
		} else if (bg?.type === 'gradient') {
			const opacity = bg.opacity ?? 1;
			return `background: linear-gradient(${bg.direction}, ${bg.from}, ${bg.to}); opacity: ${opacity};`;
		} else {
			return 'background-color: white;';
		}
	}),
	setSize(width: number, height: number) {
		store.update((state) => {
			state.width = width;
			state.height = height;
			state.canvas.adSize = true;

			const maxW = state.parentWidth * state.scaleFactor;
			const maxH = state.parentHeight * state.scaleFactor;
			const scale = Math.min(maxW > 0 ? maxW / state.width : 0, maxH > 0 ? maxH / state.height : 0);

			const w = Math.floor(state.width * (scale || 0));
			const h = Math.floor(state.height * (scale || 0));

			state.canvas.width = w;
			state.canvas.height = h;
			state.canvas.adSize = true;
		});
	},
	setParentSize(width: number, height: number) {
		store.update((state) => {
			state.parentWidth = width;
			state.parentHeight = height;

			if (state.width === 0 && state.height === 0) return;

			const maxW = state.parentWidth * state.scaleFactor;
			const maxH = state.parentHeight * state.scaleFactor;
			const scale = Math.min(maxW > 0 ? maxW / state.width : 0, maxH > 0 ? maxH / state.height : 0);

			const w = Math.floor(state.width * (scale || 0));
			const h = Math.floor(state.height * (scale || 0));

			state.canvas.width = w;
			state.canvas.height = h;
		});
	},
	setBackground(image: Pixabay.Hit) {
		store.update((state) => {
			state.canvas.background.type = 'image';
			state.canvas.background = {
				type: 'image',
				imageSrc: image.imageURL,
				previewSrc: image.previewURL,
				alt: image.id,
				left: 0,
				top: 0
			};
		});
	},
	addTextLayer(text: string) {
		store.update((state) => {
			const canvasW = state.canvas.width || state.width || 0;
			const canvasH = state.canvas.height || state.height || 0;

			const boxW = canvasW > 0 ? canvasW * 0.5 : 300;
			const boxH = canvasH > 0 ? canvasH * 0.15 : 80;

			const newLayer: Design.TextLayer = {
				id: crypto.randomUUID(),
				type: 'text',
				name: 'Text',
				locked: false,
				hidden: false,
				selected: false,
				z: state.layers.length + 1,
				transform: {
					x: canvasW > 0 ? (canvasW - boxW) / 2 : 0,
					y: canvasH > 0 ? (canvasH - boxH) / 2 : 0,
					width: `auto`,
					height: `auto`,
					rotation: 0,
					flipX: false,
					flipY: false
				},
				style: {
					opacity: 1,
					blendMode: 'normal'
				},
				text,
				fontFamily: 'Inter',
				fontSize: 48,
				fontWeight: 'bold',
				fontStyle: 'normal',
				lineHeight: 1.2,
				letterSpacing: 0,
				align: 'left',
				verticalAlign: 'top',
				fill: '#000000',
				padding: { top: 1, right: 1, bottom: 1, left: 1 },
				autoResize: 'none'
			};

			state.layers = [...state.layers, newLayer];
		});
	},
	addPixabayImageLayer(image: Pixabay.Hit) {
		store.update((state) => {
			const previewW = state.canvas.width;
			const previewH = state.canvas.height;

			const targetW = previewW * state.imageScaleFactor;
			const targetH = previewH * state.imageScaleFactor;

			const imgAR = image.imageWidth / image.imageHeight;
			const boxAR = targetW / targetH;

			let imageW = 0,
				imageH = 0;

			if (imgAR > boxAR) {
				imageW = targetW;
				imageH = targetW / imgAR;
			} else {
				imageH = targetH;
				imageW = targetH * imgAR;
			}

			const newLayer: Design.ImageLayer = {
				id: crypto.randomUUID(),
				type: 'image',
				name: `Image`,
				locked: false,
				hidden: false,
				z: state.layers.length + 1,
				width: image.imageWidth,
				height: image.imageHeight,
				transform: {
					x: 0,
					y: 0,
					width: `${imageW}px`,
					height: `${imageH}px`,
					rotation: 0,
					flipX: false,
					flipY: false
				},
				style: {
					opacity: 1,
					blendMode: 'normal'
				},
				src: image.largeImageURL,
				preview: image.previewURL,
				objectFit: 'contain',
				selected: false
			};

			state.layers = [...state.layers, newLayer];
		});
	},
	deleteLayer(layerId: string) {
		store.update((state) => {
			state.layers = state.layers.filter((layer) => layer.id !== layerId);
		});
	},
	selectLayer(layerId: string) {
		store.update((state) => {
			for (const layer of state.layers) {
				layer.selected = layer.id === layerId;
			}
		});
	},
	deselectAllLayers() {
		store.update((state) => {
			for (const layer of state.layers) {
				layer.selected = false;
			}
		});
	},
	updateLayer(layerId: string, updater: (layer: Design.Layer) => void) {
		store.update((state) => {
			const layer = state.layers.find((l) => l.id === layerId);
			if (!layer) return;

			updater(layer);
		});
	},
	updateLayerOrder(movedId: string, newIndex: number) {
		store.update((state) => {
			const total = state.layers.length;
			if (total === 0) return;

			const sorted = [...state.layers].sort((a, b) => a.z - b.z);

			const movedIndex = sorted.findIndex((l) => l.id === movedId);
			if (movedIndex === -1) return;

			const [moved] = sorted.splice(movedIndex, 1);
			sorted.splice(newIndex, 0, moved);

			sorted.forEach((layer, index) => {
				layer.z = total - index;
			});
		});
	}
};
