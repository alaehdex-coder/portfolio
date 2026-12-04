# Portfolio

An editorial, crimson-themed personal portfolio: a home page with an embossed hero, services, case studies and a contact call-to-action, plus a **Works** page with a filterable project grid, a horizontal-scroll timeline, a hover-preview project index and case-study pop-ups.

Plain HTML, CSS and JavaScript — no framework, no build step.

## Structure

```
index.html            Home page
works.html            Works / projects page
404.html              Not-found page (served automatically by Vercel)
vercel.json           Clean URLs, caching and security headers
assets/
  css/style.css       Shared styles (home + common components)
  css/works.css       Works page styles
  js/main.js          Shared behaviour + PROFILE (name, email)
  js/works.js         Works page + PROJECTS data
  img/                Photos (WebP), share image, favicon, placeholder
```

## Editing content

| What | Where |
| --- | --- |
| Name, initials, email | `PROFILE` at the top of `assets/js/main.js` |
| Projects (grid, index, case studies) | `PROJECTS` at the top of `assets/js/works.js` |
| Home page text, stats, case studies | `index.html` |
| Social links (GitHub, LinkedIn, Facebook) | `index.html`, the `.socials` list |
| Photos | Replace `assets/img/hero.webp`, `about.webp`, `cta.webp` |

## Run locally

Open `index.html` in a browser, or serve the folder with any static server (for example XAMPP at `http://localhost/portfolio/`).

## Deploy

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project**, import the repository, keep **Framework Preset: Other** and leave the build command empty, then **Deploy**.
3. After the first deploy, change `og:image` in `index.html` and `works.html` to the full URL (for example `https://your-site.vercel.app/assets/img/og.jpg`) so link previews show the image on Facebook and LinkedIn.

Every push to `main` redeploys automatically.
