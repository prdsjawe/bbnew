<script lang="ts">
	import Avatar from "../avatar/avatar.svelte";
	import Icon from "../icon/icon.svelte";

	let {
		id = "dropdown-item",
		label = "Text",
		href = "",
		target = "",
		icon = "ArrowRight",
		avatar = "",
		email = "",
		username = "",
		onclick
	}: Partial<DropdownItem.Props> = $props();
</script>

{#snippet dropdownItemProfile()}
	<div class="flex items-center gap-3">
		<Avatar imgUrl={avatar} size="md" status="online"></Avatar>
		<div class="flex flex-col justify-start text-left">
			<span class="text-sm font-semibold">{username}</span>
			<span class="text-sm text-gray-500">{email}</span>
		</div>
	</div>
{/snippet}

<div class="dropdown-item border-b border-gray-100 p-1.5">
	{#if onclick}
		<button {id} {onclick}>
			{@render dropdownItemProfile()}
		</button>
	{:else if href}
		<a {id} {href} {target}>
			{@render dropdownItemProfile()}
		</a>
	{/if}
</div>
