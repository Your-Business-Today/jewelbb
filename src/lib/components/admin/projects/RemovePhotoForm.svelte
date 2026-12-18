<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = { index: number };
	let { index }: Props = $props();
</script>

<form
	method="POST"
	action="?/removePhoto"
	use:enhance
	onsubmit={(e) => {
		if (!confirm('Remove this photo from the gallery?')) e.preventDefault();
	}}
>
	<input type="hidden" name="index" value={index} />
	<button class="gal__remove" title="Remove" aria-label="Remove photo {index + 1}">×</button>
</form>

<style>
	.gal__remove {
		color: #a33a2a;
		font-weight: 700;
	}
</style>
