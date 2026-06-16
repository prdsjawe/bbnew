<script lang="ts">
	import { Button } from '$lib/components/ui';
	import sidebar from '$lib/stores/sidebar';

	let { main, suboption }: OptionWrapper.Props = $props();
</script>

<div class="relative h-full w-[350px] overflow-hidden">
	<div
		class="absolute top-0 left-0 h-full w-[350px] p-4 transition-transform duration-500 ease-in-out {$sidebar.subOption
			? '-translate-x-full'
			: 'translate-x-0'}"
	>
		{@render main()}
	</div>
	{#if suboption}
		<div
			class="absolute top-0 left-0 h-full w-[350px] p-4 transition-transform duration-500 ease-in-out {$sidebar.subOption
				? 'translate-x-0'
				: 'translate-x-full'}"
		>
			<div class="flex flex-col items-start justify-start gap-4">
				<Button
					grow
					role="secondary"
					variant="outline"
					leftIcon="CaretLeft"
					size="sm"
					onclick={() => sidebar.closeSubOption()}
				>
					Back
				</Button>

				{@render suboption()}
			</div>
		</div>
	{/if}
</div>
