<script lang="ts">
	import Breadcrumb from '$lib/components/molecules/Breadcrumb.svelte';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import {
		AUTHOR,
		buildBreadcrumbJsonLd,
		PERSON_JSON_LD,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';

	const description =
		'Privacy policy for the Strangers app: no personal data is collected, stored, transmitted, or shared.';
	const breadcrumbs = [
		{ name: 'Home', href: '/' },
		{ name: 'Privacy', href: '/privacy' },
		{ name: 'Strangers' }
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			buildBreadcrumbJsonLd(breadcrumbs),
			{
				'@type': 'WebPage',
				'@id': `${SITE_URL}/strangers/privacy#webpage`,
				url: `${SITE_URL}/strangers/privacy`,
				name: `Privacy Policy for Strangers — ${SITE_NAME}`,
				description,
				inLanguage: 'en-US',
				dateModified: '2026-06-20',
				isPartOf: { '@id': `${SITE_URL}/#website` }
			}
		]
	};
</script>

<PageMeta
	title={`Privacy Policy for Strangers — ${SITE_NAME}`}
	ogTitle="Privacy Policy for Strangers"
	{description}
	path="/strangers/privacy"
	markdownPath="/strangers/privacy.md"
	{jsonLd}
/>

<Layout>
	<Breadcrumb items={breadcrumbs} />

	<article class="prose">
		<h1>Privacy Policy for Strangers</h1>

		<p class="text-sm text-gray-600">
			Last updated: <time datetime="2026-06-20">June 20, 2026</time>
		</p>

		<p>
			Strangers does not collect, store, transmit, or share any personal data. The app shows
			conversation questions on your device. That's it.
		</p>

		<ul>
			<li>No account is required or offered.</li>
			<li>No analytics, tracking, or advertising frameworks are used.</li>
			<li>No data leaves your device. There is no server.</li>
			<li>We do not have access to anything you do in the app.</li>
		</ul>

		<p>
			If a future version of the app adds any feature that collects data, this policy will be
			updated before that feature ships, and the change will be described here.
		</p>

		<p>Contact: <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a></p>
	</article>
</Layout>
