<script lang="ts">
	import type { BrochureRow } from '$lib/server/brochures';
	import BrochureRowActions from './BrochureRowActions.svelte';

	type Props = { brochure: BrochureRow & { page_count: number } };
	let { brochure: b }: Props = $props();

	function fmtDate(iso: string): string {
		return new Date(iso).toLocaleDateString('en-GB', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<li class="card row">
	<div class="row__text">
		<strong>
			{b.title}
			{#if b.status === 'active'}
				<span class="badge badge--active">Active</span>
			{:else}
				<span class="badge">Draft</span>
			{/if}
		</strong>
		<span>{b.page_count} pages · updated {fmtDate(b.updated_at)}</span>
	</div>
	<BrochureRowActions brochure={b} />
</li>

<style>
	.row {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.9rem 1.2rem;
		flex-wrap: wrap;
	}

	.row__text {
		display: grid;
		margin-right: auto;
		min-width: 0;
		gap: 0.15rem;
	}

	.row__text span {
		color: var(--ink-400);
		font-size: 0.88rem;
	}

	.badge {
		display: inline-block;
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		border-radius: 999px;
		padding: 0.14rem 0.6rem;
		background: var(--tint);
		border: 1px solid var(--line);
		color: var(--ink-600);
		margin-left: 0.5rem;
		vertical-align: 2px;
	}

	.badge--active {
		background: #eef7ee;
		border-color: #bfe0bf;
		color: #2c7a2c;
	}
</style>
