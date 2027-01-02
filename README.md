# The website of All the World

https://cstre.github.io/All-the-World-Policies/ shows the game and holds the pages that the App Store asks for: support, privacy, advice for parents, accessibility and copyright. It is a plain website without a framework and without a build step. The scripts make every page from the texts in `data/`.

**To change a text:** edit its file in `data/` and push to `main`. The website follows a minute or two later.

| To … | Read |
| --- | --- |
| change texts, pictures, cards and pages | [docs/content.md](docs/content.md) |
| understand or change how it is built and looks | [docs/how_it_works.md](docs/how_it_works.md) |
| record the flights that scrolling plays from a newer version of the game | [record/README.md](record/README.md) |
| test and publish it, or go back to an earlier state | [docs/publishing.md](docs/publishing.md) |
| know what each page has to say, and which services are behind it | [docs/rules.md](docs/rules.md) |

| Folder | What is in it |
| --- | --- |
| `index.html` | nearly empty: it loads the styles and `scripts/main.js` |
| `data/` | all texts. `site.json`: the name, the pages in the order of their tabs, the end of the page. `contact.json`: the contact form. `pages/`: a file for each page |
| `images/` | the icon of the game and of the tab. `icons/`: the small ones on cards. `flights/`: clips and stills that `record/` makes. Nobody edits those by hand |
| `fonts/` | Fredoka, Nunito and Pacifico, under the SIL Open Font License 1.1, with only the letters that this website needs |
| `scripts/`, `styles/` | how it is built, and how it looks |
| `record/` | records the flights from the game |
| `tests/` | looks at every page on every kind of screen |
| `docs/` | the pages above |
