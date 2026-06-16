<script lang="ts">
	let { children }: SidebarWrapper.Props = $props();
</script>

<div class="relative h-full w-[350px] rounded-xl border border-gray-300 bg-white">
	<div class="absolute inset-0 size-full">
		{@render children()}
	</div>
</div>
