<script lang="ts">
	import { enhance } from '$app/forms';
	import RemovePhotoForm from './RemovePhotoForm.svelte';

	type Props = { src: string; index: number; photoCount: number };
	let { src, index, photoCount }: Props = $props();
</script>

<li class="gal__item">
	<img {src} alt="Photo {index + 1}" loading="lazy" />
	<div class="gal__tools">
		<form method="POST" action="?/movePhoto" use:enhance>
			<input type="hidden" name="index" value={index} />
			<input type="hidden" name="delta" value="-1" />
			<button title="Move earlier" disabled={index === 0} aria-label="Move photo {index + 1} earlier">←</button>
		</form>
		<form method="POST" action="?/movePhoto" use:enhance>
			<input type="hidden" name="index" value={index} />
			<input type="hidden" name="delta" value="1" />
			<button
				title="Move later"
				disabled={index === photoCount - 1}
				aria-label="Move photo {index + 1} later">→</button
			>
		</form>
		<RemovePhotoForm {index} />
	</div>
	{#if index === 0}<span class="gal__cover">Cover</span>{/if}
</li>

<style>
	.gal__item {
		position: relative;
		border-radius: var(--radius);
		overflow: hidden;
		border: 1px solid var(--line);
	}

	.gal__item img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		display: block;
	}

	.gal__tools {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.35rem;
		background: linear-gradient(transparent, rgba(13, 20, 30, 0.65));
	}

	.gal__tools button {
		font: inherit;
		font-size: 0.85rem;
		line-height: 1;
		width: 28px;
		height: 28px;
		border-radius: 999px;
		border: 0;
		background: rgba(255, 255, 255, 0.9);
		cursor: pointer;
	}

	.gal__tools button:disabled {
		opacity: 0.4;
		cursor: default;
	}

	.gal__cover {
		position: absolute;
		top: 0.4rem;
		left: 0.4rem;
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		background: var(--gold-600, #b8860b);
		color: #fff;
		border-radius: 999px;
		padding: 0.15rem 0.55rem;
	}
</style>
