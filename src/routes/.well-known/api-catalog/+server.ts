import { SITE_URL } from '$lib/site';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = () => {
	const catalog = {
		linkset: [
			{
				anchor: `${SITE_URL}/`,
				describedby: [
					{ href: `${SITE_URL}/llms.txt`, type: 'text/markdown' },
					{ href: `${SITE_URL}/llms-full.txt`, type: 'text/markdown' }
				],
				alternate: [
					{ href: `${SITE_URL}/index.md`, type: 'text/markdown' },
					{ href: `${SITE_URL}/feed.xml`, type: 'application/rss+xml' },
					{ href: `${SITE_URL}/feed.json`, type: 'application/feed+json' }
				],
				sitemap: [{ href: `${SITE_URL}/sitemap.xml`, type: 'application/xml' }],
				'agent-skills': [
					{ href: `${SITE_URL}/.well-known/agent-skills/index.json`, type: 'application/json' }
				],
				'privacy-policy': [{ href: `${SITE_URL}/privacy`, type: 'text/html' }]
			}
		]
	};

	return new Response(`${JSON.stringify(catalog, null, 2)}\n`, {
		headers: {
			'Content-Type': 'application/linkset+json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
