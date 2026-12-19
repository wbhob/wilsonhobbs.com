export const SITE_URL = 'https://wilsonhobbs.com';
export const SITE_NAME = 'Wilson Hobbs';
export const SITE_DESCRIPTION =
	'Wilson Hobbs builds small, local language models. Previously head of engineering at Rivet and co-founder of Lobby, an AI workspace acquired by Rivet. Based in Brooklyn, New York.';

export const AUTHOR = {
	name: 'Wilson Hobbs',
	email: 'wilson@wilsonhobbs.com',
	twitter: '@wilsonsaccount',
	location: 'Brooklyn, New York',
	sameAs: [
		'https://x.com/wilsonsaccount',
		'https://github.com/wbhob',
		'https://www.linkedin.com/in/wbhob/'
	]
} as const;

export const OG_IMAGE = {
	url: `${SITE_URL}/og.png`,
	width: 1200,
	height: 675,
	alt: 'Wilson Hobbs — Small, local language models · Brooklyn, NY'
} as const;

export interface WorkItem {
	title: string;
	caption: string;
	href: string;
	img: string;
	width: number;
	height: number;
}

export const WORK_ITEMS: WorkItem[] = [
	{
		title: 'Jazz Report',
		caption: 'Every jazz show in NYC, updated daily',
		href: 'https://jazz.report',
		img: '/work/jazz.webp',
		width: 1000,
		height: 563
	},
	{
		title: 'Play Filler!',
		caption: 'Multiplayer color territory game',
		href: 'https://filler.wilsonhobbs.com',
		img: '/work/filler.webp',
		width: 1000,
		height: 563
	},
	{
		title: 'Brutalist Ventures',
		caption: 'Website design, 2021',
		href: 'https://brutalist.vc',
		img: '/work/brutalist.webp',
		width: 1000,
		height: 563
	},
	{
		title: 'Lolli',
		caption: 'Animated promo video, 2020 (as seen on CNN)',
		href: 'https://www.youtube.com/watch?v=vbfSHygQ4uE',
		img: '/work/lolli.webp',
		width: 1000,
		height: 563
	},
	{
		title: 'Zoomer Company',
		caption: 'Logo reveal video, 2020',
		href: 'https://www.youtube.com/watch?v=bE9aU0BRJiM',
		img: '/work/zoomer.webp',
		width: 480,
		height: 360
	}
];

export const INVESTMENTS = [
	{ name: 'Guild', href: 'https://guild.xyz', description: 'Access control protocol for Web 3' },
	{
		name: 'Arterial',
		href: 'https://www.arterial.design',
		description: 'Simulation for the future of cities'
	},
	{
		name: 'Pipeline',
		href: 'https://withpipeline.com',
		description: 'AI Linkedin outreach for startups & sales teams'
	},
	{
		name: 'Vanoma',
		href: 'https://vanoma.com',
		description: 'One-click industry research for beauty brands'
	}
] as const;

export const PAGE_LASTMOD = {
	home: '2026-12-18',
	blog: '2025-10-12',
	links: '2026-06-13',
	privacy: '2026-12-18',
	strangersPrivacy: '2026-06-20'
} as const;

export const DISCOVERY_LINK_HEADER = [
	'</llms.txt>; rel="describedby"; type="text/markdown"; title="Site index for LLMs"',
	'</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
	'</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"',
	'</sitemap.xml>; rel="sitemap"; type="application/xml"',
	'</feed.xml>; rel="alternate"; type="application/rss+xml"; title="Wilson Hobbs - Blog"',
	'</feed.json>; rel="alternate"; type="application/feed+json"; title="Wilson Hobbs - Blog (JSON Feed)"'
].join(', ');

export const PERSON_JSON_LD = {
	'@type': 'Person',
	'@id': `${SITE_URL}/#person`,
	name: AUTHOR.name,
	url: `${SITE_URL}/`,
	email: `mailto:${AUTHOR.email}`,
	description: SITE_DESCRIPTION,
	homeLocation: {
		'@type': 'Place',
		name: AUTHOR.location
	},
	sameAs: [...AUTHOR.sameAs]
} as const;

export const WEBSITE_JSON_LD = {
	'@type': 'WebSite',
	'@id': `${SITE_URL}/#website`,
	url: `${SITE_URL}/`,
	name: SITE_NAME,
	description: SITE_DESCRIPTION,
	inLanguage: 'en-US',
	publisher: { '@id': `${SITE_URL}/#person` }
} as const;

export interface BreadcrumbItem {
	name: string;
	href?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, idx) => ({
			'@type': 'ListItem',
			position: idx + 1,
			name: item.name,
			...(item.href ? { item: `${SITE_URL}${item.href}` } : {})
		}))
	};
}
