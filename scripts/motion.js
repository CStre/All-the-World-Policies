// What moves while someone scrolls. Nothing does for people who ask their computer for less motion.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (!calm) document.documentElement.classList.add('moves');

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

/** The flight from the whole world down to a street: each picture grows toward a place in it, and the next one appears there. */
const fly = zoom => {
	const box = zoom.getBoundingClientRect();
	if (box.bottom < 0 || box.top > innerHeight || !box.width) return;
	const stops = [...zoom.querySelectorAll('figure')], last = stops.length - 1;
	const at = between(-box.top, 0, box.height - innerHeight) * (last + 0.6);
	stops.forEach((stop, i) => {
		const [x, y] = stop.dataset.toward.split(' '), picture = stop.firstChild, words = stop.lastChild;
		const seen = i === 0 ? 1 : between(at, i - 0.35, i - 0.05), left = i === last ? 1 : 1 - between(at, i + 0.55, i + 0.75);
		picture.style.transformOrigin = `${x}% ${y}%`;
		picture.style.transform = `scale(${1 + (i === last ? 0.12 * between(at, i - 0.35, i + 0.6) : 2.2 * between(at, i - 0.1, i + 1) ** 2)})`;
		picture.style.opacity = seen;
		words.style.opacity = Math.min(i === 0 ? 1 : between(at, i - 0.2, i), left);
	});
};

let waiting = false;

export const moveScenes = () => {
	if (calm || waiting) return;
	waiting = true;
	requestAnimationFrame(() => {
		waiting = false;
		document.querySelectorAll('.zoom').forEach(fly);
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
