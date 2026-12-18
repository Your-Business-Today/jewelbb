<script lang="ts">
	import type { ProjectRow } from '$lib/server/db';

	type Props = { project: ProjectRow };
	let { project }: Props = $props();
</script>

<div class="editor__checks">
	<label class="editor__check">
		<input type="checkbox" name="accessible" checked={project.accessible} />
		Accessible living project
	</label>
	{#if 'visible' in project}
		<input type="hidden" name="has_visible" value="1" />
		<label class="editor__check">
			<input type="checkbox" name="visible" checked={project.visible !== false} />
			Show on the website
		</label>
	{/if}
</div>

<style>
	label {
		display: grid;
		gap: 0.3rem;
		font-size: 0.92rem;
		font-weight: 600;
	}

	input {
		font: inherit;
		font-weight: 400;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		width: 100%;
		background: #fff;
	}

	input:focus {
		outline: 2px solid var(--orange-500);
		outline-offset: 1px;
	}

	.editor__checks {
		display: grid;
		gap: 0.35rem;
		padding-bottom: 0.65rem;
	}

	.editor__check {
		grid-auto-flow: column;
		align-items: center;
		justify-content: start;
		gap: 0.5rem;
	}

	.editor__check input {
		width: auto;
	}
</style>
