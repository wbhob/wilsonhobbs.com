import { AGENT_SKILL_MD } from '$lib/markdown';
import type { RequestHandler } from '@sveltejs/kit';

async function sha256Hex(text: string): Promise<string> {
	const bytes = new TextEncoder().encode(text);
	const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
	return Array.from(new Uint8Array(hashBuffer))
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}

export const GET: RequestHandler = async () => {
	const digest = await sha256Hex(AGENT_SKILL_MD);
	const index = {
		$schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
		skills: [
			{
				name: 'wilsonhobbs',
				type: 'skill-md',
				description:
					"Use when reading Wilson Hobbs's personal website, blog essays, curated links, or bio at wilsonhobbs.com. Teaches how to fetch lossless Markdown endpoints, feeds, and full-site context without scraping HTML.",
				url: '/.well-known/agent-skills/wilsonhobbs/SKILL.md',
				digest: `sha256:${digest}`
			}
		]
	};

	return new Response(`${JSON.stringify(index, null, 2)}\n`, {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
			'Cross-Origin-Resource-Policy': 'cross-origin',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
