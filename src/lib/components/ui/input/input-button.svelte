<script lang="ts">
	import Button from "../button/button.svelte";
	import Icon from "../icon/icon.svelte";
	import Input from "./input.svelte";

	let {
		id = "",
		error = "",
		size = "sm",
		type = "text",
		required = true,
		buttonText = "Text",
		buttonLeftIcon = "",
		helper = "",
		disabled = false,
		value = "",
		placeholder = "",
		oninput
	}: Partial<Input.ButtonProps> = $props();

	let buttonSize: Button.Size = $derived.by(() => {
		if (size === "md") return "lg";

		return "md";
	});
</script>

<Input
	{id}
	{size}
	label="Text"
	name="input-text"
	class="rounded-r-none"
	{type}
	{required}
	{error}
	{helper}
	{disabled}
	{value}
	{placeholder}
	{oninput}
>
	{#snippet outerRightSlot()}
		<Button
			size={buttonSize}
			role="secondary"
			class="rounded-l-none border-l-0"
			leftIcon={buttonLeftIcon}
		>
			{buttonText}
		</Button>
	{/snippet}
</Input>
