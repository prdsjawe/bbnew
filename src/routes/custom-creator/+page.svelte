<script>
	import Header from './components/header.svelte';
	import Sidebar from '$lib/components/tools/sidebar/sidebar.svelte';
	import { CustomCreatorSidebarItems } from './constants/sidebar';
	import { Workspace } from '$lib/components/tools/design';
</script>

<main class="tool-container">
	<Header />
	<Sidebar items={CustomCreatorSidebarItems} />
	<Workspace></Workspace>
</main>
