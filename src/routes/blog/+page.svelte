<script lang="ts">
	import Breadcrumb from '$lib/components/molecules/Breadcrumb.svelte';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import {
		buildBreadcrumbJsonLd,
		PERSON_JSON_LD,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';

	let { data } = $props();

	const description =
		'Essays and notes by Wilson Hobbs on software engineering, AI, and language models.';
	const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Blog' }];

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			buildBreadcrumbJsonLd(breadcrumbs),
			{
				'@type': 'Blog',
				'@id': `${SITE_URL}/blog#blog`,
				url: `${SITE_URL}/blog`,
				name: `Blog — ${SITE_NAME}`,
				description,
				inLanguage: 'en-US',
				author: { '@id': `${SITE_URL}/#person` },
				isPartOf: { '@id': `${SITE_URL}/#website` },
				blogPost: data.posts.map((p) => ({
					'@type': 'BlogPosting',
					headline: p.title,
					url: `${SITE_URL}/blog/${p.slug}`,
					datePublished: p.isoDate,
					description: p.description,
					author: { '@id': `${SITE_URL}/#person` }
				}))
			}
		]
	});
</script>

<PageMeta
	title={`Blog — ${SITE_NAME}`}
	ogTitle="Blog"
	{description}
	path="/blog"
	markdownPath="/blog.md"
	{jsonLd}
/>

<Layout>
	<Breadcrumb items={breadcrumbs} />

	<h1 class="mb-8 text-3xl font-bold">Blog</h1>

	<ul class="flex flex-col gap-12">
		{#each data.posts as p (p.slug)}
			<li>
				<a href={`/blog/${p.slug}`} class="group block">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<h2 class="font-bold group-hover:underline">{p.title}</h2>
						<time datetime={p.isoDate} class="text-sm text-gray-600">{p.formattedDate}</time>
					</div>
					{#if p.description}
						<p class="mt-2 text-gray-700">{p.description}</p>
					{/if}
				</a>
			</li>
		{/each}
	</ul>
</Layout>
