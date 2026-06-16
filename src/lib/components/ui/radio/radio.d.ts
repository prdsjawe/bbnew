declare global {
	namespace Radio {
		type Size = "sm" | "md";
		type SizeClass = Record<Radio.Size, string>;

		interface Props {
			size: Radio.Size;
			text: boolean;
			name: string;
			group: string | number;
			value: string | number;
			label: string;
			description: string;
			disabled: boolean;
			check: boolean;
			class: string;
			ariaLabel: string;
			onclick: Utils.CustomButtonEvent;
		}
	}
}

export {};
