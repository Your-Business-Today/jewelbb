<script lang="ts">
	import { enhance } from '$app/forms';
	import { templates } from '$lib/brochure/templates';

	type Props = { projects: { slug: string; name: string }[] };
	let { projects }: Props = $props();
</script>

<div class="adders">
	<form class="adders__form" method="POST" action="?/addPage">
		<label for="add-template">Add a page</label>
		<select id="add-template" name="template">
			{#each templates as t (t.id)}
				<option value={t.id}>{t.name} — {t.description}</option>
			{/each}
		</select>
		<button class="btn btn--outline btn--sm" type="submit">Add page</button>
	</form>

	<form class="adders__form" method="POST" action="?/addProject" use:enhance>
		<label for="add-project">Add a project spread (3 pages)</label>
		<select id="add-project" name="project">
			<option value="">Empty — fill in from scratch</option>
			{#each projects as p (p.slug)}
				<option value={p.slug}>Prefill from “{p.name}”</option>
			{/each}
		</select>
		<button class="btn btn--outline btn--sm" type="submit">Add spread</button>
	</form>
</div>

<style>
	.adders {
		display: flex;
		gap: 1.5rem;
		flex-wrap: wrap;
		margin-bottom: 1.4rem;
	}

	.adders__form {
		display: grid;
		gap: 0.35rem;
		grid-template-columns: auto auto;
		align-items: end;
	}

	.adders__form label {
		grid-column: 1 / -1;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--ink-600);
	}

	.adders__form select {
		font: inherit;
		font-size: 0.88rem;
		padding: 0.42rem 0.6rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: #fff;
		max-width: 22rem;
		margin-right: 0.6rem;
	}

	.btn--sm {
		padding: 0.4rem 1rem;
		font-size: 0.86rem;
	}
</style>
