# Aarjal's Personal Portfolio

This repository contains the source code for my personal portfolio website. It is a single-page static site built with HTML, CSS, and vanilla JavaScript.

Live site: [aarjalbhattarai.com.np](http://aarjalbhattarai.com.np)

## What’s included

- Dark/light glassmorphism UI
- Smooth section reveal animations
- Custom cursor and scroll progress bar
- Hero particle background
- Featured projects with real thumbnails
- Web3Forms-powered contact form
- In-page thank-you confirmation state

## Project structure

- [index.html](index.html) — main page structure and content
- [css/style.css](css/style.css) — imports the base and section styles
- [css/base.css](css/base.css) — global resets, variables, loader, cursor, and shared UI styles
- [css/sections.css](css/sections.css) — section layouts, cards, contact form, thank-you panel, and responsive rules
- [js/main.js](js/main.js) — animations, theme toggle, particle background, project filters, reveal logic, and form submission flow
- [assets/images/profile/](assets/images/profile/) — profile image assets
- [assets/images/projects/](assets/images/projects/) — project thumbnails used in the featured projects section
- [CNAME](CNAME) — custom domain configuration

## Current content setup

### Featured projects
Each featured project card now uses a thumbnail image from [assets/images/projects/](assets/images/projects/):

- `streamflix.jpg`
- `the-cube.jpg`
- `web-finder.jpg`
- `time-tracker.png`

### Contact form
The contact section is connected to Web3Forms using the existing access key in [index.html](index.html). On successful submission:

- the form is cleared
- the success panel appears inside the page
- clicking Go Back hides the panel again

There is no separate thank-you page anymore.

## Running locally

Open [index.html](index.html) directly in your browser, or run a local server if you prefer.

Example:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customization

- Update text and layout in [index.html](index.html)
- Change colors and spacing in [css/base.css](css/base.css) and [css/sections.css](css/sections.css)
- Adjust animations and contact form behavior in [js/main.js](js/main.js)
- Replace project thumbnails in [assets/images/projects/](assets/images/projects/)

## Deployment

This project is ready for static hosting such as GitHub Pages. The `CNAME` file already points to the custom domain `aarjalbhattarai.com.np`.

---

## License

Feel free to clone, modify, and use this code for your own personal portfolio.
