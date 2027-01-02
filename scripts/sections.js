// The large sections of the first page.
import {element, paragraphs, picture} from './element.js';
import {buildCard} from './card.js';
import {film, still} from './flights.js';
import {calm} from './calm.js';

/** A section shows a flight or a picture. */
export const shown = (section, now) => section.flight ? film(section.flight, now) : picture({...section.image, now});

/** A picture from edge to edge, with words on it. */
const scene = section => element('section', {class: 'scene'}, shown(section),
	element('div', {class: 'arrives'}, element('h2', {}, section.title), paragraphs(section.text)));

/** A flight that holds the page while it goes on, with a text for each of its moments. A calm page shows a picture for each text. */
const flight = section => calm
	? element('section', {class: 'flight'}, element('h2', {}, section.title), section.stops.map((stop, i) =>
		element('figure', {}, still(section.flight, i + 1), element('figcaption', {}, stop.text))))
	: element('section', {class: 'flight hold', style: `--screens:${section.screens ?? 4}`}, element('div', {class: 'view'}, film(section.flight),
		element('h2', {}, section.title), section.stops.map(stop => element('p', {class: 'words', 'data-at': stop.at}, stop.text))));

/** Words, a picture of the game, and cards below. */
const choice = section => element('section', {class: 'choice'},
	element('div', {class: 'arrives'}, element('h2', {}, section.title), paragraphs(section.text)),
	element('div', {class: 'screen arrives'}, shown(section)),
	element('div', {class: 'pair'}, section.cards.map(card => buildCard(card))));

const facts = section => element('section', {class: 'facts'}, element('dl', {},
	section.facts.map(fact => element('div', {class: 'arrives'}, element('dt', {}, fact.text), element('dd', {}, fact.number)))));

const end = section => element('section', {class: 'end'}, picture(section.image), element('h2', {}, section.title), paragraphs(section.text));

export const LOOKS = {scene, flight, choice, facts, end};
