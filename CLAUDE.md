# Working on this website

Start with [README.md](README.md). It says which page explains what. In short:

- **This repository and its history are public, and `main` is the live website.** Nothing private goes into files, commit messages or comments: no personal email address, no paths of someone's computer, no keys other than the public one in `data/contact.json`. Commit with a GitHub noreply address.
- **Everything goes straight to `main`,** without other branches, as the owner wants it. So run `tests/check_pages.js` and `tests/check_files.py` before every push, and show larger changes to the owner first. [docs/publishing.md](docs/publishing.md) says how.
- **Only the website is on GitHub.** This page, `README.md`, `docs/`, `tests/` and `tools/` are ignored by Git. [docs/publishing.md](docs/publishing.md) says where their copies are.
- **Texts live in `data/`,** never in the scripts.
- **The privacy policy is a promise.** Before you change it, or anything that sends data somewhere, read [docs/rules.md](docs/rules.md).
- **Every change works** on a phone, by day and by night, with the keyboard alone, with a screen reader and with less motion.
- **The flights are recorded, not drawn,** and the change log is a copy. Both come from the repository of the game, `tools/scenes/` and `data/words/`. Never edit the results by hand.
- **British English** in everything that visitors read. Names in the code are American, as in the game.
- **Small files:** at most 150 lines, 10 files in a folder, and a first comment that says what each is for.
- **Plain words** in texts, names and comments. Say why where it isn't obvious.
- **Change the pages in `docs/` with the code,** at the same time. Replace what is outdated, and keep each under 80 lines.
