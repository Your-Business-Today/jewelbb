<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ContentPage } from '$lib/content/pages';
	import ContentFieldInput from './ContentFieldInput.svelte';

	type Props = { page: ContentPage; saved: Record<string, string> };
	let { page, saved }: Props = $props();

	const seoFields = $derived(page.fields.filter((f) => f.key.startsWith('seo_')));
	const bodyFields = $derived(page.fields.filter((f) => !f.key.startsWith('seo_')));

	function initial(): Record<string, string> {
		const next: Record<string, string> = {};
		for (const f of page.fields) next[f.key] = saved[f.key] ?? f.default;
		return next;
	}

	let values = $state(initial());

	// Re-sync the form whenever the saved content changes (save, reset, navigation).
	const snapshot = () => [page.key, saved] as const;
	let synced = $state.raw(snapshot());
	$effect.pre(() => {
		const now = snapshot();
		if (synced[0] !== now[0] || synced[1] !== now[1]) {
			synced = now;
			values = initial();
		}
	});
</script>

<form
	class="card editor"
	method="POST"
	action="?/save"
	use:enhance={() =>
		async ({ update }) => {
			await update({ reset: false });
		}}
>
	{#each bodyFields as f (f.key)}
		<ContentFieldInput field={f} bind:value={values[f.key]} />
	{/each}

	{#if seoFields.length}
		<fieldset class="seo">
			<legend>Search engines (SEO)</legend>
			{#each seoFields as f (f.key)}
				<ContentFieldInput field={f} bind:value={values[f.key]} />
			{/each}
		</fieldset>
	{/if}

	<div class="editor__actions">
		<button class="btn btn--primary" type="submit">Save changes</button>
	</div>
</form>

<style>
	.editor {
		display: grid;
		gap: 1.2rem;
		padding: 1.8rem;
		max-width: 56rem;
	}

	.seo {
		display: grid;
		gap: 1.2rem;
		margin: 0.6rem 0 0;
		padding: 1.2rem 0 0;
		border: 0;
		border-top: 1px solid var(--line);
	}

	.seo legend {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 1.02rem;
		padding: 0 0.6rem 0 0;
	}

	.editor__actions {
		position: sticky;
		bottom: 0;
		padding: 0.8rem 0 0.2rem;
		background: linear-gradient(transparent, #fff 35%);
	}
</style>
