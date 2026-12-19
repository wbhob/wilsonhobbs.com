<script lang="ts">
	import HeaderNavigation from '$lib/components/organisms/HeaderNavigation.svelte';
	import { AUTHOR } from '$lib/site';

	let { children } = $props();
</script>

<a class="skip-link" href="#main">Skip to main content</a>

<header class="mx-auto mt-8 max-w-3xl px-8">
	<HeaderNavigation />
</header>

<main id="main" tabindex="-1" class="mx-auto my-16 max-w-3xl px-8">
	{@render children()}
</main>

<footer class="mx-auto mb-12 max-w-3xl border-t border-gray-200 px-8 pt-6 text-sm text-gray-600">
	<nav aria-label="Footer" class="flex flex-wrap items-center justify-between gap-4">
		<ul class="flex flex-wrap items-center gap-x-5 gap-y-2">
			<li>
				<a
					class="inline-flex min-h-[44px] items-center hover:text-gray-900 hover:underline"
					href="/privacy">privacy</a
				>
			</li>
			<li>
				<a
					class="inline-flex min-h-[44px] items-center hover:text-gray-900 hover:underline"
					href="/feed.xml">rss</a
				>
			</li>
			<li>
				<a
					class="inline-flex min-h-[44px] items-center hover:text-gray-900 hover:underline"
					href="/llms.txt">llms.txt</a
				>
			</li>
		</ul>
		<a
			class="inline-flex min-h-[44px] items-center hover:text-gray-900 hover:underline"
			href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a
		>
	</nav>
</footer>
