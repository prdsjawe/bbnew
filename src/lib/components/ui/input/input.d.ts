declare global {
	namespace Input {
		type Size = "sm" | "md";

		type SizeClass = Record<Input.Size, string>;

		interface Props {
			id: string;
			name: string;
			label: string;
			value: string;
			placeholder: string;
			class: string;
			required: boolean;
			helper: string;
			error: string;
			disabled: boolean;
			size: Input.Size;
			type: Utils.InputType;
			leftSlot: Utils.Snippet;
			rightSlot: Utils.Snippet;
			outerRightSlot: Utils.Snippet;
			oninput: (event: Utils.CustomInputEvent) => void;
		}

		interface ButtonProps extends Props {
			buttonText: string;
			buttonLeftIcon: Icon.Name;
			onclick: (event: Utils.CustomButtonEvent) => void;
		}
	}
}

export {};
