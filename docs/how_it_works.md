# How it is built

`index.html` loads `scripts/main.js`, which reads `data/site.json`, `data/contact.json` and all pages, builds everything at once and then shows the page that the address asks for. All pages are in the document, and only the one with the class `on` is visible.

| Script | Does |
| --- | --- |
| `main.js` | reads the data and puts the parts together. If something fails, it says so on the page |
| `element.js` | makes elements, paragraphs, links in texts, pictures and the button for the form. Texts are never set as HTML |
| `header.js` | the bar at the top with its menu on phones, and the end of the page |
| `page.js`, `card.js` | a page, and a card |
| `sections.js` | the large sections of the home page: one function for each `look` |
| `address.js` | follows the address, such as `#privacy`, and tells screen readers about the new page |
| `contact.js` | the contact form, which sends to Web3Forms |
| `calm.js` | decides once whether the page keeps still |
| `motion.js` | words that rise into place, and how far each flight is at this moment |
| `flights.js` | loads and plays the flights |

| Style | For |
| --- | --- |
| `base.css` | fonts, colors, headings, buttons. The colors are the game's own. Each has a light and a dark value, in `light-dark()` |
| `header.css`, `cards.css`, `contact.css`, `scenes.css` | the parts they are named after |
| `motion.css` | words that rise, and everything standing still for those who want that |

## Flights
A flight is a clip without sound. Scrolling doesn't enlarge a picture, it goes forward and back in the clip, so everything stays as sharp as in the game.

1. At first the page shows a still of the clip's beginning. It is small, so the page is there quickly.
2. `motion.js` finds every `.film` that is less than about one window away, and works out its part from 0 to 1. In a section with the class `hold`, the view stays in place (`position: sticky`) while the page scrolls by, and the part follows from that. Any other flight goes on while it crosses the window.
3. `flights.js` then loads the whole clip, puts it exactly onto the still, and moves it toward that part a little in every frame, which makes it smooth. The next jump waits until the last one is drawn.

**Every sixth picture of a clip is a whole one.** A clip with fewer of them would stutter when it is scrolled, and one with more would be larger.

**Upright screens** get a clip of their own, recorded upright. The choice is made when the clip loads.

**A calm page** is for people who ask their computer for less motion, or their browser to save data. It loads no clip at all. A `flight` section then shows one still for each of its texts, and the others show where they end.
