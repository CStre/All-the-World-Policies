// Makes the pieces that pages are built from.

/** An element with attributes and what is inside it: texts, elements or lists of them. Whatever is missing is left out. */
export const element = (tag, attributes = {}, ...inside) => {
	const made = document.createElement(tag);
	for (const [name, value] of Object.entries(attributes)) if (value !== undefined && value !== false) made.setAttribute(name, value);
	made.append(...inside.flat(Infinity).filter(part => part !== undefined && part !== null && part !== ''));
	return made;
};

/** A text from the data. [words](address) in it becomes a link, and [words](#write) opens the contact form. */
export const words = text => text.split(/(\[[^\]]+\]\([^)]+\))/).map(part => {
	const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
	if (!link) return part;
	return link[2] === '#write'
		? element('button', {class: 'link', type: 'button', 'data-write': ''}, link[1])
		: element('a', {href: link[2]}, link[1]);
});

/** Opens a dialog with the keyboard on the dialog itself. Otherwise the browser takes the first thing in it, and frames that. */
export const openDialog = box => {
	box.showModal();
	box.focus({preventScroll: true});
};

/** One paragraph, or several if the data has a list of texts. */
export const paragraphs = texts => [texts ?? []].flat().map(text => element('p', {}, words(text)));

export const picture = image => image && element('img', {src: `images/${image.file}`, alt: image.alt, loading: 'lazy'});

/** A button that opens the contact form. */
export const writeButton = text => text && element('button', {class: 'button', type: 'button', 'data-write': ''}, text);
