import { getAllPosts } from '$lib/posts';
import { SITE_NAME, SITE_URL } from '$lib/site';
import type { RequestHandler } from '@sveltejs/kit';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET: RequestHandler = () => {
	const posts = getAllPosts();
	const lastBuildDate = posts[0]?.rfc822Date ?? new Date('2026-12-18T00:00:00Z').toUTCString();

	const itemsXml = posts
		.map((post) => {
			const url = `${SITE_URL}/blog/${post.slug}`;
			return `		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${escapeXml(url)}</link>
			<guid isPermaLink="true">${escapeXml(url)}</guid>
			<pubDate>${escapeXml(post.rfc822Date)}</pubDate>
			<description>${escapeXml(post.description)}</description>
		</item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
	xmlns:atom="http://www.w3.org/2005/Atom"
	xmlns:sy="http://purl.org/rss/1.0/modules/syndication/">
	<channel>
		<title>${escapeXml(`${SITE_NAME} — Blog`)}</title>
		<link>${SITE_URL}/blog</link>
		<description>Essays and notes by Wilson Hobbs on software engineering, AI, and language models.</description>
		<language>en-US</language>
		<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
		<lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
		<sy:updatePeriod>monthly</sy:updatePeriod>
		<sy:updateFrequency>1</sy:updateFrequency>
${itemsXml}
	</channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
