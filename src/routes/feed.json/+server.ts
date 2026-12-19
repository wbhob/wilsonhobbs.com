import { getAllPosts } from '$lib/posts';
import { AUTHOR, SITE_NAME, SITE_URL } from '$lib/site';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = () => {
	const posts = getAllPosts();

	const feed = {
		version: 'https://jsonfeed.org/version/1.1',
		title: `${SITE_NAME} — Blog`,
		home_page_url: `${SITE_URL}/blog`,
		feed_url: `${SITE_URL}/feed.json`,
		description:
			'Essays and notes by Wilson Hobbs on software engineering, AI, and language models.',
		language: 'en-US',
		authors: [
			{
				name: AUTHOR.name,
				url: `${SITE_URL}/`
			}
		],
		items: posts.map((post) => ({
			id: `${SITE_URL}/blog/${post.slug}`,
			url: `${SITE_URL}/blog/${post.slug}`,
			title: post.title,
			summary: post.description,
			content_text: post.markdownBody,
			date_published: `${post.isoDate}T00:00:00Z`,
			authors: [{ name: AUTHOR.name, url: `${SITE_URL}/` }]
		}))
	};

	return new Response(`${JSON.stringify(feed, null, 2)}\n`, {
		headers: {
			'Content-Type': 'application/feed+json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
