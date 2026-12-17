<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = { brochure: { id: string; title: string; status: string } };
	let { brochure: b }: Props = $props();
</script>

<div class="row__actions">
	<a class="btn btn--outline btn--sm" href="/admin/brochure/{b.id}">Edit</a>
	<a
		class="btn btn--outline btn--sm"
		href="/admin/brochure/{b.id}/pdf"
		data-sveltekit-preload-data="off"
	>
		PDF
	</a>
	{#if b.status === 'active'}
		<form method="POST" action="?/deactivate" use:enhance>
			<input type="hidden" name="id" value={b.id} />
			<button class="linkish" type="submit">Unpublish</button>
		</form>
	{:else}
		<form method="POST" action="?/activate" use:enhance>
			<input type="hidden" name="id" value={b.id} />
			<button class="linkish linkish--go" type="submit">Make active</button>
		</form>
	{/if}
	<form method="POST" action="?/duplicate" use:enhance>
		<input type="hidden" name="id" value={b.id} />
		<button class="linkish" type="submit">Duplicate</button>
	</form>
	<form
		method="POST"
		action="?/delete"
		use:enhance
		onsubmit={(e) => {
			if (!confirm(`Delete “${b.title}”? This cannot be undone.`)) e.preventDefault();
		}}
	>
		<input type="hidden" name="id" value={b.id} />
		<button class="linkish linkish--danger" type="submit">Delete</button>
	</form>
</div>

<style>
	.row__actions {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		flex-wrap: wrap;
	}

	.btn--sm {
		padding: 0.4rem 1rem;
		font-size: 0.86rem;
	}

	.linkish {
		font: inherit;
		font-size: 0.86rem;
		background: none;
		border: 0;
		padding: 0.2rem 0.1rem;
		cursor: pointer;
		color: var(--ink-600);
		text-decoration: underline;
		text-underline-offset: 3px;
		text-decoration-thickness: 1px;
	}

	.linkish:hover {
		color: var(--ink-900);
	}

	.linkish--go {
		color: #2c7a2c;
	}

	.linkish--danger {
		color: #a33a2a;
	}
</style>
