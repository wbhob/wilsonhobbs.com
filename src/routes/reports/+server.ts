import type { RequestHandler } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request }) => {
	const contentType = request.headers.get('content-type') ?? '';
	if (
		!contentType.includes('application/reports+json') &&
		!contentType.includes('application/csp-report') &&
		!contentType.includes('application/json')
	) {
		return new Response(null, { status: 415 });
	}

	try {
		const raw = await request.text();
		if (raw.length <= 65536) {
			const parsed = JSON.parse(raw) as unknown;
			const items = Array.isArray(parsed) ? parsed : [parsed];
			for (const entry of items.slice(0, 20)) {
				if (entry && typeof entry === 'object') {
					const record = entry as Record<string, unknown>;
					const type = typeof record.type === 'string' ? record.type : 'unknown';
					const body =
						record.body && typeof record.body === 'object'
							? (record.body as Record<string, unknown>)
							: undefined;
					const directive =
						body && typeof body.effectiveDirective === 'string'
							? body.effectiveDirective
							: undefined;
					console.info('[reporting-api]', JSON.stringify({ type, directive }));
				}
			}
		}
	} catch {
		return new Response(null, { status: 400 });
	}

	return new Response(null, {
		status: 204,
		headers: {
			'Cache-Control': 'no-store'
		}
	});
};
