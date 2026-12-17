import { useEffect, useState } from 'react';
import classNames from 'classnames/bind';
import Link from 'next/link';
import { Container, NavigationMenu, SkipNavigationLink } from '../../components';
import { onScrollFrame, scrollTo } from '../../lib/scroll';
import { useRouter } from 'next/router';
import COPY from '../Resume/copy';
import styles from './Header.module.scss';

let cx = classNames.bind(styles);

// One-page anchors (prefixed with / so they also work from non-home pages).
const NAV = [
	{ key: 'parcours', path: '/#parcours' },
	{ key: 'skills', path: '/#playground' },
	{ key: 'work', path: '/#case-studies' },
	{ key: 'about', path: '/#about' },
	{ key: 'contact', path: '/#contact' },
];

export default function Header({ title = 'Headless by WP Engine' }) {
	const [isNavShown, setIsNavShown] = useState(false);
	// Always-visible sticky menu (one-page navigation); gains a blurred backdrop once scrolled.
	const [stuck, setStuck] = useState(false);

	useEffect(() => onScrollFrame((y) => setStuck(y >= 80)), []);
	const { locale, asPath, pathname } = useRouter();

	// On the one-pager, glide to the section instead of letting the browser jump:
	// an instant jump skips past the reveal animations and makes them flash.
	const handleNavClick = (item, event) => {
		setIsNavShown(false);
		const id = item.path?.split('#')[1];
		const target = id && pathname === '/' ? document.getElementById(id) : null;
		if (!target) return;
		event.preventDefault();
		scrollTo(target, { duration: 1.2 });
		window.history.pushState(null, '', `#${id}`);
	};
	const nav = (COPY[locale] ?? COPY.en).nav;
	const other = locale === 'fr' ? 'en' : 'fr';
	const items = NAV.map((item) => ({
		...item,
		id: item.key,
		label: nav[item.key],
		parentId: null,
		target: null,
		cssClasses: [],
		__typename: 'MenuItem',
		menu: { node: { name: 'Primary' } },
	}));

	return (
		<header className={cx('component', { stuck })}>
			<SkipNavigationLink />
			<Container>
				<div className={cx('navbar')}>
					<div className={cx('brand')}>
						<Link legacyBehavior href="/">
							<a className={cx('title')}>{title}</a>
						</Link>
					</div>
					<button
						type="button"
						className={cx('nav-toggle')}
						onClick={() => setIsNavShown(!isNavShown)}
						aria-label="Toggle navigation"
						aria-controls={cx('primary-navigation')}
						aria-expanded={isNavShown}
					>
						☰
					</button>
					<NavigationMenu
						className={cx(['primary-navigation', isNavShown ? 'show' : undefined])}
						menuItems={items}
						onItemClick={handleNavClick}
					/>
					{/* NEXT_LOCALE records the explicit choice so geo redirect (proxy.js) stops overriding it. */}
					<Link
						href={asPath.split('#')[0]}
						locale={other}
						className={cx('lang')}
						hrefLang={other}
						onClick={() => {
							document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
						}}
					>
						<span className={cx({ current: locale !== 'fr' })}>EN</span> |{' '}
						<span className={cx({ current: locale === 'fr' })}>FR</span>
					</Link>
				</div>
			</Container>
		</header>
	);
}
