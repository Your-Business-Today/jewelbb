<script lang="ts">
	import ContentPageNotices from '$lib/components/admin/content/ContentPageNotices.svelte';
	import ContentEditorForm from '$lib/components/admin/content/ContentEditorForm.svelte';
	import ResetPageForm from '$lib/components/admin/content/ResetPageForm.svelte';

	let { data, form } = $props();

	const page = $derived(data.page);
</script>

<svelte:head>
	<title>{page.label} text | Admin</title>
</svelte:head>
<nav class="crumbs"><a href="/admin/content">← All pages</a></nav>
<div class="head">
	<h1>{page.label}</h1>
	{#if page.path}
		<a class="btn btn--outline head__view" href={page.path} target="_blank" rel="noopener">View page ↗</a>
	{/if}
</div>
<p class="blurb">{page.blurb}</p>

<ContentPageNotices isConfigured={data.configured} isMissing={data.missing} {form} path={page.path} />

<ContentEditorForm {page} saved={data.saved} />

{#if Object.keys(data.saved).length > 0}
	<ResetPageForm label={page.label} />
{/if}

<style>
	.crumbs {
		margin-bottom: 0.6rem;
	}

	.crumbs a {
		color: var(--ink-600);
		text-decoration: none;
		font-size: 0.92rem;
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		max-width: 56rem;
	}

	.head h1 {
		margin: 0;
	}

	.head__view {
		padding: 0.45rem 1.1rem;
		font-size: 0.88rem;
	}

	.blurb {
		color: var(--ink-400);
		margin: 0.3rem 0 1.4rem;
	}
</style>
