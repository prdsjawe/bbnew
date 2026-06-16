<script lang="ts">
	let { class: className = '' } = $props();
</script>

<div class="flex w-full items-center justify-center {className}">
	<div class="h-[40px] w-[53px] overflow-hidden">
		<img src="/loading.gif" class="size-full object-contain" alt="loading" />
	</div>
</div>
