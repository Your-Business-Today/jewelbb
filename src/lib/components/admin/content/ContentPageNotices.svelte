<script lang="ts">
	type Props = {
		isConfigured: boolean;
		isMissing: boolean;
		form: { saved?: boolean; reset?: boolean; error?: string } | null;
		path?: string | null;
	};
	let { isConfigured, isMissing, form, path }: Props = $props();
</script>

{#if !isConfigured}
	<p class="err">Supabase is not connected yet — changes can’t be saved.</p>
{:else if isMissing}
	<p class="err">
		Page text needs a one-off database update: run
		<code>supabase/2026-09-25-page-content.sql</code> in the Supabase SQL editor.
	</p>
{/if}
{#if form?.saved}
	<p class="ok" role="status">
		Saved — the website is updated.
		{#if path}<a href={path} target="_blank" rel="noopener">View the page ↗</a>{/if}
	</p>
{:else if form?.reset}
	<p class="ok" role="status">Reset — this page is back to its original text.</p>
{/if}
{#if form?.error}
	<p class="err" role="alert">{form.error}</p>
{/if}

<style>
	.ok {
		background: #eef7ee;
		border: 1px solid #cfe6cf;
		border-radius: var(--radius);
		padding: 0.7rem 1rem;
		max-width: 56rem;
	}

	.err {
		background: #fdf1ee;
		border: 1px solid #f0cfc7;
		color: #a33a2a;
		border-radius: var(--radius);
		padding: 0.7rem 1rem;
		max-width: 56rem;
	}
</style>
