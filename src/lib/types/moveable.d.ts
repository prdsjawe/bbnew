declare global {
	namespace Moveable {
		type Base = import('moveable').Moveable;
		type WithEventStop = import('moveable').WithEventStop;
		type OnDrag = import('moveable').OnDrag;
		type OnDragEnd = import('moveable').OnDragEnd;
		type OnResize = import('moveable').OnResize;
		type OnResizeEnd = import('moveable').OnResizeEnd;
		type OnRotate = import('moveable').OnRotate;
		type OnRotateEnd = import('moveable').OnRotateEnd;

		interface Options {
			base: Partial<Base>;
			onSelect?: (target: HTMLElement) => void;
			onDeselect?: () => void;
			onDrag: (e: OnEvent<OnDrag & WithEventStop, Base>) => any;
			onDragEnd?: (e: OnEvent<OnDragEnd & WithEventStop, Base>) => any;
			onResize: (e: OnEvent<OnResize & WithEventStop, Base>) => any;
			onResizeEnd?: (e: OnEvent<OnDrag & WithEventStop, Base>) => any;
			onRotate: (e: OnEvent<OnRotate & WithEventStop, Base>) => any;
			onRotateEnd?: (e: OnEvent<OnDrag & WithEventStop, Base>) => any;
		}

		interface Response {
			destroy: () => any;
			deselectAll: () => any;
			select: (...args: any[]) => any;
			updateRect: () => void;
		}

		interface Store {
			moveable: Response | null;
		}
	}
}

export {};
