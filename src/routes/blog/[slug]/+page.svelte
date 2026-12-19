<script lang="ts">
	import Breadcrumb from '$lib/components/molecules/Breadcrumb.svelte';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import {
		buildBreadcrumbJsonLd,
		OG_IMAGE,
		PERSON_JSON_LD,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';

	let { data } = $props();

	let breadcrumbs = $derived([
		{ name: 'Home', href: '/' },
		{ name: 'Blog', href: '/blog' },
		{ name: data.metadata.title }
	]);

	let postUrl = $derived(`${SITE_URL}/blog/${data.slug}`);

	let jsonLd = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			buildBreadcrumbJsonLd(breadcrumbs),
			{
				'@type': 'BlogPosting',
				'@id': `${postUrl}#article`,
				headline: data.metadata.title,
				description: data.metadata.description,
				datePublished: data.metadata.isoDate,
				dateModified: data.metadata.isoDate,
				inLanguage: 'en-US',
				url: postUrl,
				mainEntityOfPage: {
					'@type': 'WebPage',
					'@id': postUrl
				},
				image: {
					'@type': 'ImageObject',
					url: OG_IMAGE.url,
					width: OG_IMAGE.width,
					height: OG_IMAGE.height
				},
				author: { '@id': `${SITE_URL}/#person` },
				publisher: { '@id': `${SITE_URL}/#person` }
			}
		]
	});
</script>

<PageMeta
	title={`${data.metadata.title} — ${SITE_NAME}`}
	ogTitle={data.metadata.title}
	description={data.metadata.description}
	path={`/blog/${data.slug}`}
	markdownPath={`/blog/${data.slug}.md`}
	type="article"
	publishedTime={data.metadata.isoDate}
	readingTimeMinutes={data.metadata.readingTimeMinutes}
	{jsonLd}
/>

<Layout>
	<Breadcrumb items={breadcrumbs} />

	<article class="prose">
		<p class="text-sm text-gray-600">
			<time datetime={data.metadata.isoDate}>{data.metadata.formattedDate}</time>
		</p>
		<h1>{data.metadata.title}</h1>
		<div>
			{@render data.component()}
		</div>
	</article>
</Layout>
