<script lang="ts">
	import { page } from '$app/state';
	import XLogoIcon from 'phosphor-svelte/lib/XLogoIcon';
	import GithubLogoIcon from 'phosphor-svelte/lib/GithubLogoIcon';
	import LinkedinLogoIcon from 'phosphor-svelte/lib/LinkedinLogoIcon';

	const navItems = [
		{ href: '/', label: 'home' },
		{ href: '/blog', label: 'blog' },
		{ href: '/links', label: 'links' }
	];

	const socials = [
		{ href: 'https://x.com/intent/follow?screen_name=wilsonsaccount', label: 'X', icon: XLogoIcon },
		{ href: 'https://github.com/wbhob', label: 'GitHub', icon: GithubLogoIcon },
		{ href: 'https://www.linkedin.com/in/wbhob/', label: 'LinkedIn', icon: LinkedinLogoIcon }
	];

	function isCurrent(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<nav aria-label="Primary" class="mx-auto flex w-full max-w-3xl items-center">
	<ul class="-ml-2 flex items-center gap-1">
		{#each navItems as { href, label } (href)}
			<li>
				<a
					{href}
					aria-current={isCurrent(href) ? 'page' : undefined}
					class="inline-flex min-h-[44px] items-center px-2 hover:underline"
				>
					{label}
				</a>
			</li>
		{/each}
	</ul>
	<ul class="-mr-2 ml-auto flex items-center gap-1">
		{#each socials as { href, label, icon: Icon } (href)}
			<li>
				<a
					{href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={label}
					title={label}
					class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-gray-600 hover:text-gray-900"
				>
					<Icon size={20} aria-hidden="true" />
				</a>
			</li>
		{/each}
	</ul>
</nav>
