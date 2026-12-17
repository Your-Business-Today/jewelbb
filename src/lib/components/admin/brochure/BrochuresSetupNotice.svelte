<script lang="ts">
	type Props = { isConfigured: boolean; setupError?: string };
	let { isConfigured, setupError }: Props = $props();
</script>

{#if !isConfigured}
	<p class="card notice">Supabase is not connected yet — see the dashboard for setup steps.</p>
{:else if setupError}
	<div class="card notice">
		<p><strong>The brochure tables don't exist yet.</strong></p>
		<p>
			Run <code>supabase/2026-08-19-brochures.sql</code> in the Supabase SQL Editor once, then
			reload this page.
		</p>
		<p class="notice__err">{setupError}</p>
	</div>
{/if}

<style>
	.notice {
		padding: 1.1rem 1.3rem;
		max-width: 52rem;
	}

	.notice__err {
		color: #a33a2a;
		font-size: 0.85rem;
		margin: 0;
	}
</style>
