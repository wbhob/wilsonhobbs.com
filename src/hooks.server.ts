import type { Handle } from '@sveltejs/kit';
import { getMarkdownForPath } from '$lib/markdown';
import { DISCOVERY_LINK_HEADER } from '$lib/site';

const PERMISSIONS_POLICY = [
	'accelerometer=()',
	'ambient-light-sensor=()',
	'autoplay=()',
	'battery=()',
	'camera=()',
	'display-capture=()',
	'document-domain=()',
	'encrypted-media=()',
	'fullscreen=(self)',
	'geolocation=()',
	'gyroscope=()',
	'magnetometer=()',
	'microphone=()',
	'midi=()',
	'payment=()',
	'picture-in-picture=()',
	'publickey-credentials-get=()',
	'screen-wake-lock=()',
	'sync-xhr=()',
	'usb=()',
	'xr-spatial-tracking=()'
].join(', ');

const NO_VARY_SEARCH =
	'params=("utm_source" "utm_medium" "utm_campaign" "utm_content" "utm_term" "gclid" "fbclid" "msclkid" "mc_cid" "mc_eid" "ref"), key-order';

const ALLOWED_ANTHROPIC_SEARCH_UA = /claude-searchbot|claude-user/i;
const BLOCKED_ANTHROPIC_SCRAPER_UA = /claudebot|anthropic|claude-web/i;

function isBlockedAnthropicScraper(request: Request): boolean {
	const ua = request.headers.get('user-agent');
	if (!ua) return false;
	if (ALLOWED_ANTHROPIC_SEARCH_UA.test(ua)) return false;
	return BLOCKED_ANTHROPIC_SCRAPER_UA.test(ua);
}

function parseQuality(acceptHeader: string, targetType: string): number {
	let best = 0;
	for (const part of acceptHeader.split(',')) {
		const [rawType, ...params] = part.trim().split(';');
		const mediaType = rawType?.trim().toLowerCase();
		if (mediaType !== targetType) continue;
		let q = 1;
		for (const p of params) {
			const [k, v] = p.trim().split('=');
			if (k?.toLowerCase() === 'q' && v !== undefined) {
				const parsed = Number.parseFloat(v);
				if (!Number.isNaN(parsed)) q = parsed;
			}
		}
		if (q > best) best = q;
	}
	return best;
}

function prefersMarkdown(request: Request): boolean {
	const accept = request.headers.get('accept');
	if (!accept || !accept.toLowerCase().includes('text/markdown')) return false;
	const mdQ = parseQuality(accept, 'text/markdown');
	if (mdQ <= 0) return false;
	const htmlQ = parseQuality(accept, 'text/html');
	return mdQ >= htmlQ;
}

function appendVary(headers: Headers, field: string): void {
	const existing = headers.get('vary');
	if (!existing) {
		headers.set('Vary', field);
		return;
	}
	const parts = existing
		.split(',')
		.map((s) => s.trim())
		.filter(Boolean);
	if (!parts.some((p) => p.toLowerCase() === field.toLowerCase())) {
		parts.push(field);
		headers.set('Vary', parts.join(', '));
	}
}

async function computeWeakEtag(input: Uint8Array): Promise<string> {
	const hashBuffer = await crypto.subtle.digest('SHA-256', input as BufferSource);
	const hex = Array.from(new Uint8Array(hashBuffer).slice(0, 12))
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
	return `W/"${hex}"`;
}

