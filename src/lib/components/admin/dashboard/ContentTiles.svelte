<script lang="ts">
	import type { DashboardSection } from '$lib/admin/dashboardSections';
	import ContentTile from './ContentTile.svelte';

	type Props = { sections: DashboardSection[] };
	let { sections }: Props = $props();
</script>

<div class="tiles">
	{#each sections as section (section.href)}
		<ContentTile {section} />
	{/each}
</div>

<style>
	.tiles {
		display: grid;
		gap: 1rem;
		max-width: 56rem;
	}

	@media (min-width: 700px) {
		.tiles {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
