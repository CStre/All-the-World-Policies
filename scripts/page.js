// One page: its large title, then sections of cards.
import {element, paragraphs, picture, words, writeButton} from './element.js';
import {buildCard} from './card.js';

export const buildPage = page => element('article', {id: page.id},
	element('div', {class: 'hero'}, picture(page.image), element('h1', {}, page.title), paragraphs(page.text), writeButton(page.button)),
	element('div', {class: 'cards'}, page.sections.map(section => [
		section.title && element('h2', {}, section.title),
		section.note && element('p', {class: 'small'}, words(section.note)),
		section.cards.map(buildCard)])));
