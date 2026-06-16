declare global {
	namespace Link {
		type Role = "primary" | "secondary" | "tertiary" | "danger" | "success" | "warning";
		type RoleClass = Record<Link.Role, string>;

		interface Props extends Button.Props {
			id: string;
			class: string;
			href: string;
			button: boolean;
			children: import("svelte").Snippet;
			target: Utils.AnchorTarget;
		}
	}
}

export {};
