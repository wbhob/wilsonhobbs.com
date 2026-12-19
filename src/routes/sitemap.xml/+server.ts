import { getAllPosts } from '$lib/posts';
import { PAGE_LASTMOD, SITE_URL } from '$lib/site';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = () => {
	const posts = getAllPosts();
	const latestPostDate = posts[0]?.isoDate ?? PAGE_LASTMOD.blog;

	const urls: Array<{ loc: string; lastmod: string }> = [
		{ loc: `${SITE_URL}/`, lastmod: PAGE_LASTMOD.home },
		{ loc: `${SITE_URL}/blog`, lastmod: latestPostDate },
		...posts.map((post) => ({
			loc: `${SITE_URL}/blog/${post.slug}`,
			lastmod: post.isoDate
		})),
		{ loc: `${SITE_URL}/links`, lastmod: PAGE_LASTMOD.links },
		{ loc: `${SITE_URL}/privacy`, lastmod: PAGE_LASTMOD.privacy },
		{ loc: `${SITE_URL}/strangers/privacy`, lastmod: PAGE_LASTMOD.strangersPrivacy }
	];

	const entriesXml = urls
		.map(
			(u) => `	<url>
		<loc>${u.loc}</loc>
		<lastmod>${u.lastmod}</lastmod>
	</url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entriesXml}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'Cross-Origin-Resource-Policy': 'cross-origin'
		}
	});
};
