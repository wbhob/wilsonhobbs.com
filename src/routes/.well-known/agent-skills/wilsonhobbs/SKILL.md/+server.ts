import { AGENT_SKILL_MD, estimateTokens } from '$lib/markdown';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = () => {
	return new Response(AGENT_SKILL_MD, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'X-Markdown-Tokens': String(estimateTokens(AGENT_SKILL_MD)),
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
