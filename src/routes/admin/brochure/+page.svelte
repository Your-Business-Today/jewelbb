<script lang="ts">
	import BrochuresSetupNotice from '$lib/components/admin/brochure/BrochuresSetupNotice.svelte';
	import CreateBrochureForm from '$lib/components/admin/brochure/CreateBrochureForm.svelte';
	import BrochureListItem from '$lib/components/admin/brochure/BrochureListItem.svelte';

	let { data } = $props();
	let showCreate = $state(false);
</script>

<svelte:head>
	<title>Brochures | Admin</title>
</svelte:head>

<div class="head">
	<h1>Brochures</h1>
	<div class="head__actions">
		<a class="btn btn--outline" href="/brochure" target="_blank" rel="noopener">
			View live brochure ↗
		</a>
		{#if data.configured}
			<button class="btn btn--primary" onclick={() => (showCreate = !showCreate)}>
				+ New brochure
			</button>
		{/if}
	</div>
</div>

<p class="hint">
	Build print-quality brochures page by page. Keep them in <strong>draft</strong> while you work —
	the <strong>active</strong> brochure is the one visitors see at <code>/brochure</code> and
	download as a PDF.
</p>

{#if !data.configured || data.setupError}
	<BrochuresSetupNotice isConfigured={data.configured} setupError={data.setupError} />
{:else}
	{#if showCreate}
		<CreateBrochureForm />
	{/if}

	{#if data.brochures.length === 0 && !showCreate}
		<p>No brochures yet — create your first one above.</p>
	{:else}
		<ul class="list">
			{#each data.brochures as b (b.id)}
				<BrochureListItem brochure={b} />
			{/each}
		</ul>
	{/if}
{/if}

<style>
	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.head h1 {
		margin: 0;
	}

	.head__actions {
		display: flex;
		gap: 0.8rem;
		align-items: center;
	}

	.hint {
		color: var(--ink-600);
		margin-block: 0.8rem 1.4rem;
		max-width: 52rem;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.8rem;
		max-width: 60rem;
	}
</style>
