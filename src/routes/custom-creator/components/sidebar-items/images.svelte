<script>
	import sidebar from '$lib/stores/sidebar';
	import PresetItem from './preset-item.svelte';
	import { OptionWrapper } from '$lib/components/tools';
	import { Button, Input, Icon } from '$lib/components/ui';
</script>

<OptionWrapper>
	{#snippet main()}
		<div class="flex flex-col items-start justify-start gap-4">
			<Input placeholder="Search an Image">
				{#snippet leftSlot()}
					<Icon name="Search" class="size-4 fill-gray-500" />
				{/snippet}
			</Input>
		</div>
	{/snippet}
</OptionWrapper>
