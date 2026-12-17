<script lang="ts">
	import type { ProjectRow } from '$lib/server/db';

	type Props = { project: ProjectRow };
	let { project }: Props = $props();
</script>

<div class="editor__grid">
	<label>
		Name
		<input name="name" required value={project.name} />
	</label>
	<label>
		Slug <span>(the page address: /slug)</span>
		<input name="slug" value={project.slug} />
	</label>
</div>
<label>
	Subtitle
	<input name="subtitle" value={project.subtitle} />
</label>
<label>
	Description
	<textarea name="description" rows="7">{project.description}</textarea>
</label>
<div class="editor__grid">
	<label>
		Meta title <span>(browser tab & Google)</span>
		<input name="meta_title" value={project.meta_title} />
	</label>
	<label>
		Meta description <span>(Google snippet)</span>
		<input name="meta_description" value={project.meta_description} />
	</label>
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
	textarea {
		font: inherit;
		font-weight: 400;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		width: 100%;
		background: #fff;
	}

	input:focus,
	textarea:focus {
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
	}
</style>
