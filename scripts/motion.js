// What moves while someone scrolls. Nothing does for people who ask their computer for less motion.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/** Cards rise into place the first time they come into sight, one shortly after the other. */
export const watchCards = () => {
	if (calm) return;
	const watcher = new IntersectionObserver(changes => {
		changes.filter(change => change.isIntersecting).forEach(({target}, i) => {
			target.style.setProperty('--late', `${Math.min(i, 4) * 0.08}s`);
			target.classList.add('come');
			target.classList.remove('wait');
			watcher.unobserve(target);
		});
	}, {rootMargin: '0px 0px -8% 0px'});
	for (const card of document.querySelectorAll('.cards>*')) {
		card.classList.add('wait');
		watcher.observe(card);
	}
};

let waiting = false;

/** Pictures drift a little slower than the page. */
export const movePhotos = () => {
	if (calm || waiting) return;
	waiting = true;
	requestAnimationFrame(() => {
		waiting = false;
		for (const photo of document.querySelectorAll('.photo img')) {
			const card = photo.parentNode.getBoundingClientRect();
			if (card.width && card.bottom > 0 && card.top < innerHeight)
				photo.style.transform = `translateY(${((card.top + card.height / 2) / innerHeight - 0.5) * -5}%)`;
		}
	});
};

export const watchPhotos = () => {
	addEventListener('scroll', movePhotos, {passive: true});
	addEventListener('resize', movePhotos);
};
