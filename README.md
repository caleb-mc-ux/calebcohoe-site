# calebcohoe.com

Personal site of Caleb Cohoe, Professor of Philosophy at Metropolitan State University of Denver. It is built with [Eleventy](https://www.11ty.dev/) and published by GitHub Pages, in the same "Black-figure" design as [endoxa.blog](https://endoxa.blog/).

## Where things are

| What | File |
|---|---|
| Name, email, links, Substack, CV file | `site.config.json` |
| Menu | `src/_data/site.js` |
| Publications and their topics | `src/_data/pubs.js` |
| Front Range workshop programs and photos | `src/_data/frap.json` |
| Home page | `src/index.njk` and `src/_includes/partials/hero.njk` |
| Other pages | `src/pages/` |
| Header and footer | `src/_includes/layouts/base.njk` |
| Styles, email and filter script | `src/assets/site.css`, `src/assets/site.js` |
| Old ccohoe.com addresses that forward elsewhere | `src/pages/redirects.njk` |

Editing any file on GitHub and committing it rebuilds the site within a minute or two.

The email address is never written out whole in the pages: `assets/site.js` assembles it in the visitor's browser from `site.config.json`.

## Files from the old site

PDFs from ccohoe.com keep their old addresses under `src/wp-content/uploads/`, so links to them keep working once ccohoe.com forwards here. The **Import files from ccohoe.com (one time)** workflow copies them, the portrait and the workshop photos into the repository.

## Working locally

```
npm install
npm start          # http://localhost:8080
```
