import createStore from '$lib/utils/store';

const initialState = {};

const store = createStore(initialState);

let $state = initialState;
store.subscribe((state) => ($state = state));

export default {
	subscribe: store.subscribe,
	reset: store.reset
};