function normalizeEtag(tag: string): string {
	return tag.trim().replace(/^W\//i, '');
}

function ifNoneMatchMatches(header: string | null, etag: string): boolean {
	if (!header) return false;
	if (header.trim() === '*') return true;
	const target = normalizeEtag(etag);
	return header
		.split(',')
		.map((part) => normalizeEtag(part))
		.some((candidate) => candidate === target);
}

export const handle: Handle = async ({ event, resolve }) => {
	const { request, url } = event;
	const method = request.method.toUpperCase();
	const isReadMethod = method === 'GET' || method === 'HEAD';
	const pathname = url.pathname;

	if (pathname !== '/robots.txt' && isBlockedAnthropicScraper(request)) {
		return new Response(method === 'HEAD' ? null : 'Forbidden', {
			status: 403,
			headers: {
				'Content-Type': 'text/plain; charset=utf-8',
				'Cache-Control': 'no-store',
				'X-Robots-Tag': 'noindex',
				'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
				'X-Content-Type-Options': 'nosniff',
				'X-Frame-Options': 'DENY',
				'Referrer-Policy': 'strict-origin-when-cross-origin'
			}
		});
	}

	let response: Response;
	let markdownLocation: string | null = null;
	let negotiated = false;

	const isDirectMarkdown =
		isReadMethod && pathname.endsWith('.md') && !pathname.startsWith('/.well-known/');

	if (isDirectMarkdown) {
		const doc = getMarkdownForPath(pathname);
		if (doc) {
			markdownLocation = doc.contentLocation;
			response = new Response(method === 'HEAD' ? null : doc.content, {
				status: 200,
				headers: {
					'Content-Type': 'text/markdown; charset=utf-8',
					'X-Markdown-Tokens': String(doc.tokens),
					'Cache-Control':
						'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
					'Cross-Origin-Resource-Policy': 'cross-origin',
					'Access-Control-Allow-Origin': '*'
				}
			});
		} else {
			response = await resolve(event);
		}
	} else {
		const negotiableDoc = isReadMethod ? getMarkdownForPath(pathname) : null;
		if (negotiableDoc) {
			negotiated = true;
			markdownLocation = negotiableDoc.contentLocation;
			if (prefersMarkdown(request)) {
				response = new Response(method === 'HEAD' ? null : negotiableDoc.content, {
					status: 200,
					headers: {
						'Content-Type': 'text/markdown; charset=utf-8',
						'Content-Location': negotiableDoc.contentLocation,
						'X-Markdown-Tokens': String(negotiableDoc.tokens),
						'Cache-Control':
							'public, max-age=3600, stale-while-revalidate=86400, stale-if-error=604800',
						'Cross-Origin-Resource-Policy': 'cross-origin',
						'Access-Control-Allow-Origin': '*'
					}
				});
			} else {
				response = await resolve(event);
			}
		} else {
			response = await resolve(event);
		}
	}

	const headers = new Headers(response.headers);

	// Security headers
	headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
	headers.set('X-Content-Type-Options', 'nosniff');
	headers.set('X-Frame-Options', 'DENY');
	headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	headers.set('Permissions-Policy', PERMISSIONS_POLICY);
	headers.set('Cross-Origin-Opener-Policy', 'same-origin');
	if (!headers.has('Cross-Origin-Resource-Policy')) {
		headers.set('Cross-Origin-Resource-Policy', 'same-site');
	}
	headers.set('Reporting-Endpoints', 'default="/reports", csp-endpoint="/reports"');
	if (!headers.has('Content-Security-Policy')) {
		headers.set(
			'Content-Security-Policy',
			"default-src 'none'; frame-ancestors 'none'; base-uri 'none'"
		);
	}

	// Caching & discovery headers
	headers.set('No-Vary-Search', NO_VARY_SEARCH);
	const linkParts = [DISCOVERY_LINK_HEADER];
	if (markdownLocation && !pathname.endsWith('.md')) {
		linkParts.push(`<${markdownLocation}>; rel="alternate"; type="text/markdown"`);
	}
	headers.set('Link', linkParts.join(', '));

	if (negotiated) {
		appendVary(headers, 'Accept');
	}

	if (response.status >= 400) {
		headers.set('X-Robots-Tag', 'noindex');
		headers.set('Cache-Control', 'no-store');
	} else if (!headers.has('Cache-Control')) {
		headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
	}

	const cacheControl = headers.get('Cache-Control') ?? '';
	const isCacheable = isReadMethod && response.status === 200 && !cacheControl.includes('no-store');

	if (isCacheable) {
		const rawBytes = new Uint8Array(await response.arrayBuffer());
		const contentType = headers.get('Content-Type') ?? '';

		// Strip per-request CSP nonces before hashing HTML so ETag remains stable across requests
		let hashInput: Uint8Array = rawBytes;
		if (contentType.includes('text/html')) {
			const htmlText = new TextDecoder().decode(rawBytes);
			const normalizedHtml = htmlText.replace(/\bnonce="[^"]+"/g, 'nonce=""');
			hashInput = new TextEncoder().encode(normalizedHtml);
		}

		const etag = await computeWeakEtag(hashInput);
		headers.set('ETag', etag);

		if (ifNoneMatchMatches(request.headers.get('if-none-match'), etag)) {
			// Omit CSP header on 304 so cached HTML keeps its matching per-response CSP nonce
			const notModifiedHeaders = new Headers(headers);
			notModifiedHeaders.delete('Content-Security-Policy');
			notModifiedHeaders.delete('Content-Length');
			notModifiedHeaders.delete('Content-Type');
			return new Response(null, {
				status: 304,
				headers: notModifiedHeaders
			});
		}

		return new Response(method === 'HEAD' ? null : rawBytes, {
			status: response.status,
			statusText: response.statusText,
			headers
		});
	}

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
};
