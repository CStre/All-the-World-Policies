# Texts, pictures and pages

Everything that visitors read is in `data/`, as JSON. A missing comma breaks the whole website, so open the page once before you push.

**The website is in British English:** colour, licence, organisation, 31 December 2026. So are the game and its store pages. Only names in the code, such as `color`, and names of others, such as MIT License, are American.

**In January,** put the new year into `© 2026–2027` in `data/site.json` and `data/pages/copyright.json`. The website began in 2026.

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

## Sections with a look
The home page has a `cover`, a flight below its title. Any page can have sections with a `look`:

| `look` | What it shows |
| --- | --- |
| `flight` | `title` and `text`, and below them a box that grows to the whole window and plays a flight. `screens` is how many windows high that is: more makes it slower. Each of the `stops`, which can be left out, has a `text` and `at`, the part of the flight from 0 to 1 where it appears |
| `choice` | `title`, `text`, a flight in a box that doesn't grow, and `cards` |
| `features` | `title`, and a list of `features`, each with an `icon` from `images/icons/`, a `title` and a `text` |
| `words` | `title` and `text` that stand for themselves, such as the mission |
| `gallery` | `title`, and a list of `pictures`, each with an `image`, a `title` and a `text` |
| `platforms` | `title`, `text`, and a list of `platforms`, each with an `icon`, a `title` and a `text` |
| `changes` | the change log, see below |
| `facts` | large numbers, each with a `text` |
| `end` | a small picture with `title` and `text` in the middle |

**An icon** is an SVG of 24 × 24 with lines 2 wide and round ends. Only its shape counts, because the page gives it its color. Draw it yourself: Apple's own symbols aren't allowed on websites.

**The change log** is the game's own. `data/change_log.json` is a copy that nobody edits by hand: `python3 tools/take_change_log.py <folder of the game>` makes it, leaves out what players don't need and puts it into British English. Run it with every new version of the game.

**The pictures in `images/scenes/`** are those of the App Store without their headlines, 1440 × 900. `tools/store/take_pictures.sh` in the game takes them.

**A flight** is `"flight": {"name": "dive", "phone": true, "alt": "…"}`. The name is the one in `tools/scenes/scenes.json` in the repository of the game, and `phone` says that there is an upright clip too. `fastest` is how many pictures a second it shows at most, however fast someone scrolls. The thunderstorm needs that: more than three large flashes in a second can cause seizures, and WCAG forbids them. Measure a new flight with lightning or fireworks before you publish it. **A picture** is `"image": {"file": "icon.webp", "alt": "…"}`, with a file in `images/`. `alt` describes what is to be seen for people who can't see it.
