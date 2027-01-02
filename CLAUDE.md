# Working on this website

Start with [README.md](README.md). It says which page explains what. In short:

- **This repository and its history are public, and `main` is the live website.** Nothing private goes into files, commit messages or comments: no personal email address, no paths of someone's computer, no keys other than the public one in `data/contact.json`. Commit with a GitHub noreply address.
- **Work on a branch,** run `tests/check.js`, and show larger changes to the owner before they go to `main`. [docs/publishing.md](docs/publishing.md) says how.
- **Texts live in `data/`,** never in the scripts.
- **The privacy policy is a promise.** Before you change it, or anything that sends data somewhere, read [docs/rules.md](docs/rules.md).
- **Every change works** on a phone, by day and by night, with the keyboard alone, with a screen reader and with less motion.
- **The flights are recorded, not drawn.** Change the list in `record/flights.json` and record again.
- **Plain words** in texts, names and comments. Say why where it isn't obvious.
- **Change the pages in `docs/` with the code,** in the same commit. Replace what is outdated, and keep each under 80 lines.
