// The floating bar at the top, the menu at the side for small screens, and the end of the page.
import {element, openDialog} from '../element.js';
import {follow} from './thumb.js';

const LINES = 'M4 7.5h16M4 12h16M4 16.5h16', CROSS = 'M6 6l12 12M18 6L6 18';

const roundButton = (looks, label, shape) => {
	const made = element('button', {class: `round ${looks}`, type: 'button', 'aria-label': label});
	made.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${shape}"/></svg>`;
	return made;
};

const links = (pages, label) => element('nav', {'aria-label': label}, pages.map(page => element('a', {href: `#${page.id}`}, page.tab)));

const name = (site, pages) => element('a', {class: 'name', href: `#${pages[0].id}`},
	element('img', {src: `images/${site.icon}`, alt: ''}), site.name);

/** The bar, and the menu that its button opens. The browser keeps the keyboard inside the menu, and Escape closes it. */
export const buildHeader = (site, pages) => {
	const menu = roundButton('menu', 'Menu', LINES), shut = roundButton('shut', 'Close', CROSS);
	const side = element('dialog', {class: 'side glass', tabindex: -1, 'aria-label': 'Menu'},
		element('div', {class: 'top'}, name(site, pages), shut), links(pages, 'Pages in the menu'));
	menu.setAttribute('aria-haspopup', 'dialog');
	menu.addEventListener('click', () => openDialog(side));
	// A click on a page, on the cross or beside the menu closes it.
	side.addEventListener('click', event => {
		const beside = event.target === side && event.clientX < side.offsetLeft;
		if (beside || event.target.closest('a,.shut')) side.close();
	});
	matchMedia('(min-width:961px)').addEventListener('change', () => side.close());
	const tabs = links(pages, 'Pages'), bar = element('div', {class: 'bar glass'}, name(site, pages), tabs, menu);
	follow(tabs);
	bar.addEventListener('pointermove', event => {
		const box = bar.getBoundingClientRect();
		bar.style.setProperty('--x', `${event.clientX - box.left}px`);
		bar.style.setProperty('--y', `${event.clientY - box.top}px`);
	});
	return [element('header', {}, bar), side];
};

export const buildFooter = (site, pages) => element('footer', {}, element('div', {},
	element('p', {class: 'lettering'}, site.name),
	element('ul', {}, pages.map(page => element('li', {}, element('a', {href: `#${page.id}`}, page.tab)))),
	element('p', {}, site.footer), element('p', {class: 'small'}, site.notice)));
