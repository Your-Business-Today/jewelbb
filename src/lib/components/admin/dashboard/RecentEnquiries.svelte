<script lang="ts">
	import type { EnquiryRow } from '$lib/server/db';

	type Props = { enquiries: EnquiryRow[] };
	let { enquiries }: Props = $props();

	function when(iso: string): string {
		const d = new Date(iso);
		const days = Math.floor((Date.now() - d.getTime()) / 86_400_000);
		if (days === 0) return 'Today';
		if (days === 1) return 'Yesterday';
		return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: 'Europe/London' });
	}
</script>

{#if enquiries.length > 0}
	<ul class="recent">
		{#each enquiries as r (r.id)}
			<li>
				<a class="recent__row" href="/admin/enquiries">
					<span class="recent__dot" class:recent__dot--new={r.status === 'new'} aria-hidden="true"
					></span>
					<span class="recent__name">{r.first_name} {r.last_name}</span>
					<span class="recent__preview">{r.message}</span>
					<span class="recent__date">{when(r.created_at)}</span>
				</a>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.recent {
		list-style: none;
		margin: 0.7rem 0 0;
		padding: 0;
		max-width: 56rem;
		display: grid;
	}

	.recent__row {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.55rem 0.9rem;
		border-radius: var(--radius);
		text-decoration: none;
		font-size: 0.93rem;
	}

	.recent__row:hover {
		background: rgba(35, 31, 32, 0.04);
	}

	.recent__dot {
		flex-shrink: 0;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--line);
	}

	.recent__dot--new {
		background: var(--orange-500);
		box-shadow: 0 0 0 3px var(--orange-100);
	}

	.recent__name {
		font-weight: 600;
		color: var(--ink-900);
		white-space: nowrap;
	}

	.recent__preview {
		color: var(--ink-400);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		margin-right: auto;
	}

	.recent__date {
		flex-shrink: 0;
		color: var(--ink-400);
		font-size: 0.85rem;
	}
</style>
