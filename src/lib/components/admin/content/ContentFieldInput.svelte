<script lang="ts">
	import type { ContentField } from '$lib/content/pages';
	import ContentFieldHead from './ContentFieldHead.svelte';

	type Props = { field: ContentField; value: string };
	let { field: f, value = $bindable() }: Props = $props();

	function changed(f: ContentField): boolean {
		return (value ?? '').trim() !== f.default.trim();
	}

	function rows(f: ContentField): number {
		const text = value ?? f.default;
		const estimate = text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 85)), 0);
		return Math.min(14, Math.max(3, estimate + 1));
	}
</script>

<div class="field">
	<ContentFieldHead field={f} isChanged={changed(f)} onrestore={() => (value = f.default)} />
	{#if f.help}<p class="field__help">{f.help}</p>{/if}
	{#if f.type === 'textarea'}
		<textarea id="f-{f.key}" name={f.key} rows={rows(f)} bind:value></textarea>
	{:else}
		<input id="f-{f.key}" name={f.key} bind:value />
	{/if}
</div>

<style>
	.field {
		display: grid;
		gap: 0.3rem;
	}

	.field__help {
		margin: 0;
		font-size: 0.85rem;
		color: var(--ink-400);
	}

	input,
	textarea {
		font: inherit;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		width: 100%;
		background: #fff;
		line-height: 1.55;
	}

	textarea {
		resize: vertical;
	}

	input:focus,
	textarea:focus {
		outline: 2px solid var(--orange-500);
		outline-offset: 1px;
	}
</style>
