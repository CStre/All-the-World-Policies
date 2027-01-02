// One page: its opening, then its sections. Each section has a look, see sections.js. Without one it is made of cards.
import {element, paragraphs, words, writeButton} from './element.js';
import {buildCard} from './card.js';
import {LOOKS, shown} from './sections.js';

export const buildPage = page => element('article', {id: page.id}, page.cover ? cover(page) : opening(page), page.sections.map(section =>
	section.look ? LOOKS[section.look](section) : element('section', {class: 'cards'},
		section.title && element('h2', {}, section.title),
		section.note && element('p', {class: 'small'}, words(section.note)),
		section.cards.map(card => buildCard(card, section.title ? 'h3' : 'h2')))));

const opening = page => element('div', {class: 'opening'}, element('div', {}, element('h1', {}, page.title), paragraphs(page.text), writeButton(page.button)));

const cover = page => element('div', {class: 'hold', style: '--screens:1.7'}, element('div', {class: 'scene cover'}, shown(page.cover, true),
	element('div', {}, element('h1', {}, page.title), paragraphs(page.text))));
