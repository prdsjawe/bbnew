declare global {
	namespace CustomCreator {
		interface AdSize {
			name: string;
			image: string;
		}

		interface SidebarProps {
			subOption: boolean;
		}

		interface AdSizeSidebarProps {}

		interface PresetItemProps {
			item: AdSize;
		}
	}
}

export {};
