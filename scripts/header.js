// The bar at the top, which looks like the one in the game, and the end of the page.
import {element} from './element.js';

export const buildHeader = (site, pages) => {
	const tabs = element('nav', {id: 'tabs', 'aria-label': 'Pages'}, pages.map(page => element('a', {href: `#${page.id}`}, page.tab)));
	const menu = element('button', {class: 'menu', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'tabs'}, 'Menu');
	const open = yes => { tabs.classList.toggle('open', yes); menu.setAttribute('aria-expanded', yes); };
	menu.addEventListener('click', () => open(!tabs.classList.contains('open')));
	tabs.addEventListener('click', () => open(false));
	addEventListener('keydown', event => { if (event.key === 'Escape' && tabs.classList.contains('open')) { open(false); menu.focus(); } });
	return element('header', {}, element('div', {},
		element('a', {class: 'name', href: `#${pages[0].id}`}, element('img', {src: `images/${site.icon}`, alt: ''}), site.name), menu, tabs));
};

export const buildFooter = (site, pages) => element('footer', {}, element('div', {},
	element('p', {class: 'lettering'}, site.name),
	element('ul', {}, pages.map(page => element('li', {}, element('a', {href: `#${page.id}`}, page.tab)))),
	element('p', {}, site.footer), element('p', {class: 'small'}, site.notice)));
