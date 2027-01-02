# How it is built

`index.html` loads `scripts/main.js`, which reads `data/site.json`, `data/contact.json` and all pages, builds everything at once and then shows the page that the address asks for. All pages are in the document, and only the one with the class `on` is visible.

| Script | Does |
| --- | --- |
| `main.js` | reads the data and puts the parts together. If something fails, it says so on the page |
| `element.js` | makes elements, paragraphs, links in texts, pictures and the button for the form. Texts are never set as HTML |
| `header.js` | the bar at the top with its menu on phones, and the end of the page |
| `page.js`, `card.js` | a page, and a card |
| `sections.js` | the sections that are more than cards: one function for each `look` |
| `address.js` | follows the address, such as `#privacy`, and tells screen readers about the new page |
| `contact.js` | the contact form, which sends to Web3Forms |
| `calm.js` | decides once whether the page keeps still |
| `motion.js` | words that rise into place, how far each box has grown, and how far each flight is at this moment |
| `flights.js` | loads the flights and lets them follow the page |
| `clip.js` | reads a clip and decodes single pictures of it |

| Style | For |
| --- | --- |
| `base.css` | fonts, colors, headings, buttons. The colors are the game's own. Each has a light and a dark value, in `light-dark()` |
| `header.css`, `cards.css`, `contact.css`, `scenes.css` | the parts they are named after |
| `motion.css` | words that rise, and everything standing still for those who want that |

## Containers
Every section stands in a container as wide as `--wide` in `scenes.css`, at most 1120 pixels, with the same rounded corners. Only a flight leaves it, and only while it plays.

## Flights
A flight is a clip without sound. Scrolling doesn't enlarge a picture, it goes forward and back in the clip, so everything stays as sharp as in the game. A section with a flight goes through these steps:

1. **A rounded box** shows a still of the clip's beginning. It is small, so the page is there quickly. About one window before it comes into sight, `flights.js` loads the clip.
2. **The box grows.** The view stays in place (`position: sticky`) while the page scrolls by. The picture has the size of the window from the start, and only the box around it opens: `motion.js` sets `--open` from 0 to 1, and `clip-path` in `scenes.css` does the rest.
3. **The flight plays** as far as the page is scrolled, a little later than the page, which makes it smooth.
4. **Its last picture stands** for a moment, and then the page scrolls on. Scrolling up does all of it backwards.

A flight in a box that doesn't grow, as in `choice`, goes on while it crosses the window.

**Why the page decodes pictures itself:** the browser's own player is made for playing forward. Asked to go back, some browsers show nothing until the scrolling stops. So `clip.js` takes the clip apart, decodes the pictures around the one that is needed (`VideoDecoder`), and draws them on a canvas, in both directions alike. Where a browser can't do that, or it takes too long, `flights.js` uses the player after all.

**Every sixth picture of a clip is a whole one,** and the others build on it. So at most six have to be decoded to show any of them. Fewer whole ones would stutter, and more would make the clip larger. Three such groups stay in memory for the flight in sight, and none for the others.

**Upright screens** get a clip of their own, recorded upright. The choice is made when the clip loads.

**A calm page** is for people who ask their computer for less motion, or their browser to save data. It loads no clip at all, nothing grows, and each text has a still in a rounded box.
