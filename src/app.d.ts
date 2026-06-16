declare global {
	namespace Utils {
		type Snippet = import('svelte').Snippet;
		type AnchorTarget = import('svelte/elements').HTMLAttributeAnchorTarget;
		type ButtonAttrs = import('svelte/elements').HTMLButtonAttributes;
		type InputType = import('svelte/elements').HTMLInputTypeAttribute;
		type CustomInputEvent = Event & { currentTarget: EventTarget & HTMLInputElement };
		type CustomButtonEvent = Event & { currentTarget: EventTarget & HTMLButtonElement };
		type CustomTextAreaEvent = Event & { currentTarget: EventTarget & HTMLTextAreaElement };
		type Instance = import('tippy.js').Instance;

		type Patch<T> = import('immer').Patch<T>;

		interface HistoryEntry<T> {
			patches: Patch<T>[];
			inversePatches: Patch<T>[];
		}

		interface HistoryStore<T> {
			set: import('svelte/store').Writable<T>['set'];
			subscribe: import('svelte/store').Writable<T>['subscribe'];
			update: (recipe: (draft: import('immer').Draft<T>) => void) => void;
			reset: () => void;
			undo: () => void;
			redo: () => void;
			canUndo: import('svelte/store').Readable<boolean>;
			canRedo: import('svelte/store').Readable<boolean>;
		}

		interface Store<T> {
			set: import('svelte/store').Writable<T>['set'];
			subscribe: import('svelte/store').Writable<T>['subscribe'];
			update: (ps: Partial<T> | ((state: T) => Partial<T>)) => void;
			reset: () => void;
		}
	}
}

export {};
