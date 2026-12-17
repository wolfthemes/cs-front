// Resume page copy (EN/FR). Kept out of lib/i18n.js so the whole one-page CV
// reads top to bottom in one place.
export const LINKS = [
	['LinkedIn', 'https://www.linkedin.com/in/constantin-saguin/'],
	['GitHub', 'https://github.com/wolfthemes'],
	['npm', 'https://www.npmjs.com/~wolfthemes'], // ponytail: guessed URL, confirm
	['ThemeForest', 'https://themeforest.net/user/wolf-themes'],
	['Awwwards', 'https://www.awwwards.com/'], // ponytail: placeholder, add profile URL
];
export const CV = {
	en: '/Constantin-Saguin-Senior-Dev-CV-EN.pdf',
	fr: '/Constantin-Saguin-Senior-Dev-CV-FR.pdf',
};
export const EMAIL = 'constantin@saguin.com';

const COPY = {
	en: {
		nav: {
			parcours: 'Experience',
			skills: 'Skills',
			work: 'Work',
			about: 'About',
			contact: 'Contact',
		},
		hero: { cv: 'CV (PDF)' },
		parcours: {
			title: 'Experience',
			items: [
				{
					when: 'Recent projects',
					role: 'AI tools and automation',
					org: 'Personal projects and WolfThemes',
					points: [
						'Multi-agent customer support system built in Python.',
						'Prospecting automation tools connected to the OpenAI and Anthropic APIs.',
						'Claude Code and Codex built into my daily development work.',
					],
				},
				{
					when: '2011 – today',
					role: 'Founder and senior web developer',
					org: 'WolfThemes',
					points: [
						'40+ premium WordPress themes and plugins designed, built and maintained, for 36,000+ customers worldwide.',
						'Object-oriented PHP architecture and reusable components, interfaces modernised with React, Gutenberg and FSE.',
						'Linux/Nginx infrastructure for 40+ production sites, with automated deployments (GitHub Actions, Capistrano, Docker).',
					],
				},
				{
					when: '2009 – today',
					role: 'Full-stack web developer',
					org: 'Freelance',
					points: [
						'Custom PHP/React applications and WooCommerce sites for companies and agencies.',
						'Headless architectures with WordPress, WPGraphQL and Next.js.',
						"Themes published on the official WooCommerce marketplace, to Automattic's code standards.",
					],
				},
			],
			start: 'Starting point: self-taught training in web development and software engineering.',
		},
		contact: {
			title: 'Contact',
			note: 'Native French speaker, fluent English. Alsace, France.',
			cvFr: 'French CV',
			cvEn: 'English CV',
		},
	},
	fr: {
		nav: {
			parcours: 'Parcours',
			skills: 'Compétences',
			work: 'Réalisations',
			about: 'À propos',
			contact: 'Contact',
		},
		hero: { cv: 'CV en PDF' },
		parcours: {
			title: 'Parcours',
			items: [
				{
					when: 'Projets récents',
					role: 'Outils IA et automatisation',
					org: 'Projets personnels et WolfThemes',
					points: [
						'Système de support client multi-agent développé en Python.',
						"Outils d'automatisation de la prospection, connectés aux API OpenAI et Anthropic.",
						'Claude Code et Codex intégrés à mon travail de développement au quotidien.',
					],
				},
				{
					when: "2011 – aujourd'hui",
					role: 'Fondateur et développeur web senior',
					org: 'WolfThemes',
					points: [
						'Plus de 40 thèmes et plugins WordPress premium conçus, développés et maintenus, pour plus de 36 000 clients dans le monde.',
						'Architecture PHP objet et composants réutilisables, interfaces modernisées avec React, Gutenberg et FSE.',
						'Infrastructure Linux/Nginx de plus de 40 sites en production, avec déploiements automatisés (GitHub Actions, Capistrano, Docker).',
					],
				},
				{
					when: "2009 – aujourd'hui",
					role: 'Développeur web full-stack',
					org: 'Freelance',
					points: [
						'Applications PHP/React et sites WooCommerce sur mesure pour des entreprises et des agences.',
						'Architectures headless avec WordPress, WPGraphQL et Next.js.',
						"Thèmes publiés sur la marketplace officielle WooCommerce, selon les exigences de code d'Automattic.",
					],
				},
			],
			start:
				'Point de départ : formation autodidacte en développement web et ingénierie logicielle.',
		},
		contact: {
			title: 'Contact',
			note: 'Français natif, anglais courant. Alsace, France.',
			cvFr: 'CV français',
			cvEn: 'English CV',
		},
	},
};

export default COPY;
