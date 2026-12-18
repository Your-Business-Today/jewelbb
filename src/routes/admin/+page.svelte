<script lang="ts">
	import { dashboardSections } from '$lib/admin/dashboardSections';
	import DatabaseWarning from '$lib/components/admin/dashboard/DatabaseWarning.svelte';
	import EnquiriesCard from '$lib/components/admin/dashboard/EnquiriesCard.svelte';
	import RecentEnquiries from '$lib/components/admin/dashboard/RecentEnquiries.svelte';
	import ContentTiles from '$lib/components/admin/dashboard/ContentTiles.svelte';

	let { data } = $props();

	const today = new Date().toLocaleDateString('en-GB', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		timeZone: 'Europe/London'
	});

	const sections = $derived(dashboardSections(data));
</script>

<svelte:head>
	<title>Admin | Jewel Bespoke Build</title>
</svelte:head>

<header class="dash-head">
	<div>
		<h1>Dashboard</h1>
		<p class="dash-head__date">{today}</p>
	</div>
	<a class="btn btn--outline dash-head__site" href="/" target="_blank" rel="noopener">View live site ↗</a>
</header>

<DatabaseWarning isConfigured={data.configured} staffCount={data.staffCount} dbError={data.dbError} />

<EnquiriesCard enquiryCount={data.enquiryCount} newEnquiryCount={data.newEnquiryCount} />

<RecentEnquiries enquiries={data.recentEnquiries} />

<h2 class="section-label">Site content</h2>

<ContentTiles {sections} />

<style>
	.dash-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 1.6rem;
	}

	.dash-head h1 {
		margin-bottom: 0.1rem;
	}

	.dash-head__date {
		color: var(--ink-400);
		margin: 0;
	}

	.dash-head__site {
		padding: 0.5rem 1.2rem;
		font-size: 0.88rem;
	}

	.section-label {
		font-size: 0.82rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.14em;
		color: var(--ink-400);
		margin: 2.2rem 0 1rem;
	}
</style>
