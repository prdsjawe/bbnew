<script lang="ts">
	import { Icon } from '../../ui';

	let { icon, label, active = false, onclick = () => {} }: Partial<Sidebar.Props> = $props();
</script>

<button class="flex flex-col items-center justify-center gap-0.5" {onclick}>
	<div
		class="btn btn-accent rounded-lg p-1 transition-all {active
			? 'btn-soft from-primary-600/40 to-secondary-600/40 bg-gradient-to-br'
			: 'btn-ghost'}"
	>
		<Icon name={icon} class="size-7 {active ? 'fill-white' : 'fill-gray-200'}" />
	</div>
	<span class="text-[10px] {active ? 'text-white' : 'text-gray-200'}">{label}</span>
</button>
