<script lang="ts">
	import Breadcrumb from '$lib/components/molecules/Breadcrumb.svelte';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import { links } from '$lib/links';
	import {
		buildBreadcrumbJsonLd,
		PERSON_JSON_LD,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';
	import LinkIcon from './LinkIcon.svelte';

	const description = 'Curated articles, videos, podcasts, and books shared by Wilson Hobbs.';
	const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Links' }];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			buildBreadcrumbJsonLd(breadcrumbs),
			{
				'@type': 'CollectionPage',
				'@id': `${SITE_URL}/links#webpage`,
				url: `${SITE_URL}/links`,
				name: `Links — ${SITE_NAME}`,
				description,
				inLanguage: 'en-US',
				isPartOf: { '@id': `${SITE_URL}/#website` },
				author: { '@id': `${SITE_URL}/#person` }
			}
		]
	};
</script>

<PageMeta
	title={`Links — ${SITE_NAME}`}
	ogTitle="Links"
	{description}
	path="/links"
	markdownPath="/links.md"
	{jsonLd}
/>

<Layout>
	<Breadcrumb items={breadcrumbs} />

	<h1 class="mb-8 text-3xl font-bold">Links</h1>

	<ul class="flex flex-col gap-6">
		{#each links as link (link.url)}
			<li>
				<a
					href={link.url}
					rel="external noopener noreferrer"
					target="_blank"
					class="group block py-1"
				>
					<p class="flex items-center gap-2 group-hover:underline">
						<LinkIcon type={link.type} />
						<span>{link.title}</span>
					</p>
					<time datetime={link.isoDate} class="text-sm text-gray-600">{link.date}</time>
				</a>
			</li>
		{/each}
	</ul>
</Layout>
