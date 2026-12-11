# dottorbooom.github.io

Personal portfolio of Davide Martinelli. Static site: plain HTML, CSS and vanilla JS, with no dependencies and no build step.

## Structure

- `index.html` — single-page layout
- `css/styles.css` — dark theme
- `js/app.js` — renders `data/cv.json` and handles the EN/IT toggle
- `data/cv.json` — all content, in English (`en`) and Italian (`it`)

To change any text, edit `data/cv.json` (keep both languages in sync).

## Run locally

`fetch()` does not work over `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish on GitHub Pages

1. Push the repository to GitHub (named `dottorbooom.github.io` for a root domain, or any name for `/<repo-name>/`).
2. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site goes live at `https://dottorbooom.github.io/` after a minute or so.

All asset paths are relative, so it works at both a domain root and a subfolder.
