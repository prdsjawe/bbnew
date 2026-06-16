declare global {
	namespace Sidebar {
		interface Props {
			icon: Icon.Name;
			label: string;
			active: boolean;
			onclick: () => any;
		}

		interface Item {
			key: any;
			label: string;
			icon: Icon.Name;
			component: import('svelte').Component;
			hidden: boolean;
		}

		interface Store {
			list: Item[];
			loaded: boolean;
			active: Item;
			subOption: boolean;
		}
	}

	namespace SidebarWrapper {
		interface Props {
			children: Utils.Snippet;
		}
	}

	namespace OptionWrapper {
		interface Props {
			main: Utils.Snippet;
			suboption?: Utils.Snippet;
		}
	}
}

export {};
