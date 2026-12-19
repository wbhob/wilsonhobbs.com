<script lang="ts">
	import { AUTHOR, INVESTMENTS, WORK_ITEMS } from '$lib/site';
</script>

<div class="prose">
	<div>
		<h1>wilson hobbs</h1>
		<p>
			hi, i'm wilson. i build small, local language models: narrow models trained for one task that
			run on hardware you already own, with data that never leaves the building.
		</p>
	</div>

	<div class="not-prose grid gap-6 sm:grid-cols-2">
		{#each WORK_ITEMS as { title, caption, href, img, width, height }, index (href)}
			<a {href} target="_blank" rel="noopener noreferrer" class="group block">
				<img
					src={img}
					alt=""
					{width}
					{height}
					loading={index < 2 ? 'eager' : 'lazy'}
					fetchpriority={index === 0 ? 'high' : undefined}
					decoding="async"
					class="aspect-video w-full rounded-lg border border-gray-200 object-cover object-top transition group-hover:opacity-80"
				/>
				<p class="mt-2 font-bold group-hover:underline">{title}</p>
				<p class="text-sm text-gray-600">{caption}</p>
			</a>
		{/each}
	</div>

	<div>
		<div class="flex items-baseline justify-between">
			<h2>
				<a href="https://www.rivet.tax" target="_blank" rel="noopener noreferrer">Rivet</a>
			</h2>
			<p class="text-sm text-gray-600">2024 – 2026</p>
		</div>

		<p>
			Rivet is a tech-enabled tax firm that serves some of Silicon Valley's fastest-growing
			companies and investors. Rivet runs on a proprietary platform that makes the client experience
			seamless and preparer experience efficient. As head of engineering, I oversaw the development
			of our client products, practice management tools, and AI automation systems.
		</p>
	</div>

	<div>
		<div class="flex items-baseline justify-between">
			<h2>
				<a href="https://www.lobby.so" target="_blank" rel="noopener noreferrer">Lobby</a>
			</h2>
			<p class="text-sm text-gray-600">2021 – 2024</p>
		</div>

		<p>
			Lobby focused on making simple and practical applications of emerging technologies, first
			Decentralized Autonomous Organizations (DAOs) and later generative AI. Our last product, Lobby
			Studio, was an online workspace for creating AI agents to share with your team, which Rivet
			acquired in 2024.
		</p>
	</div>

	<div>
		<h2>Investments</h2>

		<p>I angel invest small checks in my friends' companies.</p>

		<ul>
			{#each INVESTMENTS as investment (investment.href)}
				<li>
					<a target="_blank" rel="noopener noreferrer" href={investment.href}>{investment.name}</a>
					–
					{investment.description}
				</li>
			{/each}
		</ul>
	</div>

	<div>
		<h2>Contact</h2>
		<p>Wilson Hobbs lives in {AUTHOR.location}.</p>
		<p><a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a></p>
	</div>
</div>
