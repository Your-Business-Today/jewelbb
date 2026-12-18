<script lang="ts">
	import type { ProjectRow } from '$lib/server/db';
	import ProjectVisibilityChecks from './ProjectVisibilityChecks.svelte';

	type Props = { project: ProjectRow; others: Pick<ProjectRow, 'slug' | 'name'>[] };
	let { project, others }: Props = $props();
</script>

<div class="editor__grid editor__grid--tight">
	<label>
		Cross-link project <span>(“view our other project…”)</span>
		<select name="cross_link">
			<option value="">— none —</option>
			{#each others as o (o.slug)}
				<option value={o.slug} selected={o.slug === project.cross_link}>{o.name}</option>
			{/each}
		</select>
	</label>
	<label class="editor__order">
		Sort order <span>(lower = shown first)</span>
		<input name="sort_order" type="number" value={project.sort_order} />
	</label>
	<ProjectVisibilityChecks {project} />
</div>

<style>
	label {
		display: grid;
		gap: 0.3rem;
		font-size: 0.92rem;
		font-weight: 600;
	}

	label span {
		font-weight: 400;
		color: var(--ink-400);
	}

	input,
	select {
		font: inherit;
		font-weight: 400;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		width: 100%;
		background: #fff;
	}

	input:focus,
	select:focus {
		outline: 2px solid var(--orange-500);
		outline-offset: 1px;
	}

	.editor__grid {
		display: grid;
		gap: 1rem;
	}

	@media (min-width: 700px) {
		.editor__grid {
			grid-template-columns: 1fr 1fr;
		}

		.editor__grid--tight {
			grid-template-columns: 1fr auto auto;
			align-items: end;
		}
	}

	.editor__order input {
		max-width: 120px;
	}
</style>
