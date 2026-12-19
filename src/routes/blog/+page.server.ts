import { getAllPosts } from '$lib/posts';

export const load = () => {
	return { posts: getAllPosts() };
};
