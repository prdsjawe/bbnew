<script>
	import { OptionWrapper } from '$lib/components/tools';
	import { Button } from '$lib/components/ui';
	import design from '$lib/stores/design';
</script>

<OptionWrapper>
	{#snippet main()}<div class="relative flex w-full flex-grow overflow-x-hidden overflow-y-auto">
			<div class="absolute w-full px-0.5">
				<Button
					size="sm"
					role="secondary"
					variant="outline"
					class="w-full"
					onclick={() => {
						design.addTextLayer('Add Text Here');
					}}
				>
					Add Text Box
				</Button>
			</div>
		</div>
	{/snippet}
</OptionWrapper>
