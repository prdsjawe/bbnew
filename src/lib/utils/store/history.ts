import { applyPatches, enablePatches, produce, produceWithPatches, type Objectish } from 'immer';
import { tick } from 'svelte';
import { derived, get, writable } from 'svelte/store';

export const createImmerStore = <T>(initialState: T): Utils.HistoryStore<T> => {
	let limit = 50;

	enablePatches();
	const store = writable(structuredClone(initialState));

	const undoStackStore = writable<Utils.HistoryEntry<T>[]>([]);
	const redoStackStore = writable<Utils.HistoryEntry<T>[]>([]);

	const canUndo = derived(undoStackStore, (state) => state.length > 0);
	const canRedo = derived(redoStackStore, (state) => state.length > 0);

	const blacklist: (string | number)[][] = [
		['id'],
		['userId'],
		['projectName'],
		['version'],
		['units'],
		['dpi'],
		['createdAt'],
		['modifiedAt'],
		['parentWidth'],
		['parentHeight'],
		['scaleFactor'],
		['imageScaleFactor'],
		['loaded'],
		['width'],
		['height'],
		['canvas', '*'],
		['layers', '*', 'selected'],
		['layers', '*', 'hidden']
	];

	const isBlacklistedPath = (path: (string | number)[]) =>
		blacklist.some((bl) => {
			return bl.length <= path.length && bl.every((seg, i) => seg === path[i] || seg === '*');
		});

	const set: Utils.HistoryStore<T>['set'] = (state: T) => {
		store.set(state);
		undoStackStore.set([]);
		redoStackStore.set([]);
	};

	const update: Utils.HistoryStore<T>['update'] = (recipe) => {
		store.update((state) => {
			const [nextState, patches, inversePatches] = produceWithPatches(state, recipe);

			const filteredPatches: typeof patches = [];
			const filteredInversePatches: typeof inversePatches = [];

			patches.forEach((patch, index) => {
				if (!isBlacklistedPath(patch.path)) {
					filteredPatches.push(patch);
					filteredInversePatches.push(inversePatches[index]);
				}
			});

			const allEmptyLayersPatches =
				filteredPatches.length > 0 &&
				filteredPatches.every((patch, index) => {
					const inversePatch = filteredInversePatches[index];
					return (
						patch.path[0] === 'layers' &&
						Array.isArray(patch.value) &&
						patch.value.length === 0 &&
						Array.isArray(inversePatch.value) &&
						inversePatch.value.length === 0
					);
				});

			if (allEmptyLayersPatches) {
				return nextState;
			}

			if (filteredPatches.length === 0) {
				return nextState;
			}

			undoStackStore.update((state) =>
				produce(state, (draft) => {
					draft.push({
						patches: filteredPatches,
						inversePatches: filteredInversePatches
					});

					if (draft.length > limit) {
						draft.shift();
					}
				})
			);

			redoStackStore.set([]);
			return nextState;
		});
	};

	const extractFromStack = (store: import('svelte/store').Writable<Utils.HistoryEntry<T>[]>) => {
		let entry!: Utils.HistoryEntry<T>;

		store.update((stack) => {
			const newStack = [...stack];
			entry = newStack.pop() as Utils.HistoryEntry<T>;
			return newStack;
		});

		return entry;
	};

	const undo = async () => {
		if (!get(canUndo)) return;
		let entry = extractFromStack(undoStackStore);
		const next = applyPatches(get(store) as Objectish, entry.inversePatches) as T;
		redoStackStore.update((state) => {
			state.push(entry);
			return state;
		});

		await tick();
		store.set(next);
	};

	const redo = async () => {
		if (!get(canRedo)) return;
		let entry = extractFromStack(redoStackStore);
		const next = applyPatches(get(store) as Objectish, entry.patches) as T;
		undoStackStore.update((state) => {
			state.push(entry);
			return state;
		});

		await tick();
		store.set(next);
	};

	const reset = () => {
		set(structuredClone(initialState));
	};

	// store.subscribe((state) => {
	// 	console.log(get(undoStackStore));
	// 	console.log(get(redoStackStore));
	// });

	return {
		subscribe: store.subscribe,
		set,
		update,
		reset,
		undo,
		redo,
		canUndo,
		canRedo
	};
};
