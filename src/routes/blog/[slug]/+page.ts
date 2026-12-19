import { error } from '@sveltejs/kit';
import { getPostBySlug } from '$lib/posts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const post = getPostBySlug(params.slug);

	if (!post) {
		throw error(404, 'Post not found');
	}

	return {
		component: post.component,
		slug: post.slug,
		metadata: {
			title: post.title,
			date: post.date,
			isoDate: post.isoDate,
			formattedDate: post.formattedDate,
			description: post.description,
			published: post.published,
			readingTimeMinutes: post.readingTimeMinutes
		}
	};
};
