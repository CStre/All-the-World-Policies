// One card. README.md lists everything that a card can have.
import {element, paragraphs, writeButton} from './element.js';

const WIDTHS = {third: 'third', half: 'half', 'two thirds': 'big wideish', full: 'full'};
const COLORS = {yellow: 'sand', coral: 'coral', blue: 'deep'};

export const buildCard = (card, title = 'h3') => {
	const looks = ['card', WIDTHS[card.width ?? 'third'], COLORS[card.color], card.centered && 'middle', card.wide_on_tablets && 'wideish',
		card.questions && 'qa'].filter(Boolean).join(' ');
	const inside = [icon(card.icon), card.title && element(title, {class: 'title'}, card.title), paragraphs(card.text), keys(card.keys),
		languages(card.languages), questions(card.questions), writeButton(card.button)];
	return element('div', {class: looks}, inside);
};

// The picture is a stencil, so that it gets the color that fits its card.
export const icon = file => {
	if (!file) return;
	const made = element('span', {class: 'icon', 'aria-hidden': true});
	const stencil = `url("${new URL(`images/icons/${file}`, document.baseURI)}")`;
	made.style.webkitMaskImage = stencil;
	made.style.maskImage = stencil;
	return made;
};

const keys = names => names && element('div', {class: 'keys', 'aria-hidden': true}, names.map(name => element('kbd', {}, name)));

const languages = list => list && element('ul', {class: 'tongues'}, list.map(one => element('li', {lang: one.code}, one.name)));

const questions = list => list && list.map(one => element('details', {}, element('summary', {}, one.question), paragraphs(one.answer)));
