// The bar at the top with a tab for every page, and the line at the bottom.
import {element} from './element.js';

export const buildHeader = (site, pages) => element('header', {}, element('div', {},
	element('a', {class: 'name', href: `#${pages[0].id}`}, element('img', {src: `images/${site.icon}`, alt: ''}), site.name),
	element('nav', {'aria-label': 'Pages'}, pages.map(page => element('a', {href: `#${page.id}`}, page.tab)))));

export const buildFooter = site => element('footer', {}, site.footer);
