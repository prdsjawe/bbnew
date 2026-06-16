<script lang="ts">
	import Icon from "../icon/icon.svelte";
	import Input from "./input.svelte";

	let {
		id = "",
		error = "",
		size = "sm",
		required = true,
		oninput
	}: Partial<Input.Props> = $props();

	let visible = $state(false);
	let type: Utils.InputType = $state("password");

	const changeVisibility = () => {
		visible = !visible;
		type = visible ? "text" : "password";
	};
</script>

<Input
	{id}
	{size}
	label="Password"
	name="input-password"
	class="ipt-password"
	{type}
	{required}
	{error}
	{oninput}
>
	{#snippet rightSlot()}
		<button onclick={changeVisibility} class="cursor-pointer">
			{#if visible}
				<Icon name="Eye" />
			{:else}
				<Icon name="EyeSlash" />
			{/if}
		</button>
	{/snippet}
</Input>
