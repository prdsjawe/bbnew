<script lang="ts">
	import { Button } from '$lib/components/ui';
</script>

<div class="absolute left-0 top-0 z-50 w-screen p-2">
	<div
		class="from-primary-800 to-secondary-600 flex w-full items-center justify-between rounded-xl bg-gradient-to-r px-2 py-1"
	>
		<div class="flex items-center gap-2">
			<Button size="sm" role="accent" variant="soft" leftIcon="Home">Home</Button>
			<div>
				<Button size="sm" rightIcon="CaretDown" role="accent" variant="ghost">
					<h2 class="text-lg font-bold text-white">Custom Creator</h2>
				</Button>
			</div>
		</div>
		<div class="flex items-center gap-2">
			<Button size="sm" role="accent" variant="soft">Create</Button>
			<Button size="sm" role="accent" variant="soft">Save Changes</Button>
			<Button size="sm" role="secondary" variant="flat" leftIcon="Download">Download</Button>
		</div>
	</div>
</div>
