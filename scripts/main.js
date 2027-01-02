// Builds the whole website from the files in data/. site.json lists the pages, and each has a file in data/pages/.
import {element} from './element.js';
import {buildHeader, buildFooter} from './parts/header.js';
import {buildPage} from './page.js';
import {buildContact} from './parts/contact.js';
import {watchArrivals, watchScenes} from './flights/motion.js';
import {followAddress} from './address.js';

const read = async file => {
	const reply = await fetch(`data/${file}.json`, {cache: 'no-cache'});
	if (!reply.ok) throw new Error(`data/${file}.json: ${reply.status}`);
	return reply.json();
};

try {
	const [site, contact] = await Promise.all([read('site'), read('contact')]);
	const pages = await Promise.all(site.pages.map(async id => ({id, ...await read(`pages/${id}`)})));
	// A section can have its content in a file of its own, which a script wrote.
	for (const section of pages.flatMap(page => page.sections)) if (section.from) section.list = await read(section.from);
	document.body.append(
		element('a', {class: 'skip', href: '#main'}, 'Skip to the text'),
		...buildHeader(site, pages),
		element('main', {id: 'main', tabindex: -1}, pages.map(buildPage)),
		buildFooter(site, pages),
		buildContact(contact));
	watchArrivals();
	watchScenes();
	followAddress(site, pages);
} catch (error) {
	console.error(error);
	document.body.replaceChildren(element('p', {class: 'notice'}, 'This page didn’t load. Please try again in a moment.'));
}
