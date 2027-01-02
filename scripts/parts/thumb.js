// The yellow behind the chosen page in the bar. It glides to the next one as if on a spring, a little too far and back.
import {element} from '../element.js';
import {calm} from '../flights/calm.js';

const STIFF = 300, DAMPED = 17;

export const follow = tabs => {
	const thumb = element('span', {class: 'thumb', 'aria-hidden': true});
	const at = {x: 0, wide: 0}, speed = {x: 0, wide: 0}, goal = {x: 0, wide: 0};
	let last = 0, runs = false, placed = false;
	tabs.prepend(thumb);

	// The faster it goes, the longer and flatter it is.
	const paint = () => {
		const longer = Math.min(28, Math.abs(speed.x) * 0.035), flatter = 1 - Math.min(0.16, Math.abs(speed.x) * 0.00022);
		thumb.style.width = `${Math.max(0, at.wide + longer)}px`;
		thumb.style.transform = `translateX(${at.x - longer / 2}px) scaleY(${flatter})`;
	};
	const arrive = () => { Object.assign(at, goal); speed.x = speed.wide = 0; runs = false; paint(); };
	const step = now => {
		const time = Math.min(0.032, Math.max(0.004, (now - last) / 1000));
		last = now;
		for (const way of ['x', 'wide']) {
			speed[way] += (STIFF * (goal[way] - at[way]) - DAMPED * speed[way]) * time;
			at[way] += speed[way] * time;
		}
		if (Math.abs(at.x - goal.x) + Math.abs(at.wide - goal.wide) < 0.1 && Math.abs(speed.x) < 0.5) return arrive();
		paint();
		requestAnimationFrame(step);
	};
	const look = jump => {
		const chosen = tabs.querySelector('[aria-current]');
		if (!chosen?.offsetWidth) { placed = false; return; }
		goal.x = chosen.offsetLeft;
		goal.wide = chosen.offsetWidth;
		if (jump || calm || !placed) { placed = true; return arrive(); }
		if (runs) return;
		runs = true;
		last = performance.now();
		requestAnimationFrame(step);
	};
	new MutationObserver(() => look()).observe(tabs, {subtree: true, attributeFilter: ['aria-current']});
	// Fonts and the size of the window change where the pages stand.
	new ResizeObserver(() => look(true)).observe(tabs);
};
