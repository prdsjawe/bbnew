<script lang="ts">
	import Icon from "../icon/icon.svelte";

	let {
		id = "dropdown-item",
		label = "Text",
		href = "",
		target = "",
		icon = "ArrowRight",
		onclick
	}: Partial<DropdownItem.Props> = $props();
</script>

{#snippet dropdownItem()}
	<div class="flex items-center gap-2">
		<Icon name={icon} class="size-4 fill-gray-500" />
		<span class="text-sm font-medium">{label}</span>
	</div>
	<div></div>
{/snippet}

<div class="dropdown-item px-1 py-px">
	{#if onclick}
		<button {id} {onclick}>
			{@render dropdownItem()}
		</button>
	{:else if href}
		<a {id} {href} {target}>
			{@render dropdownItem()}
		</a>
	{/if}
</div>
