<script>
	import { OptionWrapper, Gallery } from '$lib/components/tools';
	import { Button, Input, Icon } from '$lib/components/ui';
</script>

<OptionWrapper>
	{#snippet main()}
		<div class="flex h-full flex-col items-start justify-start gap-4">
			<Input placeholder="Search Photos">
				{#snippet leftSlot()}
					<Icon name="Search" class="size-4 fill-gray-500" />
				{/snippet}
			</Input>

			<Gallery />
		</div>
	{/snippet}
</OptionWrapper>
