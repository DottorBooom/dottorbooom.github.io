# dottorbooom.github.io

Personal portfolio of Davide Martinelli, built with Astro, TypeScript and Tailwind CSS. The output is a fully static site deployed to GitHub Pages by GitHub Actions.

## Structure

- `src/data/cv.json`: all content, in English (`en`) and Italian (`it`), with the same shape in both
- `src/types/cv.ts`: TypeScript types for the CV data (`astro check` validates the JSON against them)
- `src/pages/index.astro`: the single page; both languages are rendered statically
- `src/layouts/Layout.astro`: HTML shell, SEO tags, and the EN/IT switch script (also updates title, meta description and aria-labels)
- `src/components/`: header, hero, one component per section (featured case studies, experience and outreach, education, skills matrix, contact), the SVG `CaseStudyDiagram` and the pixel-art `DottorBooomBot` canvas
- `public/media/`: optional real images, videos or PDFs referenced by a case study's `media` field
- `src/styles/global.css`: Tailwind import, dark-theme colors and language-switch rules
- `public/favicon.svg`: favicon
- `.github/workflows/deploy.yml`: type-check, build and deploy on every push to `main`

To change any text, edit `src/data/cv.json` and keep both languages in sync.

## Development

Requires Node.js 22 or later.

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npx astro check    # type-check .astro/.ts files and cv.json
npm run build      # static build into dist/
npm run preview    # serve dist/ locally
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which publishes `dist/` to https://dottorbooom.github.io/. In the repository's **Settings → Pages**, the source must be **GitHub Actions**.

The previous static version (plain HTML/CSS/JS) is tagged `v1.0-static`.
