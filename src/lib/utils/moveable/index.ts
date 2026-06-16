import Moveable from 'moveable';

export default (container: HTMLElement, options: Moveable.Options): Moveable.Response => {
	const moveable = new Moveable(container, {
		target: null,
		draggable: true,
		resizable: true,
		rotatable: true,
		origin: false,
		throttleDrag: 0,
		keepRatio: false,
		avoidClickEventOnDrag: true,
		activationDistance: 3,
		bounds: { left: 0, top: 0, right: container.clientWidth, bottom: container.clientHeight },
		...options.base
	});

	moveable.on('drag', options.onDrag);
	moveable.on('dragEnd', (e) => options.onDragEnd?.(e));
	moveable.on('resize', options.onResize);
	moveable.on('resizeEnd', (e) => options.onResizeEnd?.(e));
	moveable.on('rotate', options.onRotate);
	moveable.on('rotateEnd', (e) => options.onRotateEnd?.(e));

	const mouseDownHandler = (e: MouseEvent) => {
		const targetEl = e.target as HTMLElement;
		const layerEl = targetEl.closest('[data-layer]') as HTMLElement | null;

		// Inside container but not on a layer -> clear target
		if (container.contains(targetEl) && !layerEl) {
			moveable.setState({ target: null });
			options.onDeselect?.();
			return;
		}

		// Clicked on a layer
		if (layerEl) {
			if (targetEl.closest('[data-ignore-moveable]')) return;

			moveable.setState({ target: layerEl }, () => {
				options.onSelect?.(layerEl);
				moveable.dragStart(e);
			});
			return;
		}
	};

	const outsideClickHandler = (e: MouseEvent) => {
		const targetEl = e.target as HTMLElement;
		if (!container.contains(targetEl)) {
			moveable.setState({ target: null });
			options.onDeselect?.();
		}
	};

	container.addEventListener('mousedown', mouseDownHandler);
	document.addEventListener('mousedown', outsideClickHandler);

	return {
		updateRect: moveable.updateRect,
		select: (id: string) => {
			const targetEl = document.getElementById(id) as HTMLElement;
			if (targetEl.closest('[data-ignore-moveable]')) return;
			moveable.setState({ target: targetEl });
		},
		deselectAll: () => {
			moveable.setState({ target: null });
			options.onDeselect?.();
		},
		destroy: () => {
			container.removeEventListener('mousedown', mouseDownHandler);
			document.removeEventListener('mousedown', outsideClickHandler);
			moveable.destroy();
		}
	};
};
