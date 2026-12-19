<script lang="ts">
	import { AUTHOR, OG_IMAGE, SITE_NAME, SITE_URL } from '$lib/site';

	interface Props {
		title: string;
		ogTitle?: string;
		description: string;
		path?: string;
		type?: 'website' | 'article';
		robots?: string;
		markdownPath?: string;
		publishedTime?: string;
		readingTimeMinutes?: number;
		jsonLd?: Record<string, unknown>;
	}

	let {
		title,
		ogTitle,
		description,
		path,
		type = 'website',
		robots = 'index, follow, max-image-preview:large',
		markdownPath,
		publishedTime,
		readingTimeMinutes,
		jsonLd
	}: Props = $props();

	let canonicalUrl = $derived(path !== undefined ? `${SITE_URL}${path}` : undefined);
	let effectiveOgTitle = $derived(ogTitle ?? title);
	let jsonLdScript = $derived(
		jsonLd
			? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}${'</'}script>`
			: ''
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={robots} />
	<meta name="author" content={AUTHOR.name} />

	{#if canonicalUrl}
		<link rel="canonical" href={canonicalUrl} />
	{/if}
	{#if markdownPath}
		<link
			rel="alternate"
			type="text/markdown"
			href={`${SITE_URL}${markdownPath}`}
			title={`${effectiveOgTitle} — Markdown source`}
		/>
	{/if}

	<meta property="og:title" content={effectiveOgTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	{#if canonicalUrl}
		<meta property="og:url" content={canonicalUrl} />
	{/if}
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:image" content={OG_IMAGE.url} />
	<meta property="og:image:width" content={String(OG_IMAGE.width)} />
	<meta property="og:image:height" content={String(OG_IMAGE.height)} />
	<meta property="og:image:alt" content={OG_IMAGE.alt} />

	{#if type === 'article'}
		<meta property="article:author" content={`${SITE_URL}/`} />
		{#if publishedTime}
			<meta property="article:published_time" content={publishedTime} />
		{/if}
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={AUTHOR.twitter} />
	<meta name="twitter:creator" content={AUTHOR.twitter} />
	<meta name="twitter:title" content={effectiveOgTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={OG_IMAGE.url} />
	<meta name="twitter:image:alt" content={OG_IMAGE.alt} />

	{#if readingTimeMinutes}
		<meta name="twitter:label1" content="Reading time" />
		<meta name="twitter:data1" content={`${readingTimeMinutes} min read`} />
		<meta name="twitter:label2" content="Written by" />
		<meta name="twitter:data2" content={AUTHOR.name} />
	{/if}

	{#if jsonLdScript}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html jsonLdScript}
	{/if}
</svelte:head>
