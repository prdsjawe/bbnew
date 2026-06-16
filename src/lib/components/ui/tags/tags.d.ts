declare global {
	namespace Tags {
		type Size = "sm" | "md" | "lg";

		type SizeClass = Record<Tags.Size, string>;

		interface Props {
			id: string;
			label: string;
			size: Tags.Size;
			icon: Icon.Name;
			avatar: boolean;
			cross: boolean;
			class: string;
			children: Utils.Snippet;
			leftSlot: Utils.Snippet;
			rightSlot: Utils.Snippet;
		}
	}
}

export {};
