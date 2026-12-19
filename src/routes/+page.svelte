<script lang="ts">
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Home from '$lib/components/pages/Home.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import {
		PERSON_JSON_LD,
		SITE_DESCRIPTION,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			{
				'@type': 'ProfilePage',
				'@id': `${SITE_URL}/#webpage`,
				url: `${SITE_URL}/`,
				name: `Home — ${SITE_NAME}`,
				description: SITE_DESCRIPTION,
				inLanguage: 'en-US',
				isPartOf: { '@id': `${SITE_URL}/#website` },
				mainEntity: { '@id': `${SITE_URL}/#person` }
			}
		]
	};
</script>

<PageMeta
	title={`Home — ${SITE_NAME}`}
	ogTitle={SITE_NAME}
	description={SITE_DESCRIPTION}
	path="/"
	markdownPath="/index.md"
	{jsonLd}
/>

<Layout>
	<Home />
</Layout>
