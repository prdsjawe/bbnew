declare global {
	namespace Checkbox {
		type Size = "sm" | "md";
		type SizeClass = Record<Checkbox.Size, string>;

		interface Props {
			size: Checkbox.Size;
			text: boolean;
			label: string;
			name: string;
			description: string;
			disabled: boolean;
			checked: boolean;
			class: string;
			ariaLabel: string;
			onclick: Utils.CustomButtonEvent;
		}
	}
}

export {};
