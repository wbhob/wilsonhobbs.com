import type { Component } from 'svelte';

export interface PostSummary {
	slug: string;
	title: string;
	date: string;
	isoDate: string;
	rfc822Date: string;
	formattedDate: string;
	description: string;
	published: boolean;
	readingTimeMinutes: number;
	markdownBody: string;
}

export interface PostEntry extends PostSummary {
	component: Component;
}

interface MarkdownModule {
	default: Component;
	metadata: {
		title: string;
		date: string | Date;
		description?: string;
		published?: boolean;
	};
}

const compiledModules = import.meta.glob('/src/lib/posts/*.md', { eager: true }) as Record<
	string,
	MarkdownModule
>;

const rawModules = import.meta.glob('/src/lib/posts/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
}) as Record<string, string>;

function slugFromPath(path: string): string {
	return path.match(/([\w-]+)\.md$/i)?.[1] ?? '';
}

function stripFrontmatter(raw: string): string {
	const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/);
	return (match ? raw.slice(match[0].length) : raw).trim();
}

function toIsoDate(value: string | Date): string {
	const d = value instanceof Date ? value : new Date(value);
	return d.toISOString().slice(0, 10);
}

function estimateReadingMinutes(markdown: string): number {
	const words = markdown
		.replace(/[#>*_`[\]()]/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

const allPosts: PostEntry[] = Object.entries(compiledModules)
	.map(([path, mod]) => {
		const slug = slugFromPath(path);
		const raw = rawModules[path] ?? '';
		const markdownBody = stripFrontmatter(raw);
		const isoDate = toIsoDate(mod.metadata.date);
		const dateObj = new Date(`${isoDate}T00:00:00Z`);

		return {
			slug,
			component: mod.default,
			title: mod.metadata.title,
			date: isoDate,
			isoDate,
			rfc822Date: dateObj.toUTCString(),
			formattedDate: dateObj.toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'long',
				day: 'numeric',
				timeZone: 'UTC'
			}),
			description: mod.metadata.description ?? '',
			published: Boolean(mod.metadata.published),
			readingTimeMinutes: estimateReadingMinutes(markdownBody),
			markdownBody
		};
	})
	.filter((post) => post.published)
	.sort((a, b) => b.isoDate.localeCompare(a.isoDate));

export function getAllPosts(): PostSummary[] {
	return allPosts.map((post) => ({
		slug: post.slug,
		title: post.title,
		date: post.date,
		isoDate: post.isoDate,
		rfc822Date: post.rfc822Date,
		formattedDate: post.formattedDate,
		description: post.description,
		published: post.published,
		readingTimeMinutes: post.readingTimeMinutes,
		markdownBody: post.markdownBody
	}));
}

export function getPostBySlug(slug: string): PostEntry | undefined {
	return allPosts.find((post) => post.slug === slug);
}
