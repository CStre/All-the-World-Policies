// What moves while someone scrolls. Nothing does on a calm page, see calm.js.
import {calm} from './calm.js';
import {isNear, restFlight, showFlight} from './film.js';

/** A flight first grows from a rounded box to the whole window. That takes so many heights of the window. */
const GROW = 0.6;
/** How long the box takes to catch up with the page, in milliseconds. */
const GROW_LATE = 70;
/** And its last picture stands for a moment before the page goes on. */
const STAND = 0.12;

/** Words and cards rise into place the first time they come into sight. */
export const watchArrivals = () => {
	if (calm) return;
	const watcher = new IntersectionObserver(changes => {
		changes.filter(change => change.isIntersecting).forEach(({target}, i) => {
			target.style.setProperty('--late', `${Math.min(i, 3) * 0.07}s`);
			target.classList.remove('wait');
			watcher.unobserve(target);
		});
	}, {rootMargin: '0px 0px -6% 0px'});
	for (const one of document.querySelectorAll('.arrives,.card,.feature')) {
		one.classList.add('arrives', 'wait');
		watcher.observe(one);
	}
};

const between = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)));

/** Each text of a flight shows from its own moment until shortly before the next one. The first one comes as the box has grown. */
const showWords = (hold, part, open) => {
	const all = [...hold.querySelectorAll('[data-at]')], at = all.map(one => Number(one.dataset.at));
	all.forEach((one, i) => {
		const comes = i === 0 ? between(open, 0.7, 1) : between(part, at[i] - 0.05, at[i]);
		const goes = i === all.length - 1 ? 0 : between(part, at[i + 1] - 0.1, at[i + 1] - 0.05);
		one.style.opacity = Math.min(comes, 1 - goes);
	});
};

/** How far a box has grown, a little later than the page, as fingers scroll in small jumps. */
const grow = (hold, goal) => {
	const now = performance.now(), before = hold.open ?? {part: goal, at: now};
	const time = Math.min(now - before.at, 34), left = goal - before.part;
	hold.open = {part: Math.abs(left) < 0.001 ? goal : before.part + left * (1 - Math.exp(-time / GROW_LATE)), at: now};
	if (hold.open.part !== goal) moveScenes();
	return hold.open.part;
};

const fly = film => {
	const box = film.getBoundingClientRect();
	if (!isNear(box)) return restFlight(film);
	const hold = film.closest('.hold');
	// A flight in a box of its own goes on as long as it crosses the window.
	if (!hold) return showFlight(film, between(-box.top, -innerHeight, box.height));
	const {top, height} = hold.getBoundingClientRect(), view = hold.firstElementChild.offsetHeight;
	const open = grow(hold, between(-top, 0, view * GROW)), part = between(-top, view * GROW, height - view * (1 + STAND));
	hold.style.setProperty('--open', open * open * (3 - 2 * open));
	showWords(hold, part, open);
	showFlight(film, part);
};

let waiting = false;

export const moveScenes = () => {
	if (calm || waiting) return;
	waiting = true;
	requestAnimationFrame(() => {
		waiting = false;
		document.querySelectorAll('article.on .film').forEach(fly);
	});
};

export const watchScenes = () => {
	addEventListener('scroll', moveScenes, {passive: true});
	addEventListener('resize', moveScenes);
};
