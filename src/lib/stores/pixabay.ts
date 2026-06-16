import pixabay from '$lib/services/pixabay';
import createStore from '$lib/utils/store';

const initialState: Pixabay.Store = {
	loaded: false,
	hits: [],
	page: 1,
	per_page: 20,
	image_type: 'image',
	totalHits: 0,
	q: 'background'
};

const store = createStore(initialState);

let $state = initialState;
store.subscribe((state) => ($state = state));

export default {
	subscribe: store.subscribe,
	reset: store.reset,
	async getImages(onMount: boolean) {
		if (onMount && $state.loaded && $state.hits.length > 0) {
			return;
		}

		if ($state.loaded && $state.totalHits <= $state.hits.length) {
			return;
		}

		const service = await pixabay.get({
			q: 'background',
			image_type: $state.image_type,
			page: $state.page,
			per_page: $state.per_page,
			safesearch: true
		});

		store.update((state) => {
			state.loaded = true;
			state.totalHits = service.totalHits;
			(state.page++, (state.hits = [...state.hits, ...service.hits]));
			return state;
		});
	}
};
