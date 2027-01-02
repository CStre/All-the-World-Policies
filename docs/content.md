# Texts, pictures and pages

Everything that visitors read is in `data/`, as JSON. A missing comma breaks the whole website, so open the page once before you push.

In any text, `[words](https://example.com)` is a link, `[words](#privacy)` leads to a page, and `[words](#write)` opens the contact form.

## A page
Its file in `data/pages/` has the name of its address: `privacy.json` is `…/#privacy`. It has a `tab`, a `title`, a `text`, if you like a `button` with words that opens the contact form, and `sections`.

**A new page:** add its file, and its name to `pages` in `data/site.json`. That also decides the order of the tabs. The first one is the home page. **Don't rename a page lightly:** App Store Connect links to `#privacy`, `#support`, `#age`, `#accessibility` and `#copyright`, and the game to `#privacy` and `#support`.

## Sections of cards
A section without a `look` has `cards`, and if you like a `title` and a `note` above them. Every part of a card can be left out:

| Part | What it does |
| --- | --- |
| `title`, `text` | the words. For several paragraphs, `text` is a list |
| `width` | `third` puts three beside each other. `half`, `two thirds` and `full` take the whole width |
| `color` | `yellow`, `coral` or `blue` |
| `centered`, `wide_on_tablets` | `true` or left out |
| `icon` | a file in `images/icons/` |
| `button` | the words on a button that opens the contact form |
| `questions` | a list of `question` and `answer`, which open with a click |
| `keys`, `languages` | keys of a keyboard, and languages with `code` and `name` |

## The home page
It has a `cover`, a flight or picture behind its title, and sections with a `look`:

| `look` | What it shows |
| --- | --- |
| `flight` | holds the page while scrolling plays a flight, with `title` above. `screens` is how many windows high that is: more makes it slower. Each of the `stops` has a `text` and `at`, the part of the flight from 0 to 1 where it appears |
| `scene` | a flight or picture from edge to edge, with `title` and `text` on it |
| `choice` | `title`, `text`, one large flight or picture, and `cards` |
| `facts` | large numbers, each with a `text` |
| `end` | a small picture with `title` and `text` in the middle |

**A flight** is `"flight": {"name": "dive", "phone": true, "alt": "…"}`. The name is the one in `record/flights.json`, and `phone` says that there is an upright clip too. **A picture** is `"image": {"file": "icon.webp", "alt": "…"}`, with a file in `images/`. `alt` describes what is to be seen for people who can't see it.
