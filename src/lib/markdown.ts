import { links } from './links';
import { getAllPosts, getPostBySlug } from './posts';
import {
	AUTHOR,
	INVESTMENTS,
	PAGE_LASTMOD,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_URL,
	WORK_ITEMS
} from './site';

export interface MarkdownDocument {
	content: string;
	contentLocation: string;
	tokens: number;
}

export function estimateTokens(text: string): number {
	return Math.max(1, Math.ceil(text.length / 4));
}

function yamlString(value: string): string {
	return JSON.stringify(value);
}

function homeMarkdown(): string {
	const workLines = WORK_ITEMS.map(
		(item) => `- [${item.title}](${item.href}) — ${item.caption}`
	).join('\n');
	const investmentLines = INVESTMENTS.map(
		(inv) => `- [${inv.name}](${inv.href}) — ${inv.description}`
	).join('\n');

	return `---
title: ${yamlString('Home — Wilson Hobbs')}
url: ${yamlString(`${SITE_URL}/`)}
updated: ${yamlString(PAGE_LASTMOD.home)}
description: ${yamlString(SITE_DESCRIPTION)}
author: ${yamlString(AUTHOR.name)}
---

# wilson hobbs

hi, i'm wilson. i build small, local language models: narrow models trained for one task that run on hardware you already own, with data that never leaves the building.

## Selected Work

${workLines}

## Rivet (2024 – 2026)

[Rivet](https://www.rivet.tax) is a tech-enabled tax firm that serves some of Silicon Valley's fastest-growing companies and investors. Rivet runs on a proprietary platform that makes the client experience seamless and preparer experience efficient. As head of engineering, I oversaw the development of our client products, practice management tools, and AI automation systems.

## Lobby (2021 – 2024)

[Lobby](https://www.lobby.so) focused on making simple and practical applications of emerging technologies, first Decentralized Autonomous Organizations (DAOs) and later generative AI. Our last product, Lobby Studio, was an online workspace for creating AI agents to share with your team, which Rivet acquired in 2024.

## Investments

I angel invest small checks in my friends' companies.

${investmentLines}

## Contact

Wilson Hobbs lives in Brooklyn, New York.

- Email: ${AUTHOR.email}
- X: https://x.com/wilsonsaccount
- GitHub: https://github.com/wbhob
- LinkedIn: https://www.linkedin.com/in/wbhob/
`;
}

function blogIndexMarkdown(): string {
	const posts = getAllPosts();
	const items = posts
		.map(
			(p) =>
				`- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.isoDate}) — ${p.description}\n  Markdown: ${SITE_URL}/blog/${p.slug}.md`
		)
		.join('\n');

	return `---
title: ${yamlString('Blog — Wilson Hobbs')}
url: ${yamlString(`${SITE_URL}/blog`)}
updated: ${yamlString(posts[0]?.isoDate ?? PAGE_LASTMOD.blog)}
description: ${yamlString('Essays and notes by Wilson Hobbs on software engineering, AI, and language models.')}
author: ${yamlString(AUTHOR.name)}
---

# Blog

${items}
`;
}

function blogPostMarkdown(slug: string): string | null {
	const post = getPostBySlug(slug);
	if (!post) return null;

	return `---
title: ${yamlString(post.title)}
url: ${yamlString(`${SITE_URL}/blog/${post.slug}`)}
date: ${yamlString(post.isoDate)}
description: ${yamlString(post.description)}
author: ${yamlString(AUTHOR.name)}
---

# ${post.title}

*Published ${post.formattedDate} by ${AUTHOR.name}*

${post.markdownBody}
`;
}

function linksMarkdown(): string {
	const items = links
		.map((link) => `- [${link.title}](${link.url}) (${link.type}, ${link.date})`)
		.join('\n');

	return `---
title: ${yamlString('Links — Wilson Hobbs')}
url: ${yamlString(`${SITE_URL}/links`)}
updated: ${yamlString(PAGE_LASTMOD.links)}
description: ${yamlString('Curated articles, videos, podcasts, and books shared by Wilson Hobbs.')}
author: ${yamlString(AUTHOR.name)}
---

# Links

${items}
`;
}

