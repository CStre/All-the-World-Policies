// The contact form, which opens over the page. Its texts, and where it sends messages, are in data/contact.json.
import {element, openDialog, words} from '../element.js';

let box;

export const closeContact = () => { if (box?.open) box.close(); };

export const buildContact = contact => {
	const field = (name, tag, more) => element('label', {}, contact[name], element(tag, {id: name, name, required: '', ...more}));
	const close = element('button', {class: 'close', type: 'button', 'aria-label': contact.close}, '×');
	const send = element('button', {class: 'button', id: 'send'}, contact.send);
	const told = element('p', {class: 'told', id: 'told', role: 'status'});
	const form = element('form', {},
		field('email', 'input', {type: 'email', autocomplete: 'email', maxlength: 200}),
		field('subject', 'input', {maxlength: 120}),
		field('message', 'textarea', {maxlength: 20000}),
		// People don't see this box. Programs that send spam tick it, and the service drops their messages.
		element('input', {class: 'trap', type: 'checkbox', name: 'botcheck', tabindex: -1, 'aria-hidden': true}),
		send, element('p', {class: 'small'}, words(contact.note)));
	box = element('dialog', {id: 'write', tabindex: -1, 'aria-labelledby': 'write-title'}, close,
		element('h2', {id: 'write-title'}, contact.title), form, told);

	close.addEventListener('click', closeContact);
	box.addEventListener('click', event => { if (event.target === box && !form.message.value) closeContact(); });
	document.addEventListener('click', event => {
		if (!event.target.closest('[data-write]')) return;
		form.hidden = false;
		told.textContent = '';
		openDialog(box);
	});
	form.addEventListener('submit', async event => {
		event.preventDefault();
		send.disabled = true;
		told.textContent = contact.sending;
		try {
			const message = {access_key: contact.access_key, from_name: contact.from_name, ...Object.fromEntries(new FormData(form))};
			const headers = {'Content-Type': 'application/json', Accept: 'application/json'};
			const reply = await fetch(contact.service, {method: 'POST', headers, body: JSON.stringify(message)});
			if (!reply.ok || !(await reply.json()).success) throw new Error(reply.status);
			form.reset();
			form.hidden = true;
			told.textContent = contact.sent;
		} catch {
			told.textContent = contact.failed;
		}
		send.disabled = false;
	});
	return box;
};
