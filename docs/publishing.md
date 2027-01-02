# Testing and publishing

## Looking at it
Browsers don't let a page that is opened as a file read other files. So run `python3 -m http.server` in this folder, and open http://localhost:8000.

## Testing
```
npm install --no-save playwright axe-core && npx playwright install chromium
node tests/check_pages.js
python3 tests/check_files.py
```
The first one opens every page on eight kinds of screen: computer, tablet and phone, by day and by night, and with less motion. It reports mistakes in scripts, missing files, flights that don't play, pages that are wider than the window, and what [axe-core](https://github.com/dequelabs/axe-core) finds against WCAG 2.2 AA. It takes some minutes, sends no message, and ends with "Everything is fine". `node_modules` stays out of git.

The second one takes a second. It looks at the files: at most 150 lines each and 10 in a folder, a first comment that says what each is for, and no picture or page that leads to nothing. These are the rules of the game's repository.

It can't judge everything. Look yourself at how it looks, at words on pictures, and at whether the flights run smoothly on a real phone.

## Publishing
GitHub Pages serves the branch `main` as it is. `.nojekyll` keeps it from changing anything.

1. Work on `main`. There are no other branches, because the owner wants everything there directly.
2. Test it before you push, and show it to the owner if it's more than a text. Pictures of the page are enough.
3. Push `main`. A minute or two later it's live. Reload with an empty cache, because browsers keep files for ten minutes.

**To go back:** `git revert` the commit on `main` and push. Earlier looks: `34a8d17` is the one before the flights, `4596ffd` the one with flights from edge to edge, and `f125ca3` the first one with containers. `git checkout 34a8d17 -- .` brings its files back.

## What is not on GitHub
`.gitignore` lets through only what visitors load: `index.html`, `data/`, `fonts/`, `images/`, `scripts/` and `styles/`. Everything else is in two places: in the owner's folder of this website, and in the files of the project, in `app-store/website/local/`, for work that doesn't happen on that Mac. To work elsewhere, clone the repository and copy that folder's contents into it. **After changing one of these files, change it in both places.** Git can't bring it back. Until January 2, 2027 they were on GitHub, so the history still has them as they were then.

## Good to know
- GitHub allows 100 MB for a file and about 1 GB for a website. Every new recording stays in the history, about 130 MB each time. So record when the game has visibly changed, not for every version.
- The website needs no account, no server and no money. Only the contact form uses a service, see [rules.md](rules.md).
