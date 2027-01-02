// Whether the page keeps still: for people who ask their computer for less motion, or their browser to save data.
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData === true;
if (!calm) document.documentElement.classList.add('moves');
