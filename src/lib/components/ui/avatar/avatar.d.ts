declare global {
	namespace Avatar {
		type Size = "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
		type Variant = "image" | "icon" | "text";
		type Status = "none" | "online" | "company" | "verified";

		type SizeClass = Record<Avatar.Size, string>;
		type VariantClass = Record<Avatar.Variant, string>;
		type StatusClass = Record<Avatar.Status, string>;

		interface Props {
			class: string;
			size: Avatar.Size;
			variant: Avatar.Variant;
			status: Avatar.Status;
			profile: boolean;
			verifiedColor: string;
			initial: string;
			href: string;
			target: Utils.AnchorTarget;
			imgUrl: string;
			altText: string;
			trigger: HTMLElement;
			onclick: (event: Utils.CustomButtonEvent) => any;
		}
	}
}

export {};
