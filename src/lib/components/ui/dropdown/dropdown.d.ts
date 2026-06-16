declare global {
	namespace DropdownItem {
		interface Props {
			id: string;
			label: string;
			href: string;
			icon: Icon.Name;
			target: Utils.AnchorTarget;
			avatar: string;
			email: string;
			username: string;
			onclick: (event: Utils.CustomButtonEvent) => any;
		}
	}

	namespace Dropdown {
		type Trigger = "button" | "icon" | "avatar";
		interface Props {
			label: string;
			trigger: Trigger;
			avatar: string;
			accountProfile: Utils.Snippet;
			header: Utils.Snippet;
			menuList: Utils.Snippet;
		}
	}
}

export {};
