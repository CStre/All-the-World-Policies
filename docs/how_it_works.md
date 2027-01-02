# How it is built

`index.html` loads `scripts/main.js`, which reads `data/site.json`, `data/contact.json` and all pages, builds everything at once and then shows the page that the address asks for. All pages are in the document, and only the one with the class `on` is visible.

| Script | Does |
| --- | --- |
| `main.js` | reads the data and puts the parts together. If something fails, it says so on the page |
| `element.js` | makes elements, paragraphs, links in texts, pictures and the button for the form. Texts are never set as HTML |
| `page.js`, `card.js` | a page, and a card |
| `sections.js` | the sections that are more than cards: one function for each `look` |
| `address.js` | follows the address, such as `#privacy`, and tells screen readers about the new page |
| `parts/header.js` | the bar at the top, the menu at the side on phones, and the end of the page |
| `parts/thumb.js` | the yellow behind the chosen page, which glides to the next one |
| `parts/contact.js` | the contact form, which sends to Web3Forms |
| `parts/change_log.js` | the change log, one box for each version |
| `flights/motion.js` | words that rise into place, how far each box has grown, and how far each flight is at this moment |
| `flights/film.js` | loads the flights and lets them follow the page |
| `flights/clip.js` | reads a clip and decodes single pictures of it |
| `flights/calm.js` | decides once whether the page keeps still |

| Style | For |
| --- | --- |
| `base.css` | fonts, colors, headings, buttons. The colors are the game's own. Each has a light and a dark value, in `light-dark()` |
| `glass.css` | the glass of the bar and the menu: light by day, dark by night |
| `header.css`, `menu.css`, `cards.css`, `contact.css`, `change_log.css`, `sections.css`, `flights.css` | the parts they are named after |
| `motion.css` | words that rise, and everything standing still for those who want that |

## Containers
Every section stands in a container as wide as `--wide` in `sections.css`, at most 1120 pixels, with the same rounded corners. Only a flight leaves it, and only while it plays.

## The bar and the menu
The bar floats above the page as a pill of glass. Its color is dense enough that words on it have enough contrast above any picture: check that if you make it clearer. Below 960 pixels the pages move into a menu at the side, a `dialog`, so the browser keeps the keyboard inside it and Escape closes it. Who asks for less transparency or more contrast gets solid colors.

## Flights
A flight is a clip without sound. Scrolling doesn't enlarge a picture, it goes forward and back in the clip, so everything stays as sharp as in the game. A section with a flight goes through these steps:

1. **A rounded box** shows a still of the clip's beginning. It is small, so the page is there quickly. About one window before it comes into sight, `film.js` loads the clip.
2. **The box grows.** The view stays in place (`position: sticky`) while the page scrolls by. The picture has the size of the window from the start, and only the box around it opens: `motion.js` sets `--open` from 0 to 1, and `clip-path` in `flights.css` does the rest.
3. **The flight plays** as far as the page is scrolled, a little later than the page, which makes it smooth.
4. **Its last picture stands** for a moment, and then the page scrolls on. Scrolling up does all of it backwards.

A flight in a box that doesn't grow, as in `choice`, goes on while it crosses the window.

**Why the page decodes pictures itself:** the browser's own player is made for playing forward. Asked to go back, some browsers show nothing until the scrolling stops. So `clip.js` takes the clip apart, decodes the pictures around the one that is needed (`VideoDecoder`), and draws them on a canvas, in both directions alike. Where a browser can't do that, or it takes too long, `film.js` uses the player after all.

**Two clips for each flight:** `dive_fine.mp4` is 2560 × 1440 in HEVC, which needs half the space for the same quality, and `dive.mp4` 1920 × 1080 in H.264, which every browser knows. A browser loads only one of them. Someone who scrolls past all ten loads about 84 MB on a computer and 56 MB on a phone. So before you add one, think about which to leave out.

**Every twelfth picture of a clip is a whole one,** and the others build on it. So at most twelve have to be decoded to show any of them. Fewer whole ones would stutter, and more would make the clip larger. Three such groups stay in memory for the flight in sight, and none for the others.

**Upright screens** get a clip of their own, recorded upright. The choice is made when the clip loads.

**A calm page** is for people who ask their computer for less motion, or their browser to save data. It loads no clip at all, nothing grows, and each text has a still in a rounded box.
