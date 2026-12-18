<script lang="ts">
	import type { ContentField } from '$lib/content/pages';

	type Props = { field: ContentField; isChanged: boolean; onrestore: () => void };
	let { field: f, isChanged, onrestore }: Props = $props();
</script>

	<div class="field__head">
		<label for="f-{f.key}">{f.label}</label>
		{#if isChanged}
			<span class="field__edited">Edited</span>
			<button type="button" class="field__restore" onclick={onrestore}>
				Restore original
			</button>
		{/if}
	</div>

<style>
	.field__head {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.field__head label {
		font-size: 0.92rem;
		font-weight: 600;
	}

	.field__edited {
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--gold-600);
		background: var(--orange-100);
		border-radius: 999px;
		padding: 0.1rem 0.5rem;
	}

	.field__restore {
		font: inherit;
		font-size: 0.8rem;
		color: var(--ink-400);
		background: none;
		border: 0;
		padding: 0;
		text-decoration: underline;
		cursor: pointer;
	}

	.field__restore:hover {
		color: var(--ink-900);
	}
</style>
