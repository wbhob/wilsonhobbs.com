<script lang="ts">
	import Breadcrumb from '$lib/components/molecules/Breadcrumb.svelte';
	import PageMeta from '$lib/components/molecules/PageMeta.svelte';
	import Layout from '$lib/components/templates/Layout.svelte';
	import {
		AUTHOR,
		buildBreadcrumbJsonLd,
		PAGE_LASTMOD,
		PERSON_JSON_LD,
		SITE_NAME,
		SITE_URL,
		WEBSITE_JSON_LD
	} from '$lib/site';

	const description =
		'Privacy policy for wilsonhobbs.com detailing hosting, data minimisation, and visitor rights.';
	const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Privacy Policy' }];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			WEBSITE_JSON_LD,
			PERSON_JSON_LD,
			buildBreadcrumbJsonLd(breadcrumbs),
			{
				'@type': 'WebPage',
				'@id': `${SITE_URL}/privacy#webpage`,
				url: `${SITE_URL}/privacy`,
				name: `Privacy Policy — ${SITE_NAME}`,
				description,
				inLanguage: 'en-US',
				dateModified: PAGE_LASTMOD.privacy,
				isPartOf: { '@id': `${SITE_URL}/#website` }
			}
		]
	};
</script>

<PageMeta
	title={`Privacy Policy — ${SITE_NAME}`}
	ogTitle="Privacy Policy"
	{description}
	path="/privacy"
	markdownPath="/privacy.md"
	{jsonLd}
/>

<Layout>
	<Breadcrumb items={breadcrumbs} />

	<article class="prose">
		<h1>Privacy Policy</h1>

		<p class="text-sm text-gray-600">
			Last updated: <time datetime={PAGE_LASTMOD.privacy}>December 18, 2026</time>
		</p>

		<h2>Controller</h2>
		<p>
			This website (<code>wilsonhobbs.com</code>) is operated by {AUTHOR.name}, based in
			{AUTHOR.location}. For privacy questions or requests, email
			<a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
		</p>

		<h2>Data Collected and Lawful Basis</h2>
		<p>
			This is a personal website with no user accounts, no advertising, no non-essential cookies,
			and no third-party analytics or tracking scripts.
		</p>
		<ul>
			<li>
				<strong>Hosting and security metadata:</strong> Pages are served through Cloudflare. To deliver
				content, prevent abuse, and maintain uptime, Cloudflare processes standard network request data
				(such as IP address, user agent, and requested path) on the lawful basis of legitimate interest
				in operating and securing the site.
			</li>
			<li>
				<strong>Browser policy reports:</strong> Browsers may automatically POST technical security
				or deprecation reports to <code>/reports</code>. Only non-personal diagnostic fields (report
				type, directive, and path) are processed; IP addresses, cookies, and query strings are not
				stored.
			</li>
			<li>
				<strong>Direct email:</strong> If you email
				<a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>, your address and message are used
				solely to respond to your inquiry (legitimate interest / consent).
			</li>
		</ul>

		<h2>Processors, Transfers, and Retention</h2>
		<p>
			Cloudflare, Inc. acts as infrastructure and security processor and relies on standard
			contractual safeguards for international data transfers. Operational security logs are
			retained only for Cloudflare's standard short-term operational window. Direct emails are
			retained only as long as needed for correspondence.
		</p>

		<h2>Cookies and Tracking</h2>
		<p>
			This site does not set tracking or advertising cookies, does not fingerprint visitors, and
			does not sell or share personal data.
		</p>

		<h2>Your Rights</h2>
		<p>
			Under applicable privacy laws (including the EU/UK GDPR and US state laws such as the
			CCPA/CPRA), you may request access to, correction of, deletion of, or restriction of personal
			data held about you, object to processing, or lodge a complaint with a supervisory authority.
			Contact <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> to make a request.
		</p>

		<h2>App Privacy Policies</h2>
		<ul>
			<li><a href="/strangers/privacy">Privacy Policy for Strangers</a></li>
		</ul>
	</article>
</Layout>
