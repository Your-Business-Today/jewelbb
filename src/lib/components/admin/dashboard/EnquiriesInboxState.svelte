<script lang="ts">
	type Props = { enquiryCount: number | null; newEnquiryCount: number };
	let { enquiryCount, newEnquiryCount }: Props = $props();
</script>

<p>
	{#if enquiryCount === null}
		Quote requests from the website land here — run the updated <code>schema.sql</code> to
		switch this on.
	{:else if newEnquiryCount > 0}
		You have {newEnquiryCount} unread quote request{newEnquiryCount === 1 ? '' : 's'}
		waiting for a reply.
	{:else if enquiryCount === 0}
		No enquiries yet — new quote requests from the contact form will appear here instantly.
	{:else}
		All caught up — {enquiryCount} enquir{enquiryCount === 1 ? 'y' : 'ies'} in the
		inbox, nothing unread.
	{/if}
</p>

<style>
	p {
		margin: 0;
		color: var(--ink-600);
	}
</style>
