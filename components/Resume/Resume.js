import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import classNames from 'classnames/bind';
import styles from './Resume.module.scss';
import { onScrollFrame } from '../../lib/scroll';
import COPY from './copy';

let cx = classNames.bind(styles);

const useResume = () => {
	const { locale } = useRouter();
	return COPY[locale] ?? COPY.en;
};

// Must match .job::before in the SCSS (top 6px + half of its 11px height).
const DOT_Y = 11.5;

const clamp = (v) => Math.min(Math.max(v, 0), 1);

// Experience timeline. As the page scrolls, a progress var (--p, 0..1) drives
// the rail fill and the travelling dot; each job lights up once the dot passes it.
export function ResumeExperience() {
	const c = useResume();
	const listRef = useRef(null);

	useEffect(() => {
		const list = listRef.current;
		if (!list) return undefined;
		const jobs = Array.from(list.children);
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const update = () => {
			// The dot travels from the first stop to the last one (DOT_Y = dot centre in a job).
			const y0 = jobs[0].offsetTop + DOT_Y;
			const len = jobs[jobs.length - 1].offsetTop + DOT_Y - y0;
			const rect = list.getBoundingClientRect();
			// Progress follows a line ~55% down the viewport.
			const p = reduced ? 1 : clamp((window.innerHeight * 0.55 - rect.top - y0) / len);
			list.style.setProperty('--y0', `${y0}px`);
			list.style.setProperty('--len', `${len}px`);
			list.style.setProperty('--p', p);
			jobs.forEach((job) =>
				job.classList.toggle(styles.reached, job.offsetTop + DOT_Y <= y0 + p * len + 1)
			);
		};
		update();
		window.addEventListener('resize', update);
		const unsubscribe = onScrollFrame(update);
		return () => {
			window.removeEventListener('resize', update);
			unsubscribe();
		};
	}, []);

	return (
		<section id="parcours" className={cx('component', 'section')}>
			<h2 className={cx('h2')}>{c.parcours.title}</h2>
			<ol ref={listRef} className={cx('timeline')}>
				{c.parcours.items.map((item) => (
					<li key={item.when} className={cx('job')}>
						<span className={cx('when')}>{item.when}</span>
						<div>
							<h3 className={cx('role')}>
								{item.role}, <span>{item.org}</span>
							</h3>
							<ul className={cx('points')}>
								{item.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
						</div>
					</li>
				))}
				<li className={cx('job', 'start')}>
					<span />
					<p>{c.parcours.start}</p>
				</li>
			</ol>
		</section>
	);
}
