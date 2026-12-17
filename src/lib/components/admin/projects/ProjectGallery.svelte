<script lang="ts">
	import GalleryPhoto from './GalleryPhoto.svelte';
	import PhotoUpload from './PhotoUpload.svelte';

	type Props = { gallery: string[] };
	let { gallery }: Props = $props();
</script>

<section class="card gallery-card">
	<h2>Gallery <span class="muted">({gallery?.length ?? 0} photos — the first is the cover)</span></h2>

	{#if gallery?.length}
		<ul class="gal">
			{#each gallery as src, i (src + i)}
				<GalleryPhoto {src} index={i} photoCount={gallery.length} />
			{/each}
		</ul>
	{:else}
		<p class="muted">No photos yet — upload some below.</p>
	{/if}

	<PhotoUpload />
</section>

<style>
	.gallery-card {
		margin-top: 1.6rem;
		padding: 1.8rem;
		max-width: 56rem;
	}

	.gallery-card h2 {
		font-size: 1.15rem;
		margin-bottom: 1rem;
	}

	.muted {
		color: var(--ink-400);
		font-weight: 400;
		font-size: 0.9rem;
	}

	.gal {
		list-style: none;
		margin: 0 0 1.2rem;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 0.8rem;
	}
</style>
