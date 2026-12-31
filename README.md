# All the World: policies and support

The website of the game All the World: https://cstre.github.io/All-the-World-Policies/

The scripts build every page from the files in `data/`. To change a text, edit its JSON file and push to `main`. The website follows a minute or two later.

| Folder | What is in it |
| --- | --- |
| `data/site.json` | the name, the bottom line, and the pages in the order of their tabs |
| `data/pages/` | one file for each page. Its name is the page's address, so `privacy.json` is `#privacy` |
| `data/contact.json` | the texts of the contact form, and the Web3Forms key that says whose mailbox gets the messages. This key may be public |
| `images/`, `images/icons/` | pictures, and the icons on cards |
| `fonts/` | Fredoka, Nunito and Pacifico, under the SIL Open Font License 1.1. They hold only the letters that the game's website needs |
| `styles/`, `scripts/` | how it looks, and how it is built. It follows the light or dark mode of the computer, and moves less for people who ask for that |

## A page
`tab`, `title`, `text`, and if you like `button`. Then `sections`, each with `cards` and, if you like, a `title` and a `note`. For a new page, add its file to `data/pages/` and its name to `pages` in `data/site.json`.

The first page has a `cover`, a picture behind its title, and sections with a `look`:

| `look` | What it shows |
| --- | --- |
| `scene` | a picture from edge to edge, with `title` and `text` on it |
| `zoom` | a flight through the pictures in `stops`. `toward` is the place in each picture that it flies to, in percent from the left and from the top |
| `choice` | `title`, `text`, one large picture and `cards` |
| `facts` | large numbers, each with a `text` |
| `end` | a small picture with `title` and `text` in the middle |

## A card
Every part can be left out:

| Part | What it does |
| --- | --- |
| `title`, `text` | the words. For several paragraphs, `text` is a list |
| `width` | `third` puts three beside each other. All others take the whole width |
| `color` | `yellow`, `coral` or `blue` |
| `centered`, `wide_on_tablets` | `true` or left out |
| `icon` | a file in `images/icons/` |
| `button` | the words on a button that opens the contact form |
| `questions` | a list of `question` and `answer`, which open with a click |
| `keys`, `languages` | keys of a keyboard, and languages with `code` and `name` |

Every picture has a `file` in `images/`, and `alt`, which describes it for people who can’t see it.

In any text, `[words](https://example.com)` is a link, `[words](#privacy)` leads to a page, and `[words](#write)` opens the contact form.

## Trying it out
Browsers don't let a page that is opened as a file read other files. So run `python3 -m http.server` in this folder, and open http://localhost:8000.
