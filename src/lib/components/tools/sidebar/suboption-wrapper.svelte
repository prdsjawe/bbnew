<script lang="ts">
	let { active = false, main, suboption }: OptionWrapper.Props = $props();
	let side = $state(active);

	$effect(() => {
		side = active;
	});
</script>

<div class="relative h-full w-[320px] overflow-hidden">
	<div
		class="absolute top-0 left-0 h-full w-[320px] p-4 transition-transform duration-500 ease-in-out {side
			? '-translate-x-full'
			: ' translate-x-0'}"
	>
		{@render main()}
	</div>
	{#if suboption}
		<div
			class="absolute top-0 left-0 h-full w-[320px] p-4 transition-transform duration-500 ease-in-out {side
				? 'translate-x-0'
				: 'translate-x-full'}"
		>
			{@render suboption()}
		</div>
	{/if}
</div>
