<script lang="ts">
	import { Button, Input } from '$lib/components/ui';
	import design from '$lib/stores/design';
	import sidebar from '$lib/stores/sidebar';

	let width = 0;
	let height = 0;
	let canvasWidth = design.canvasWidth;
	let canvasHeight = design.canvasHeight;

	const handleSubmit = () => {
		design.setSize(width, height);
		sidebar.closeSubOption();
	};

	const setWidth = (e: Utils.CustomInputEvent) => {
		width = Number.parseFloat(e.currentTarget.value);
	};

	const setHeight = (e: Utils.CustomInputEvent) => {
		height = Number.parseFloat(e.currentTarget.value);
	};
</script>

<div class="flex w-full flex-col gap-8">
	<h2 class="text-xl font-semibold">Custom Size</h2>
	<div class="flex flex-col gap-4">
		<div class="flex flex-col items-center gap-1">
			<Input label="Width" required={false} oninput={setWidth} value={$canvasWidth}>
				{#snippet rightSlot()}
					<span class="text-gray-500">px</span>
				{/snippet}
			</Input>
			<Input label="Height" required={false} oninput={setHeight} value={$canvasHeight}>
				{#snippet rightSlot()}
					<span class="text-gray-500">px</span>
				{/snippet}
			</Input>
		</div>
		<Button onclick={handleSubmit}>Create</Button>
	</div>

	<!-- <div class="flex flex-col gap-8">
		<span class="text-sm font-semibold text-gray-500">Recent</span>
	</div> -->
</div>
