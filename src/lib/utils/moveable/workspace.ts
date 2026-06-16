import design from '$lib/stores/design';
import { createMoveable } from '..';

const buildMoveableWorkspace = (containerEl: HTMLElement): Moveable.Response => {
	return createMoveable(containerEl as HTMLElement, {
		base: {},
		onDrag: (e) => {
			e.target.style.transform = e.transform;
		},
		onSelect: (target) => {
			const id = target.id;
			design.selectLayer(id);
		},
		onDeselect: () => {
			design.deselectAllLayers();
		},
		onDragEnd: (e) => {
			// console.log(e);
			if (!e.lastEvent) return;
			const id = e.target.id;
			design.updateLayer(id, (l) => {
				l.transform.x = e.lastEvent.translate[0];
				l.transform.y = e.lastEvent.translate[1];
			});
		},
		onResize: (e) => {
			// console.log(e);
			const { width, height, drag } = e;
			e.target.style.width = `${width}px`;
			e.target.style.height = `${height}px`;
			e.target.style.transform = e.transform;
		},
		onResizeEnd: (e) => {
			// console.log(e);
			if (!e.lastEvent) return;
			const id = e.target.id;
			design.updateLayer(id, (l) => {
				l.transform.width = `${e.lastEvent.width}px`;
				l.transform.height = `${e.lastEvent.height}px`;
			});
		},
		onRotate: (e) => {
			// console.log(e);
			e.target.style.transform = e.transform;
		},
		onRotateEnd: (e) => {
			// console.log(e);
			if (!e.lastEvent) return;
			const id = e.target.id;
			design.updateLayer(id, (l) => {
				l.transform.rotation = e.lastEvent.rotation;
			});
		}
	});
};

let moveable: Moveable.Response;

export default {
	init(containerEl: HTMLElement) {
		moveable = buildMoveableWorkspace(containerEl);
	},
	destroy() {
		moveable?.destroy();
	},
	selectLayer(id: string) {
		moveable?.select(id);
	},
	deselectAll() {
		moveable?.deselectAll();
	},
	updateRect() {
		// assuming your Moveable.Response exposes updateRect()
		moveable?.updateRect();
	}
};
