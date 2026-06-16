declare global {
	namespace Badge {
		type Size = "sm" | "md" | "lg";
		type Type = "pill" | "badge";
		type Order = "leading" | "trailing";
		type Variant = "color" | "outline" | "modern";
		type Icon = "none" | "dot" | "image" | "close" | "icon";
		type Color = "primary" | "secondary" | "danger" | "success" | "warning";

		type OrderClass = Record<Badge.Order, string>;
		type TypeClass = Record<Badge.Type, string>;
		type ColorClass = Record<Badge.Color, string>;
		type SizeClass = Record<Badge.Size, string>;
		type VariantClass = Record<Badge.Variant, string>;

		interface Props {
			id: string;
			class: string;
			type: Badge.Type;
			variant: Badge.Variant;
			icon: Badge.Icon;
			iconName: Icon.Name;
			order: Badge.Order;
			size: Badge.Size;
			color: Badge.Color;
			children: Utils.Snippet;
		}
	}

	namespace BadgeGroup {
		type Direction = "leading" | "trailing";

		type DirectionClass = Record<BadgeGroup.Direction, string>;

		interface Props extends Badge.Props {
			id: string;
			class: string;
			label: string;
			size: Badge.Size;
			color: Badge.Color;
			variant: Badge.Variant;
			direction: BadgeGroup.Direction;
			children: Utils.Snippet;
			icon: Icon.Name;
			showIcon: boolean;
		}
	}
}

export {};
