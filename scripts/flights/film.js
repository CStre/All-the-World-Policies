// Flights of the game's camera that scrolling plays forward and back. Each one is a clip without sound in images/flights/.
// tools/scenes/ in the repository of the game records them. Before a clip has loaded, and for
// people who ask for less motion, there are still pictures of it.
import {element} from '../element.js';
import {calm} from './calm.js';
import {canBeFine, openClip} from './clip.js';

/** An upright screen gets a clip of its own, if there is one. */
const UPRIGHT = '(max-aspect-ratio: 3/4)';
/** How soon a clip is loaded, in heights of the window before it comes into sight. */
const AHEAD = 1.2;
/** How long a flight takes to catch up with the page, in milliseconds. Less is quicker, and more is smoother. */
const CALM_DOWN = 90;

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
	if (!flight.loading) load(film);
	else if (flight.clip && !flight.going) go(flight);
};

/** Called for a flight that is far away. */
export const restFlight = film => { if (film.flight?.clip && !film.flight.going) film.flight.clip.rest(); };

/** Whether it is time to load the clip of something on the page. */
export const isNear = box => box.width > 0 && box.bottom > -innerHeight * AHEAD && box.top < innerHeight * (1 + AHEAD);

/** The whole clip is here before it is shown, so that no picture has to wait for the network. */
const fetchClip = async address => {
	const reply = await fetch(address);
	if (!reply.ok) throw new Error(`${address}: ${reply.status}`);
	return reply.arrayBuffer();
};

const load = async film => {
	const flight = film.flight;
	flight.loading = true;
	try {
		const file = `images/flights/${flight.name}${flight.phone && matchMedia(UPRIGHT).matches ? '_phone' : ''}`;
		const canvas = element('canvas', {'aria-hidden': true});
		flight.usePlayer = async () => { flight.clip = await openPlayer(await fetchClip(`${file}.mp4`), film); };
		// The fine clip where the browser can decode it, then the plain one, and then the browser's own player.
		if (await canBeFine()) flight.clip = await openClip(await fetchClip(`${file}_fine.mp4`), canvas).catch(() => undefined);
		flight.clip ??= await openClip(await fetchClip(`${file}.mp4`), canvas).catch(() => undefined);
		if (flight.clip) film.append(canvas);
		else await flight.usePlayer();
		flight.at = flight.goal;
		go(flight);
	} catch (error) {
		// The still picture stays.
		console.warn(error);
	}
};

/** The browser's own player, where single pictures can't be decoded. It does the same as openClip. */
const openPlayer = async (bytes, film) => {
	const player = element('video', {muted: true, playsinline: true, preload: 'auto', 'aria-hidden': true, tabindex: -1});
	player.muted = true;
	player.src = URL.createObjectURL(new Blob([bytes], {type: 'video/mp4'}));
	await new Promise((done, failed) => { player.onloadeddata = done; player.onerror = () => failed(player.error); });
	// Some phones only draw a clip that has been started once.
	await player.play().then(() => player.pause(), () => {});
	film.querySelector('canvas')?.remove();
	film.append(player);
	const count = Math.round(player.duration * 30);
	let wanted = 0;
	const jump = () => { if (!player.seeking) player.currentTime = (wanted + 0.5) / 30; };
	// The next jump waits for the last one to be drawn.
	player.addEventListener('seeked', () => { if (Math.abs(player.currentTime - (wanted + 0.5) / 30) > 0.02) jump(); });
	return {count, show(number) { wanted = number; jump(); return true; }, rest() {}};
};

/** Follows the page until it has caught up. */
const go = flight => {
	flight.going = true;
	let last;
	const step = now => {
		const left = flight.goal - flight.at, time = Math.min(now - (last ?? now - 16), 64);
		flight.at = Math.abs(left) < 0.0004 ? flight.goal : flight.at + left * (1 - Math.exp(-time / CALM_DOWN));
		const most = (flight.fastest ?? Infinity) * time / 1000 / (flight.clip.count - 1), from = flight.before ?? flight.at;
		flight.at = Math.min(from + most, Math.max(from - most, flight.at));
		flight.before = flight.at;
		last = now;
		const works = flight.clip.show(Math.round(flight.at * (flight.clip.count - 1)));
		if (!works) {
			flight.clip.rest();
			flight.clip = undefined;
			flight.going = false;
			flight.usePlayer().then(() => go(flight), console.warn);
		} else if (flight.at === flight.goal) flight.going = false;
		else requestAnimationFrame(step);
	};
	requestAnimationFrame(step);
};
