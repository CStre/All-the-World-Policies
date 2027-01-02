// The change log. Its content comes from the game, so nobody edits data/change_log.json by hand.
import {element} from '../element.js';

const NAMES = {added: 'Added', improved: 'Improved', fixed: 'Fixed', removed: 'Removed'};

/** One version, closed until someone opens it. Only the newest is open. */
const version = (one, i) => element('details', {open: i === 0 ? '' : undefined},
	element('summary', {},
		element('span', {class: 'number'}, String(one.version)),
		element('h2', {}, element('span', {class: 'unseen'}, `Version ${one.version}: `), one.title)),
	element('ul', {}, one.changes.map(([kind, text]) => element('li', {},
		element('span', {class: `kind ${kind}`}, NAMES[kind] ?? kind),
		element('span', {}, text)))));

export const changes = section => element('section', {class: 'changes'}, section.list.map(version));
