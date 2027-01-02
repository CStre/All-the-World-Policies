// Flights of the game's camera that scrolling plays forward and back. Each one is a clip without sound in images/flights/, recorded from
// the game as record/README.md says. Before a clip has loaded, and for people who ask for less motion, there are still pictures of it.
import {element} from './element.js';
import {calm} from './calm.js';

/** An upright screen gets a clip of its own, if there is one. */
const UPRIGHT = '(max-aspect-ratio: 3/4)';
/** How soon a clip is loaded, in heights of the window before it comes into sight. */
const AHEAD = 1.2;
/** How much of the way to where the page is now a clip goes in each frame. Less is smoother, and later. */
const EASE = 0.16;
const PICTURES_PER_SECOND = 30;

/** One still picture of a flight. They are counted from 1. */
export const still = (flight, number, now) => element('picture', {},
	flight.phone && element('source', {media: UPRIGHT, srcset: `images/flights/${flight.name}_phone_${number}.webp`}),
	element('img', {src: `images/flights/${flight.name}_${number}.webp`, alt: flight.alt, loading: now ? undefined : 'lazy'}));

/** The flight itself: its first picture, and the clip above it once that can be shown. A calm page shows where it ends. */
export const film = (flight, now) => {
	const made = element('div', {class: 'film'}, still(flight, calm ? 2 : 1, now));
	if (!calm) made.flight = {...flight, at: 0, goal: 0};
	return made;
};

/** Shows a flight at a part from 0 to 1. It is called whenever the page has moved. */
export const showFlight = (film, part) => {
	const flight = film.flight;
	if (!flight) return;
	flight.goal = part;
	if (!flight.clip) load(film);
	else if (!flight.going) go(flight);
};

/** Whether it is time to load the clip of something on the page. */
export const isNear = box => box.width > 0 && box.bottom > -innerHeight * AHEAD && box.top < innerHeight * (1 + AHEAD);

const load = async film => {
	const flight = film.flight;
	const clip = flight.clip = element('video', {muted: true, playsinline: true, preload: 'auto', 'aria-hidden': true, tabindex: -1});
	clip.muted = true;
	try {
		// The whole clip is here before it is shown, so that no jump has to wait for the network.
		const reply = await fetch(`images/flights/${flight.name}${flight.phone && matchMedia(UPRIGHT).matches ? '_phone' : ''}.mp4`);
		if (!reply.ok) throw new Error(`${flight.name}: ${reply.status}`);
		clip.src = URL.createObjectURL(await reply.blob());
		await new Promise((done, failed) => { clip.onloadeddata = done; clip.onerror = () => failed(clip.error); });
		// Some phones only draw a clip that has been started once.
		await clip.play().then(() => clip.pause(), () => {});
		clip.addEventListener('seeked', () => clip.classList.add('ready'), {once: true});
		film.append(clip);
		flight.at = flight.goal;
		flight.loaded = true;
		jump(flight);
		go(flight);
	} catch (error) {
		// The still picture stays.
		console.warn(error);
	}
};

const jump = flight => { flight.clip.currentTime = flight.at * (flight.clip.duration - 1 / PICTURES_PER_SECOND) + 0.5 / PICTURES_PER_SECOND; };

/** Follows the page until it has caught up. The next jump waits for the last one to be drawn. */
const go = flight => {
	if (!flight.loaded) return;
	flight.going = true;
	const step = () => {
		const left = flight.goal - flight.at;
		if (Math.abs(left) < 0.0008) {
			flight.at = flight.goal;
			if (flight.clip.seeking) return requestAnimationFrame(step);
			jump(flight);
			flight.going = false;
			return;
		}
		flight.at += left * EASE;
		if (!flight.clip.seeking) jump(flight);
		requestAnimationFrame(step);
	};
	requestAnimationFrame(step);
};
