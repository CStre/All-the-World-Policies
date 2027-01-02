// What moves while someone scrolls. Nothing does on a calm page, see calm.js.
import {calm} from './calm.js';
import {isNear, showFlight} from './flights.js';

/** Words and cards rise into place the first time they come into sight. */
export const watchArrivals = () => {
	if (calm) return;
	const watcher = new IntersectionObserver(changes => {
		changes.filter(change => change.isIntersecting).forEach(({target}, i) => {
			target.style.setProperty('--late', `${Math.min(i, 3) * 0.09}s`);
			target.classList.remove('wait');
			watcher.unobserve(target);
		});
	}, {rootMargin: '0px 0px -6% 0px'});
	for (const one of document.querySelectorAll('.arrives,.card')) {
		one.classList.add('arrives', 'wait');
		watcher.observe(one);
	}
};

const between = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));

/** How far a flight is: one that holds the page goes on while it does, and any other one as long as it crosses the window. */
const partOf = (film, box) => {
	const hold = film.closest('.hold');
	if (!hold) return between(-box.top, -innerHeight, box.height);
	const {top, height} = hold.getBoundingClientRect();
	return between(-top, 0, height - innerHeight);
};

/** Each text of a flight shows from its own moment until shortly before the next one. */
const showWords = (hold, part) => {
	const all = [...hold.querySelectorAll('[data-at]')], at = all.map(one => Number(one.dataset.at));
	all.forEach((one, i) => {
		const comes = i === 0 ? 1 : between(part, at[i] - 0.05, at[i]), goes = i === all.length - 1 ? 0 : between(part, at[i + 1] - 0.1, at[i + 1] - 0.05);
		one.style.opacity = Math.min(comes, 1 - goes);
	});
};

const fly = film => {
	const box = film.getBoundingClientRect();
	if (!isNear(box)) return;
	const part = partOf(film, box);
	showFlight(film, part);
	if (film.closest('.hold')) showWords(film.closest('.hold'), part);
};

let waiting = false;

export const moveScenes = () => {
	if (calm || waiting) return;
	waiting = true;
	requestAnimationFrame(() => {
		waiting = false;
		document.querySelectorAll('article.on .film').forEach(fly);
		// Pictures drift a little slower than the page.
		for (const photo of document.querySelectorAll('article.on .scene>img')) {
			const box = photo.parentNode.getBoundingClientRect();
			if (box.bottom > 0 && box.top < innerHeight) photo.style.transform = `translateY(${((box.top + box.height / 2) / innerHeight - 0.5) * -7}%)`;
		}
	});
};

export const watchScenes = () => {
	addEventListener('scroll', moveScenes, {passive: true});
	addEventListener('resize', moveScenes);
};
