import { estimateTokens, generateLlmsFullTxt } from '$lib/markdown';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = () => {
	const body = generateLlmsFullTxt();
	return new Response(body, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'X-Markdown-Tokens': String(estimateTokens(body)),
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
