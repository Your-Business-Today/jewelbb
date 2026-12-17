<script lang="ts">
	import type { BrochurePageRow } from '$lib/server/brochures';
	import BrochurePageItem from './BrochurePageItem.svelte';

	type Props = { brochure: { id: string }; pages: BrochurePageRow[] };
	let { brochure, pages }: Props = $props();
</script>

{#if pages.length === 0}
	<p class="empty">No pages yet — add your first page above.</p>
{:else}
	<ol class="pages">
		{#each pages as page, i (page.id)}
			<BrochurePageItem {brochure} {page} {i} pageCount={pages.length} />
		{/each}
	</ol>
{/if}

<style>
	.empty {
		color: var(--ink-600);
	}

	.pages {
		list-style: none;
		margin: 0 0 1.6rem;
		padding: 0;
		display: grid;
		gap: 0.7rem;
	}
</style>
