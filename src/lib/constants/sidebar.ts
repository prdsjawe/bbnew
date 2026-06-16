import { Layer as LayerComp } from '$lib/components/tools/sidebar-items';

export enum DefaultSidebar {
	LAYER = 'LAYER'
}

export const DefaultSidebarItems: Sidebar.Item[] = [
	{
		key: DefaultSidebar.LAYER,
		icon: 'AdSize',
		label: 'Ad Sizes',
		component: LayerComp,
		hidden: true
	}
];
