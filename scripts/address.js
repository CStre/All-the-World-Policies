// Shows the page that the address asks for, such as #privacy, and the first one otherwise.
import {closeContact} from './parts/contact.js';
import {moveScenes} from './flights/motion.js';

export const followAddress = (site, pages) => {
	const show = () => {
		const asked = location.hash.slice(1), found = pages.find(page => page.id === asked);
		if (!found && asked) return document.querySelector('article.on') || open(pages[0]);
		open(found ?? pages[0]);
	};
	const open = page => {
		closeContact();
		for (const article of document.querySelectorAll('main>article')) article.classList.toggle('on', article.id === page.id);
		for (const tab of document.querySelectorAll('nav a'))
			tab.hash === `#${page.id}` ? tab.setAttribute('aria-current', 'page') : tab.removeAttribute('aria-current');
		document.title = page === pages[0] ? site.name : `${page.tab} – ${site.name}`;
		scrollTo({top: 0, behavior: 'instant'});
		moveScenes();
	};
	// Screen readers go on reading at the top of the new page.
	addEventListener('hashchange', () => { show(); document.querySelector('main').focus({preventScroll: true}); });
	show();
};
