import {
	AdSizeComp,
	TemplatesComp,
	ProjectsComp,
	BrandKitComp,
	PhotosComp,
	ThreeDBooksComp,
	TextComp,
	ImagesComp,
	ElementsComp,
	MusicComp
} from '../components/sidebar-items';

export enum CustomCreatorSidebar {
	NONE = 'NONE',
	AD_SIZES = 'AD_SIZES',
	BRAND_KIT = 'BRAND_KIT',
	TEMPLATES = 'TEMPLATES',
	PROJECTS = 'PROJECTS',
	PHOTOS = 'PHOTOS',
	THREED_BOOKS = 'THREED_BOOKS',
	TEXT = 'TEXT',
	IMAGES = 'IMAGES',
	ELEMENTS = 'ELEMENTS',
	UPLOADS = 'UPLOADS',
	MUSIC = 'MUSIC'
}

export const CustomCreatorSidebarItems: Sidebar.Item[] = [
	{
		key: CustomCreatorSidebar.AD_SIZES,
		icon: 'AdSize',
		label: 'Ad Sizes',
		component: AdSizeComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.TEMPLATES,
		icon: 'Templates',
		label: 'Templates',
		component: TemplatesComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.PHOTOS,
		icon: 'Images',
		label: 'Photos',
		component: PhotosComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.THREED_BOOKS,
		icon: '3DBook',
		label: '3D Book',
		component: ThreeDBooksComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.TEXT,
		icon: 'Text',
		label: 'Text',
		component: TextComp,
		hidden: false
	},

	{
		key: CustomCreatorSidebar.IMAGES,
		icon: 'Stamps',
		label: 'Stamps',
		component: ImagesComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.ELEMENTS,
		icon: 'Elements',
		label: 'Elements',
		component: ElementsComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.UPLOADS,
		icon: 'Uploads',
		label: 'Uploads',
		component: ImagesComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.PROJECTS,
		icon: 'Projects',
		label: 'Projects',
		component: ProjectsComp,
		hidden: false
	},
	{
		key: CustomCreatorSidebar.BRAND_KIT,
		icon: 'BrandKit',
		label: 'Brand Kit',
		component: BrandKitComp,
		hidden: false
	}

	// {
	// 	key: CustomCreatorSidebar.MUSIC,
	// 	icon: 'Music',
	// 	label: 'Music',
	// 	component: MusicComp
	// }
];