function privacyMarkdown(): string {
	return `---
title: ${yamlString('Privacy Policy — Wilson Hobbs')}
url: ${yamlString(`${SITE_URL}/privacy`)}
updated: ${yamlString(PAGE_LASTMOD.privacy)}
description: ${yamlString('Privacy policy for wilsonhobbs.com detailing hosting, data minimisation, and visitor rights.')}
author: ${yamlString(AUTHOR.name)}
---

# Privacy Policy

Last updated: December 18, 2026

## Controller

This website (${SITE_URL}) is operated by Wilson Hobbs, Brooklyn, New York. Privacy questions and requests can be sent to ${AUTHOR.email}.

## What Data Is Collected

wilsonhobbs.com is a personal website that does not require accounts, does not display ads, does not set cookies, and does not run third-party analytics or tracking scripts.

- **Infrastructure and security logs:** This site is served through Cloudflare. To deliver pages, mitigate abuse, and maintain reliability, Cloudflare processes standard network request metadata (such as IP address, user agent, and requested URL) under legitimate interest in operating and securing the site.
- **Browser security reports:** Your browser may send automated Content Security Policy or deprecation reports to /reports. These reports contain only technical diagnostic fields (report type, violated directive, and document path). IP addresses, cookies, and query strings are not stored.
- **Direct correspondence:** If you email ${AUTHOR.email}, your email address and message are used solely to reply to you.

## Processors and Retention

Cloudflare, Inc. acts as hosting and edge network processor. Security and network logs are retained only as long as required for operational security under Cloudflare's standard retention windows. Direct emails are retained as needed for ongoing correspondence.

## Your Rights

Depending on your jurisdiction (including the EU/UK GDPR and US state privacy laws such as the CCPA/CPRA), you may have the right to request access to, correction of, erasure of, or restriction of personal data held about you, to object to processing, or to lodge a complaint with a supervisory authority. Contact ${AUTHOR.email} to exercise any of these rights.

## App Privacy Policies

- [Privacy Policy for Strangers](${SITE_URL}/strangers/privacy)
`;
}

function strangersPrivacyMarkdown(): string {
	return `---
title: ${yamlString('Privacy Policy for Strangers')}
url: ${yamlString(`${SITE_URL}/strangers/privacy`)}
updated: ${yamlString(PAGE_LASTMOD.strangersPrivacy)}
description: ${yamlString('Privacy policy for the Strangers app: no personal data is collected, stored, transmitted, or shared.')}
author: ${yamlString(AUTHOR.name)}
---

# Privacy Policy for Strangers

Last updated: June 20, 2026

Strangers does not collect, store, transmit, or share any personal data. The app shows conversation questions on your device. That's it.

- No account is required or offered.
- No analytics, tracking, or advertising frameworks are used.
- No data leaves your device. There is no server.
- We do not have access to anything you do in the app.

If a future version of the app adds any feature that collects data, this policy will be updated before that feature ships, and the change will be described here.

Contact: ${AUTHOR.email}
`;
}

export function getMarkdownForPath(pathname: string): MarkdownDocument | null {
	const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;

	if (normalized === '/' || normalized === '/index.md') {
		const content = homeMarkdown();
		return { content, contentLocation: '/index.md', tokens: estimateTokens(content) };
	}
	if (normalized === '/blog' || normalized === '/blog.md') {
		const content = blogIndexMarkdown();
		return { content, contentLocation: '/blog.md', tokens: estimateTokens(content) };
	}
	if (normalized === '/links' || normalized === '/links.md') {
		const content = linksMarkdown();
		return { content, contentLocation: '/links.md', tokens: estimateTokens(content) };
	}
	if (normalized === '/privacy' || normalized === '/privacy.md') {
		const content = privacyMarkdown();
		return { content, contentLocation: '/privacy.md', tokens: estimateTokens(content) };
	}
	if (normalized === '/strangers/privacy' || normalized === '/strangers/privacy.md') {
		const content = strangersPrivacyMarkdown();
		return {
			content,
			contentLocation: '/strangers/privacy.md',
			tokens: estimateTokens(content)
		};
	}

	const blogMatch = normalized.match(/^\/blog\/([\w-]+?)(?:\.md)?$/);
	if (blogMatch) {
		const slug = blogMatch[1];
		const content = blogPostMarkdown(slug);
		if (!content) return null;
		return {
			content,
			contentLocation: `/blog/${slug}.md`,
			tokens: estimateTokens(content)
		};
	}

	return null;
}

