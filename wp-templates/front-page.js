import { useQuery, gql } from '@apollo/client';
import * as MENUS from '../constants/menus';
import { BlogInfoFragment } from '../fragments/GeneralSettings';
import {
	Header,
	Footer,
	Main,
	NavigationMenu,
	HomeHero,
	ResumeExperience,
	Playground,
	CaseStudies,
	Statement,
	Contact,
	SEO,
} from '../components';

export default function Component() {
	const { data } = useQuery(Component.query, { variables: Component.variables() });

	const siteTitle = data?.generalSettings?.title;
	const footerMenu = data?.footerMenuItems?.nodes ?? [];

	return (
		<>
			{/* Home uses the site-level SEO defaults so the title/description match
			    the canonical resume metadata rather than the bare WP site title. */}
			<SEO />
			<Header title={siteTitle} />
			<Main>
				<HomeHero />
				<ResumeExperience />
				<Playground />
				<CaseStudies />
				<Statement />
				<Contact />
			</Main>
			<Footer title={siteTitle} menuItems={footerMenu} />
		</>
	);
}

Component.query = gql`
	${BlogInfoFragment}
	${NavigationMenu.fragments.entry}
	query GetPageData($footerLocation: MenuLocationEnum) {
		generalSettings {
			...BlogInfoFragment
		}
		footerMenuItems: menuItems(where: { location: $footerLocation }) {
			nodes {
				...NavigationMenuItemFragment
			}
		}
	}
`;

Component.variables = () => ({ footerLocation: MENUS.FOOTER_LOCATION });
