import { useRouter } from 'next/router';

// All UI copy that isn't served by WordPress. Menu labels come from WP in
// English. The header menu is fixed (see Header.js), so its labels live here.
const COPY = {
	en: {
		cv: '/Constantin-Saguin-Senior-Dev-CV-EN.pdf',
		nav: { home: 'Home', engineering: 'Engineering', contact: 'Contact' },
		hero: {
			title: ['Senior ', 'Web', ' Engineer'],
			// One plain paragraph: SplitLines finds the real line breaks at render time.
			intro:
				"Founder of WolfThemes, I've been building commercial WordPress products shipped over 36,000 times worldwide. Today, I create fast, beautiful websites that are simple to manage and built to last.",
			shuffle: 'websites',
			stats: ['Professional experience', 'Licenses shipped', 'Average rating (1,700+ reviews)'],
			pro: 'For teams & recruiters',
		},
		about: {
			eyebrow: '~/about',
			headline:
				'From scaling modern infrastructures to engineering smooth interactive experiences, I build modern websites designed for longevity and performance.',
			lead: 'I build robust WordPress products that solve real business needs and deliver lasting value. My work goes beyond clean interfaces — it combines thoughtful engineering, performance, and usability to create websites people enjoy using.',
			support:
				"It all started in the late 2000s, designing MySpace profiles for bands. Fifteen years and hundreds of projects later, I'm still just as excited about building things for the web. I especially enjoy working with musicians, labels, artists, organizations and independent businesses. Outside of code, you'll usually find me with my family, riding my motorcycle, hiking, or simply enjoying the outdoors.",
		},
		playground: {
			title: 'From architecture to frontend.',
			columns: ['Architecture & Backend', 'Infrastructure & DevOps', 'Frontend & Interaction'],
			items: [
				[
					'Headless WordPress (Faust / Next.js)',
					'WPGraphQL, REST API',
					'OOP / PSR-4',
					'Composer',
					'WP-CLI',
					'Multisite',
				],
				[
					'Linux / nginx',
					'Docker, WP-Env',
					'Bedrock',
					'CI/CD (GitHub Actions)',
					'DigitalOcean, Vercel',
					'CDN',
				],
				[
					'React / Next.js',
					'Gutenberg / FSE',
					'SCSS / CSS3',
					'Scroll-driven animation (GSAP)',
					'Performance / Core Web Vitals',
					'AI-assisted workflow (Claude Code)',
				],
			],
		},
		contact: {
			title: "Let's build something worth shipping.",
			lead: 'A new site, a rebuild or a senior remote role: tell me what you need. Based in France (CEST), working across EU and US time zones.',
			cta: 'Get in touch',
		},
		engineering: {
			seo: {
				title: 'Senior WordPress Engineer, Remote | Constantin Saguin',
				description:
					'Senior WordPress / Next.js engineer open to remote roles and contract work. 15 years, WolfThemes founder, 36,000+ ThemeForest licenses. Stack, standards, CV.',
			},
			hero: {
				eyebrow: '~/engineering',
				title: ['Senior engineer', 'for your team.'],
				lead: 'Founder of WolfThemes. 15 years of production WordPress, now focused on headless and performance-critical builds, with an AI-assisted workflow (Claude Code). Available for senior remote roles and technical reinforcement.',
				cta: 'Download CV',
				contact: 'Discuss a role',
				topic: 'Hiring',
			},
			stats: ['Professional experience', 'Licenses shipped', 'Average rating (1,700+ reviews)'],
			availability: {
				status: 'Open to new roles',
				rows: [
					['Mode', 'Remote'],
					['Time zone', 'CEST · EU & US'],
					['Engagement', 'Contract or full-time'],
					['Focus', 'Front-leaning full-stack'],
				],
			},
			principles: {
				eyebrow: '~/standards',
				title: 'How I build.',
				items: [
					[
						'Architecture',
						'OOP / PSR-4, Composer, WP-CLI, Bedrock-style structure. Code your next developer can maintain.',
					],
					[
						'Performance',
						'Core Web Vitals are part of the build, measured before and after, not an afterthought.',
					],
					[
						'Delivery',
						'CI/CD with GitHub Actions, Docker / WP-Env locally, previews on Vercel, documented handover.',
					],
					[
						'AI-assisted workflow',
						'Claude Code every day, under written specs and a separate review pass. I own the architecture and the standards; the agent does the legwork.',
					],
					[
						'Product experience',
						'Commercial WordPress products shipped 36,000+ times and rated 4.5/5 across 1,700+ reviews: support, updates and compatibility at scale.',
					],
				],
			},
			architecture: {
				eyebrow: '~/case-in-point',
				title: 'This site is the example.',
				flow: [
					['WordPress', 'Content & editor'],
					['WPGraphQL', 'Typed API'],
					['Next.js + Faust.js', 'React frontend'],
					['Vercel', 'Edge delivery'],
				],
				text: 'A Next.js frontend (Faust.js) on Vercel, a headless WordPress backend over WPGraphQL, Apollo cache typed from the generated schema, hand-rolled animation and a WebGL background. Editors keep WordPress; visitors get a fast static-first frontend.',
			},
			final: {
				title: "Let's talk about your team.",
				lead: 'Send a few lines about the role or the project. I reply within one business day.',
				cta: 'Get in touch',
			},
		},
		gallery: 'Selected work',
		viewProject: 'View project',
		footer: 'Powered by Headless WordPress.',
		work: { eyebrow: '~/work', title: 'Recent work.' },
		contactPage: {
			seo: {
				title: 'Contact & Free Quote | Constantin Saguin',
				description:
					'Tell me about your WordPress project or role and get a written reply within one business day. Freelance quotes and senior remote opportunities.',
			},
			eyebrow: '~/contact',
			title: 'Tell me about your project.',
			lead: 'A few lines are enough. I reply within one business day.',
			labels: {
				name: 'Name',
				email: 'Email',
				topic: 'About',
				budget: 'Budget',
				message: 'Your project',
				messageTeam: 'The role or collaboration',
				audience: 'I am looking for',
				company: 'Company / agency (optional)',
			},
			audiences: {
				client: 'A website for my business',
				team: 'A senior engineer (role or collaboration)',
			},
			budgets: ['Not sure yet', 'Under $2,000', '$2,000 – $5,000', '$5,000 – $10,000', '$10,000+'],
			submit: 'Send message',
			sending: 'Sending…',
			preferEmail: 'Prefer email?',
			success: 'Thanks! Your message is on its way. I will reply within one business day.',
			error: 'Something went wrong. Please email me directly at',
			defaultTopic: 'Project inquiry',
		},
		seo: {
			title: 'Senior WordPress Developer & Engineer | Constantin Saguin',
			description:
				'Senior WordPress developer, 15 years in. Founder of WolfThemes: 36,000+ licenses on ThemeForest. Custom websites for clients, senior remote roles for teams.',
			jobTitle: 'Senior WordPress Engineer',
			about:
				'Senior WordPress engineer with 15 years of experience. Founder of WolfThemes, 36,000+ licenses sold on ThemeForest.',
			locale: 'en_US',
		},
	},
	fr: {
		cv: '/Constantin-Saguin-Senior-Dev-CV-FR.pdf',
		nav: { home: 'Accueil', engineering: 'Ingénierie', contact: 'Contact' },
		hero: {
			title: ['Ingénieur ', 'Web', ' Senior'],
			intro:
				"Fondateur de WolfThemes, je développe des produits WordPress commerciaux livrés à plus de 36 000 exemplaires dans le monde. Aujourd'hui, je crée des sites web rapides et soignés, simples à gérer et conçus pour durer.",
			shuffle: 'sites web',
			stats: ["Années d'expérience", 'Licences livrées', 'Note moyenne (1 700+ avis)'],
			pro: 'Équipes & recruteurs',
		},
		about: {
			eyebrow: '~/à-propos',
			headline:
				"De la mise à l'échelle d'infrastructures modernes à l'ingénierie d'expériences interactives fluides, je construis des sites web modernes pensés pour la durabilité et la performance.",
			lead: 'Je construis des produits WordPress robustes qui répondent à de vrais besoins métier et apportent une valeur durable. Mon travail va au-delà des interfaces soignées : il allie ingénierie réfléchie, performance et ergonomie pour créer des sites que les gens aiment utiliser.',
			support:
				"Tout a commencé à la fin des années 2000, en créant des profils MySpace pour des groupes. Quinze ans et des centaines de projets plus tard, je suis toujours aussi enthousiaste à l'idée de construire des choses pour le web. J'aime particulièrement travailler avec des musiciens, des labels, des artistes, des associations et des entreprises indépendantes. En dehors du code, vous me trouverez le plus souvent avec ma famille, sur ma moto, en randonnée, ou simplement dehors dans la nature.",
		},
		playground: {
			title: "De l'architecture au frontend.",
			columns: ['Architecture & Backend', 'Infrastructure & DevOps', 'Frontend & Interaction'],
			items: [
				[
					'WordPress headless (Faust / Next.js)',
					'WPGraphQL, API REST',
					'POO / PSR-4',
					'Composer',
					'WP-CLI',
					'Multisite',
				],
				[
					'Linux / nginx',
					'Docker, WP-Env',
					'Bedrock',
					'CI/CD (GitHub Actions)',
					'DigitalOcean, Vercel',
					'CDN',
				],
				[
					'React / Next.js',
					'Gutenberg / FSE',
					'SCSS / CSS3',
					'Animation au scroll (GSAP)',
					'Performance / Core Web Vitals',
					'Workflow assisté par IA (Claude Code)',
				],
			],
		},
		contact: {
			title: 'Construisons quelque chose qui mérite d’être livré.',
			lead: "Un nouveau site, une refonte ou un poste senior en télétravail : dites-moi ce dont vous avez besoin. Basé en France (CEST), je travaille avec l'Europe et les États-Unis.",
			cta: 'Me contacter',
		},
		engineering: {
			seo: {
				title: 'Ingénieur WordPress senior, télétravail | Constantin Saguin',
				description:
					'Ingénieur WordPress / Next.js senior ouvert aux postes en télétravail et missions. 15 ans, fondateur de WolfThemes, 36 000+ licences ThemeForest. Stack, standards, CV.',
			},
			hero: {
				eyebrow: '~/ingénierie',
				title: ['Ingénieur senior', 'pour votre équipe.'],
				lead: "Fondateur de WolfThemes. 15 ans de WordPress en production, aujourd'hui centré sur le headless et les projets où la performance compte, avec un workflow assisté par IA (Claude Code). Disponible pour des postes seniors en télétravail et du renfort technique.",
				cta: 'Télécharger le CV',
				contact: 'Discuter d’un poste',
				topic: 'Recrutement',
			},
			stats: ["Années d'expérience", 'Licences livrées', 'Note moyenne (1 700+ avis)'],
			availability: {
				status: 'Ouvert aux opportunités',
				rows: [
					['Mode', 'Télétravail'],
					['Fuseau', 'CEST · UE & US'],
					['Contrat', 'Mission ou CDI'],
					['Profil', 'Full-stack orienté front'],
				],
			},
			principles: {
				eyebrow: '~/standards',
				title: 'Ma façon de construire.',
				items: [
					[
						'Architecture',
						'POO / PSR-4, Composer, WP-CLI, structure type Bedrock. Du code que votre prochain développeur pourra maintenir.',
					],
					[
						'Performance',
						'Les Core Web Vitals font partie du développement, mesurés avant et après, pas une retouche finale.',
					],
					[
						'Livraison',
						'CI/CD avec GitHub Actions, Docker / WP-Env en local, prévisualisations sur Vercel, passation documentée.',
					],
					[
						'Workflow assisté par IA',
						"Claude Code au quotidien, sur spécifications écrites et avec une relecture séparée. Je garde la main sur l'architecture et les standards ; l'agent fait le gros du travail.",
					],
					[
						'Expérience produit',
						'Produits WordPress commerciaux livrés à plus de 36 000 exemplaires, notés 4,5/5 sur plus de 1 700 avis : support, mises à jour et compatibilité à grande échelle.',
					],
				],
			},
			architecture: {
				eyebrow: '~/exemple',
				title: 'Ce site en est l’exemple.',
				flow: [
					['WordPress', 'Contenu et éditeur'],
					['WPGraphQL', 'API typée'],
					['Next.js + Faust.js', 'Frontend React'],
					['Vercel', 'Diffusion en edge'],
				],
				text: "Un frontend Next.js (Faust.js) sur Vercel, un backend WordPress headless via WPGraphQL, un cache Apollo typé depuis le schéma généré, des animations sur mesure et un fond WebGL. Les éditeurs gardent WordPress ; les visiteurs profitent d'un frontend rapide.",
			},
			final: {
				title: 'Parlons de votre équipe.',
				lead: 'Envoyez quelques lignes sur le poste ou le projet. Je réponds sous un jour ouvré.',
				cta: 'Me contacter',
			},
		},
		gallery: 'Sélection de projets',
		viewProject: 'Voir le projet',
		footer: 'Propulsé par WordPress headless.',
		work: {
			eyebrow: '~/réalisations',
			title: 'Réalisations récentes.',
		},
		contactPage: {
			seo: {
				title: 'Contact et devis gratuit | Constantin Saguin',
				description:
					'Parlez-moi de votre projet WordPress ou du poste et recevez une réponse écrite sous un jour ouvré. Devis freelance et opportunités seniors en télétravail.',
			},
			eyebrow: '~/contact',
			title: 'Parlez-moi de votre projet.',
			lead: 'Quelques lignes suffisent. Je réponds sous un jour ouvré.',
			labels: {
				name: 'Nom',
				email: 'Email',
				topic: 'Sujet',
				budget: 'Budget',
				message: 'Votre projet',
				messageTeam: 'Le poste ou la collaboration',
				audience: 'Je recherche',
				company: 'Entreprise / agence (facultatif)',
			},
			audiences: {
				client: 'Un site pour mon activité',
				team: 'Un ingénieur senior (poste ou collaboration)',
			},
			budgets: [
				'Je ne sais pas encore',
				'Moins de 1 800 €',
				'1 800 – 4 500 €',
				'4 500 – 9 000 €',
				'9 000 €+',
			],
			submit: 'Envoyer',
			sending: 'Envoi…',
			preferEmail: 'Vous préférez un email ?',
			success: 'Merci ! Votre message est parti. Je réponds sous un jour ouvré.',
			error: "Une erreur s'est produite. Écrivez-moi directement à",
			defaultTopic: 'Demande de projet',
		},
		seo: {
			title: 'Développeur WordPress senior | Constantin Saguin',
			description:
				"Développeur WordPress senior, 15 ans d'expérience. Fondateur de WolfThemes : 36 000+ licences ThemeForest. Sites sur mesure, postes seniors en télétravail.",
			jobTitle: 'Ingénieur WordPress senior',
			about:
				"Ingénieur WordPress senior avec 15 ans d'expérience. Fondateur de WolfThemes, 36 000+ licences vendues sur ThemeForest.",
			locale: 'fr_FR',
		},
	},
};

export function useCopy() {
	const { locale } = useRouter();
	return COPY[locale] ?? COPY.en;
}
