// The sections that are more than cards. Each stands in a container of its own.
import {element, paragraphs, picture} from './element.js';
import {buildCard, icon} from './card.js';
import {film, still} from './flights/film.js';
import {changes} from './parts/change_log.js';
import {calm} from './flights/calm.js';

/** A flight: a rounded box that grows to the whole window, holds the page while it plays, and has a text for each of its moments. A calm
page shows a picture for each text instead. */
export const flying = (section, now) => calm
	? element('div', {class: 'stills'}, (section.stops ?? [{}]).map((stop, i, all) =>
		element('figure', {}, still(section.flight, all.length > 1 ? i + 1 : 2, now), stop.text && element('figcaption', {}, stop.text))))
	: element('div', {class: 'hold', style: `--screens:${section.screens ?? 4}`}, element('div', {class: 'view'}, film(section.flight, now),
		section.stops?.map(stop => element('p', {class: 'words', 'data-at': stop.at}, stop.text))));

const head = section => element('div', {class: 'head arrives'}, element('h2', {}, section.title), paragraphs(section.text));

const flight = section => element('section', {class: 'flight'}, head(section), flying(section));

/** Words, a picture of the game, and cards below. */
const choice = section => element('section', {class: 'choice'}, head(section),
	element('div', {class: 'screen arrives'}, film(section.flight)),
	element('div', {class: 'pair'}, section.cards.map(card => buildCard(card))));

const facts = section => element('section', {class: 'facts'}, element('dl', {},
	section.facts.map(fact => element('div', {class: 'arrives'}, element('dt', {}, fact.text), element('dd', {}, fact.number)))));

/** What the game can do, each with an icon, its name and a short description. */
const features = section => element('section', {class: 'features'}, head(section), element('ul', {}, section.features.map(one =>
	element('li', {class: 'feature'}, icon(one.icon), element('div', {}, element('h3', {}, one.title), paragraphs(one.text))))));

const end = section => element('section', {class: 'end'},
	element('div', {class: 'arrives'}, picture(section.image), element('h2', {}, section.title), paragraphs(section.text)));

/** A few sentences that stand for themselves, such as the mission. */
const words = section => element('section', {class: 'saying'},
	element('div', {class: 'arrives'}, element('h2', {}, section.title), paragraphs(section.text)));

const gallery = section => element('section', {class: 'gallery'}, head(section), element('ul', {}, section.pictures.map(one =>
	element('li', {class: 'arrives'}, picture(one.image), element('div', {}, element('h3', {}, one.title), paragraphs(one.text))))));

const platforms = section => element('section', {class: 'platforms'}, head(section), element('ul', {}, section.platforms.map(one =>
	element('li', {class: 'arrives'}, icon(one.icon), element('h3', {}, one.title), paragraphs(one.text)))));

export const LOOKS = {flight, choice, facts, features, words, gallery, platforms, changes, end};
