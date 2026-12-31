// The large sections of the first page.
import {element, paragraphs, picture} from './element.js';
import {buildCard} from './card.js';

/** A picture from edge to edge, with words on it. */
const scene = section => element('section', {class: 'scene'}, picture(section.image),
	element('div', {class: 'arrives'}, element('h2', {}, section.title), paragraphs(section.text)));

/** Pictures that lie on top of each other. Scrolling flies from one into the next, see motion.js. */
const zoom = section => element('section', {class: 'zoom', style: `--stops:${section.stops.length}`}, element('div', {class: 'view'},
	element('h2', {}, section.title),
	section.stops.map(stop => element('figure', {'data-toward': stop.toward.join(' ')}, picture(stop.image), element('figcaption', {}, stop.text)))));

/** Words, a picture of the game, and cards below. */
const choice = section => element('section', {class: 'choice'},
	element('div', {class: 'arrives'}, element('h2', {}, section.title), paragraphs(section.text)),
	element('div', {class: 'screen arrives'}, picture(section.image)),
	element('div', {class: 'pair'}, section.cards.map(card => buildCard(card))));

const facts = section => element('section', {class: 'facts'}, element('dl', {},
	section.facts.map(fact => element('div', {class: 'arrives'}, element('dt', {}, fact.text), element('dd', {}, fact.number)))));

const end = section => element('section', {class: 'end'}, picture(section.image), element('h2', {}, section.title), paragraphs(section.text));

export const LOOKS = {scene, zoom, choice, facts, end};
