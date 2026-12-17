<script lang="ts">
	import BrochureRenameForm from './BrochureRenameForm.svelte';
	import BrochureStatusActions from './BrochureStatusActions.svelte';

	type Props = { brochure: { id: string; title: string; status: string } };
	let { brochure }: Props = $props();
</script>

<div class="head">
	<BrochureRenameForm title={brochure.title} />

	<BrochureStatusActions {brochure} />
</div>

<style>
	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 1.2rem;
	}
</style>
