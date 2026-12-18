<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = { title: string };
	let { title }: Props = $props();
</script>

<form class="head__title" method="POST" action="?/rename" use:enhance>
	<input name="title" value={title} aria-label="Brochure title" />
	<button class="btn btn--outline btn--sm" type="submit">Rename</button>
</form>

<style>
	.head__title {
		display: flex;
		gap: 0.6rem;
		align-items: center;
		flex: 1;
		min-width: 260px;
		max-width: 34rem;
	}

	.head__title input {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 600;
		padding: 0.45rem 0.7rem;
		border: 1px solid transparent;
		border-radius: var(--radius);
		background: transparent;
		width: 100%;
	}

	.head__title input:hover,
	.head__title input:focus {
		border-color: var(--line);
		background: #fff;
		outline: none;
	}
</style>
