<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = { label: string };
	let { label }: Props = $props();
</script>

<form
	method="POST"
	action="?/reset"
	use:enhance
	onsubmit={(e) => {
		if (!confirm(`Put every field on “${label}” back to its original text?`)) e.preventDefault();
	}}
>
	<button class="danger" type="submit">Reset whole page to original text</button>
</form>

<style>
	.danger {
		margin-top: 1.4rem;
		font: inherit;
		font-size: 0.88rem;
		color: #a33a2a;
		background: none;
		border: 1px solid #e5b8ae;
		border-radius: 999px;
		padding: 0.45rem 1.1rem;
		cursor: pointer;
	}

	.danger:hover {
		background: #fdf1ee;
	}
</style>
