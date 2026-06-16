declare global {
	namespace Button {
		type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
		type Role = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success' | 'warning' | 'accent';
		type Variant = 'default' | 'flat' | 'plain' | 'outline' | 'soft' | 'ghost' | 'disabled';

		type SizeClass = Record<Button.Size, string>;
		type RoleClass = Record<Button.Role, string>;
		type VariantClass = Record<Button.Variant, string>;

		interface Props extends Utils.ButtonAttrs {
			id: string;
			class: string;
			size: Button.Size;
			role: Button.Role;
			variant: Button.Variant;
			loading: boolean;
			ariaLabel: string;
			grow: boolean;
			tabindex: number;
			icon: Icon.Name;
			leftIcon: Icon.Name;
			rightIcon: Icon.Name;
			trigger: HTMLElement;
			children: Utils.Snippet;
			leftSlot: Utils.Snippet;
			onclick: (event: Utils.CustomButtonEvent) => void;
		}
	}
}

export {};
