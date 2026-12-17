<script lang="ts">
	import { enhance } from '$app/forms';
</script>

<form class="upload" method="POST" action="?/addPhotos" enctype="multipart/form-data" use:enhance>
	<label class="upload__file">
		Add photos <span>(up to 4 MB per upload — repeat for more)</span>
		<input type="file" name="photos" accept="image/*" multiple />
	</label>
	<button class="btn btn--outline" type="submit">Upload</button>
</form>

<style>
	label {
		display: grid;
		gap: 0.3rem;
		font-size: 0.92rem;
		font-weight: 600;
	}

	label span {
		font-weight: 400;
		color: var(--ink-400);
	}

	input {
		font: inherit;
		font-weight: 400;
		padding: 0.65rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		width: 100%;
		background: #fff;
	}

	input:focus {
		outline: 2px solid var(--orange-500);
		outline-offset: 1px;
	}

	.upload {
		display: flex;
		align-items: end;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.upload__file {
		flex: 1;
		min-width: 240px;
	}
</style>
