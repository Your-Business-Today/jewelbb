<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ProjectRow } from '$lib/server/db';
	import ProjectTextFields from './ProjectTextFields.svelte';
	import ProjectListingFields from './ProjectListingFields.svelte';

	type Props = { project: ProjectRow; others: Pick<ProjectRow, 'slug' | 'name'>[] };
	let { project, others }: Props = $props();
</script>

<form class="card editor" method="POST" action="?/save" use:enhance>
	<ProjectTextFields {project} />
	<ProjectListingFields {project} {others} />
	<div>
		<button class="btn btn--primary" type="submit">Save changes</button>
	</div>
</form>

<style>
	.editor {
		display: grid;
		gap: 1rem;
		padding: 1.8rem;
		max-width: 56rem;
	}
</style>
