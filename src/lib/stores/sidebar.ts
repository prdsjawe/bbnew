import { DefaultSidebar, DefaultSidebarItems } from '$lib/constants/sidebar';
import { createStore } from '../utils';

const initialState: Sidebar.Store = {
	list: [],
	loaded: false,
	active: {} as Sidebar.Item,
	subOption: false
};

const store = createStore(initialState);

let $state = initialState;
store.subscribe((state) => ($state = state));

export default {
	subscribe: store.subscribe,
	reset: store.reset,
	setList(list: Sidebar.Item[]) {
		store.update((state) => {
			state.list.push(...list);
			state.list.push(...DefaultSidebarItems);
			return state;
		});
	},
	setActive(active: any) {
		store.update({ active });
	},
	openSubOption() {
		store.update({ subOption: true });
	},
	closeSubOption() {
		store.update({ subOption: false });
	},
	setLayerActive() {
		store.update({
			active: DefaultSidebarItems.find((item) => item.key === DefaultSidebar.LAYER) as Sidebar.Item
		});
	}
};
