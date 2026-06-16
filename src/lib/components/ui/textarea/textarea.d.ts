declare global {
	namespace Textarea {
		type Size = "sm" | "md";

		type SizeClass = Record<Textarea.Size, string>;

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
			size: Textarea.Size;
			rows: number;
			oninput: (event: Utils.CustomTextAreaEvent) => void;
		}
	}
}

export {};
