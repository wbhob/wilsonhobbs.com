<script lang="ts">
	import type { BreadcrumbItem } from '$lib/site';

	let { items }: { items: BreadcrumbItem[] } = $props();
</script>

<nav aria-label="Breadcrumb" class="mb-6 text-sm text-gray-600">
	<ol class="breadcrumb flex flex-wrap items-center">
		{#each items as item, index (item.name)}
			<li class="flex items-center">
				{#if index < items.length - 1 && item.href}
					<a href={item.href} class="hover:text-gray-900 hover:underline">{item.name}</a>
				{:else}
					<span aria-current="page" class="text-gray-900">{item.name}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
