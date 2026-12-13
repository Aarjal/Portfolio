# Aarjal Bhattarai — Portfolio

Personal portfolio for [aarjalbhattarai.com.np](https://aarjalbhattarai.com.np/). The site is a lightweight, single-page static website built with semantic HTML, CSS, and a small amount of vanilla JavaScript.

## Project files

- `index.html` — page structure, project information, metadata, analytics, and contact form.
- `css/style.css` — imports the base styles and page sections.
- `css/base.css` — design tokens, reset, shared layout, and reduced-motion support.
- `css/sections.css` — responsive page layouts and components.
- `js/main.js` — accessible mobile navigation and Web3Forms contact submission.
- `assets/images/` — portrait, favicon, and project screenshots.
- `CNAME` — custom-domain configuration. Keep this file in the repository root.

## Run locally

Open `index.html` in a browser, or start a static server from the repository root:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deployment

This repository remains a root-level static site. It has no build step or package dependencies. The existing hosting and deployment setup are intentionally left in place; `CNAME` continues to point to `aarjalbhattarai.com.np`.

The contact form uses Web3Forms and the site retains its existing Google Analytics measurement ID.