export function generateLlmsTxt(): string {
	const posts = getAllPosts();
	const postLinks = posts
		.map((p) => `- [${p.title}](blog/${p.slug}.md): ${p.description}`)
		.join('\n');

	return `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Base URL: ${SITE_URL}/

Every content page is available as raw Markdown two ways:
1. Append \`.md\` to the page path (e.g. ${SITE_URL}/index.md or ${SITE_URL}/blog/${posts[0]?.slug ?? 'post'}.md).
2. Send \`Accept: text/markdown\` to any canonical page URL — the response returns Markdown with \`Content-Location\` and \`Vary: Accept\`.

For the full concatenated Markdown content of the site in a single fetch, see ${SITE_URL}/llms-full.txt.

## Pages

- [Home](index.md): Bio, selected work, career background (Rivet, Lobby), angel investments, and contact details.
- [Blog](blog.md): Index of essays and technical writing.
- [Links](links.md): Curated external videos, articles, and resources.
- [Privacy Policy](privacy.md): Privacy policy for wilsonhobbs.com.
- [Strangers Privacy Policy](strangers/privacy.md): Privacy policy for the Strangers app.

## Blog

${postLinks}

## Feeds & Machine-Readable Endpoints

- [RSS 2.0 Feed](feed.xml): Syndication feed for blog posts.
- [JSON Feed 1.1](feed.json): JSON Feed for blog posts.
- [XML Sitemap](sitemap.xml): Canonical URL index for crawlers.
- [API Catalog](.well-known/api-catalog): RFC 9727 Linkset indexing machine-readable endpoints.
- [Agent Skills Index](.well-known/agent-skills/index.json): Discoverable Agent Skills for interacting with this site.
- [Security Policy](.well-known/security.txt): RFC 9116 vulnerability disclosure contact.
`;
}

export function generateLlmsFullTxt(): string {
	const posts = getAllPosts();
	const sections: string[] = [
		`# ${SITE_NAME} — Full Content\n\n> ${SITE_DESCRIPTION}\n\nCanonical origin: ${SITE_URL}/`,
		homeMarkdown(),
		blogIndexMarkdown(),
		...posts.map((p) => blogPostMarkdown(p.slug) ?? ''),
		linksMarkdown(),
		privacyMarkdown(),
		strangersPrivacyMarkdown()
	].filter(Boolean);

	return `${sections.join('\n---\n\n')}\n`;
}

export const AGENT_SKILL_MD = `---
name: wilsonhobbs
description: Use when reading Wilson Hobbs's personal website, blog essays, curated links, or bio at wilsonhobbs.com. Teaches how to fetch lossless Markdown endpoints, feeds, and full-site context without scraping HTML.
---

# Reading wilsonhobbs.com

wilsonhobbs.com publishes clean, lossless Markdown representations alongside its HTML pages.

## Preferred access patterns

1. **Site overview:** Fetch \`https://wilsonhobbs.com/llms.txt\` for a curated index, or \`https://wilsonhobbs.com/llms-full.txt\` to retrieve the entire site in one request.
2. **Per-page Markdown:** Append \`.md\` to any canonical path (\`/index.md\`, \`/blog.md\`, \`/blog/<slug>.md\`, \`/links.md\`, \`/privacy.md\`, \`/strangers/privacy.md\`), or send \`Accept: text/markdown\` to the canonical URL.
3. **Feeds:** Subscribe or poll \`https://wilsonhobbs.com/feed.xml\` (RSS 2.0) or \`https://wilsonhobbs.com/feed.json\` (JSON Feed 1.1).
4. **Conditional requests:** All content endpoints emit weak \`ETag\` validators and honour \`If-None-Match\` with \`304 Not Modified\`.
`;
