<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = { brochure: { id: string; status: string } };
	let { brochure }: Props = $props();
</script>

<div class="head__actions">
	{#if brochure.status === 'active'}
		<span class="badge badge--active">Active</span>
		<form method="POST" action="?/deactivate" use:enhance>
			<button class="btn btn--outline btn--sm" type="submit">Unpublish</button>
		</form>
	{:else}
		<span class="badge">Draft</span>
		<form method="POST" action="?/activate" use:enhance>
			<button class="btn btn--outline btn--sm" type="submit">Make active</button>
		</form>
	{/if}
	<a
		class="btn btn--outline btn--sm"
		href="/brochure/print/{brochure.id}"
		target="_blank"
		rel="noopener"
	>
		Preview ↗
	</a>
	<a
		class="btn btn--primary btn--sm"
		href="/admin/brochure/{brochure.id}/pdf"
		data-sveltekit-preload-data="off"
	>
		Download PDF
	</a>
</div>

<style>
	.head__actions {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		flex-wrap: wrap;
	}

	.btn--sm {
		padding: 0.4rem 1rem;
		font-size: 0.86rem;
	}

	.badge {
		display: inline-block;
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		border-radius: 999px;
		padding: 0.2rem 0.65rem;
		background: var(--tint);
		border: 1px solid var(--line);
		color: var(--ink-600);
	}

	.badge--active {
		background: #eef7ee;
		border-color: #bfe0bf;
		color: #2c7a2c;
	}
</style>
