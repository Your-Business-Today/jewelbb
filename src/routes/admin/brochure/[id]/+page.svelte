<script lang="ts">
	import BrochureHead from '$lib/components/admin/brochure/BrochureHead.svelte';
	import PageAdders from '$lib/components/admin/brochure/PageAdders.svelte';
	import BrochurePageList from '$lib/components/admin/brochure/BrochurePageList.svelte';
	import DeleteBrochureForm from '$lib/components/admin/brochure/DeleteBrochureForm.svelte';

	let { data } = $props();

	const brochure = $derived(data.doc.brochure);
	const pages = $derived(data.doc.pages);
</script>

<svelte:head>
	<title>{brochure.title} | Admin</title>
</svelte:head>

<nav class="crumbs"><a href="/admin/brochure">← All brochures</a></nav>

<BrochureHead {brochure} />

<PageAdders projects={data.projects} />

<BrochurePageList {brochure} {pages} />

<DeleteBrochureForm title={brochure.title} />

<style>
	.crumbs {
		margin-bottom: 0.6rem;
	}

	.crumbs a {
		color: var(--ink-600);
		text-decoration: none;
		font-size: 0.92rem;
	}
</style>
