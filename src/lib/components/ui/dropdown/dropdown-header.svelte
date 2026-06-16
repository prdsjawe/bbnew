<script lang="ts">
	let { label = "" }: Partial<DropdownItem.Props> = $props();
</script>

<div class="dropdown-item border-b border-gray-100 p-1.5">
	<div class="w-full min-w-60 px-2.5 py-1">
		<span class="text-sm font-semibold">{label}</span>
	</div>
</div>
