declare global {
	namespace Toggle {
		type Size = "sm" | "md";
		type SizeClass = Record<Toggle.Size, string>;

		interface Props {
			size: Toggle.Size;
			text: boolean;
			label: string;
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
