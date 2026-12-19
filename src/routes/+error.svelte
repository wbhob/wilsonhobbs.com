<script lang="ts">
	import { page } from '$app/state';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import { AUTHOR, SITE_NAME } from '$lib/site';

	let isNotFound = $derived(page.status === 404);
	let heading = $derived(isNotFound ? 'We could not find that page.' : 'Something went wrong.');
	let description = $derived(
		isNotFound
			? 'The page you requested could not be found on wilsonhobbs.com.'
			: 'An unexpected error occurred while loading this page on wilsonhobbs.com.'
	);
</script>

<PageMeta title={`${page.status} — ${SITE_NAME}`} {description} robots="noindex, nofollow" />

<Layout>
	<section class="prose">
		<p class="text-sm text-gray-600">Error {page.status}</p>
		<h1>{heading}</h1>
		{#if isNotFound}
			<p>
				The link may be outdated or the address may have been mistyped. You can continue from one of
				the pages below:
			</p>
		{:else}
			<p>
				An unexpected server error occurred. Please try refreshing the page, or reach out at
				<a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> if the problem continues.
			</p>
		{/if}
		<ul>
			<li><a href="/">Home</a></li>
			<li><a href="/blog">Blog</a></li>
			<li><a href="/links">Links</a></li>
		</ul>
	</section>
</Layout>
