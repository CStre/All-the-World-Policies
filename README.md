# All the World: policies and support

The website of the game All the World: https://cstre.github.io/All-the-World-Policies/

The scripts build every page from the files in `data/`. To change a text, edit its JSON file and push to `main`. The website follows a minute or two later.

| Folder | What is in it |
| --- | --- |
| `data/site.json` | the name, the bottom line, and the pages in the order of their tabs |
| `data/pages/` | one file for each page. Its name is the page's address, so `privacy.json` is `#privacy` |
| `data/contact.json` | the texts of the contact form, and the Web3Forms key that says whose mailbox gets the messages. This key may be public |
| `images/`, `images/icons/` | pictures, and the icons on cards |
| `fonts/` | Fredoka and Nunito, under the SIL Open Font License 1.1. They hold only the letters that the game's website needs |
| `styles/`, `scripts/` | how it looks, and how it is built |

## A page
`tab`, `title`, `text`, and if you like `image` and `button`. Then `sections`, each with `cards` and, if you like, a `title` and a `note`. For a new page, add its file to `data/pages/` and its name to `pages` in `data/site.json`.

## A card
Every part can be left out:

| Part | What it does |
| --- | --- |
| `title`, `text` | the words. For several paragraphs, `text` is a list |
| `width` | `third`, `half`, `two thirds` or `full` |
| `color` | `yellow`, `coral` or `blue` |
| `centered`, `wide_on_tablets` | `true` or left out |
| `image` | `file` in `images/`, and `alt`, which describes it for people who can't see it |
| `icon` | a file in `images/icons/` |
| `button` | the words on a button that opens the contact form |
| `questions` | a list of `question` and `answer`, which open with a click |
| `keys`, `languages` | keys of a keyboard, and languages with `code` and `name` |

In any text, `[words](https://example.com)` is a link, `[words](#privacy)` leads to a page, and `[words](#write)` opens the contact form.

## Trying it out
Browsers don't let a page that is opened as a file read other files. So run `python3 -m http.server` in this folder, and open http://localhost:8000.
