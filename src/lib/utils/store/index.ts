import { get, writable } from 'svelte/store';

export default <T>(initialState: T): Utils.Store<T> => {
	const store = writable(structuredClone(initialState));

	const u = (ps: Partial<T> | ((state: T) => Partial<T>)) => {
		if (typeof ps === 'function') {
			store.update((state) => ({ ...state, ...ps(state) }));
			return;
		}

		store.update((state) => ({ ...state, ...ps }));
	};

	const reset = () => store.set(structuredClone(initialState));

	return {
		set: store.set,
		subscribe: store.subscribe,
		update: u,
		reset
	};
};
