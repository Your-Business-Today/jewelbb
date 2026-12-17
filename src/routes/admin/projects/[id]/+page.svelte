<script lang="ts">
	import ProjectEditor from '$lib/components/admin/projects/ProjectEditor.svelte';
	import ProjectGallery from '$lib/components/admin/projects/ProjectGallery.svelte';
	import DeleteProjectForm from '$lib/components/admin/projects/DeleteProjectForm.svelte';

	let { data, form } = $props();

	const project = $derived(data.project);
</script>

<svelte:head>
	<title>Edit {project.name} | Admin</title>
</svelte:head>

<nav class="crumbs"><a href="/admin/projects">← All projects</a></nav>
<h1>Edit project</h1>

{#if project.visible === false}
	<p class="note" role="status">
		This project is <strong>hidden</strong> — it’s not on the website and its page is offline.
		Tick “Show on the website” below to bring it back.
	</p>
{/if}
{#if form?.saved}
	<p class="ok" role="status">
		Saved.
		{#if project.visible !== false}
			<a href="/{project.slug}" target="_blank" rel="noopener">View the project page ↗</a>
		{/if}
	</p>
{/if}
{#if form?.error}
	<p class="err" role="alert">{form.error}</p>
{/if}

<ProjectEditor {project} others={data.others} />

<ProjectGallery gallery={project.gallery} />

<DeleteProjectForm />

<style>
	.crumbs {
		margin-bottom: 0.6rem;
	}

	.crumbs a {
		color: var(--ink-600);
		text-decoration: none;
		font-size: 0.92rem;
	}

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

	.note {
		background: #fdf6ec;
		border: 1px solid #f0dfc0;
		border-radius: var(--radius);
		padding: 0.7rem 1rem;
		max-width: 56rem;
	}
</style>
