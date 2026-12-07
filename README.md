# Yassine Echadani, Portfolio

Personal portfolio of **Yassine Echadani**, PHP Developer and Software Engineering student, based in Témara, Morocco.

**Live:** https://yassine-echadani.vercel.app/

## Highlights

- Scroll-driven 3D "film" built with Three.js / React Three Fiber: a galaxy in dark mode and a sun in light mode, with a warp transition when the theme changes
- Dark / light theme, with a persistent choice and no flash on load
- French / English, detected from the browser and saved
- Pinned scroll sections (Projects, Skills, Experience, About) animated with GSAP ScrollTrigger and smooth scrolling with Lenis
- Contact form (Web3Forms) with a honeypot spam check
- CV download in French or English, depending on the visitor's language
- Custom cursor and 3D tilt cards on desktop; lighter 3D and fallbacks on mobile, reduced-motion and no-WebGL devices
- Accessibility work: skip link, keyboard navigation, focus states, reduced-motion support
- SEO: meta and Open Graph tags, JSON-LD, sitemap, robots.txt, custom 404 page

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite, JavaScript |
| Styling | Tailwind CSS v4 |
| 3D | Three.js, React Three Fiber, drei |
| Animation | GSAP, ScrollTrigger, Lenis |
| Routing | React Router |
| Forms | Web3Forms |
| Hosting | Vercel (with Vercel Analytics) |

## Getting started

```bash
git clone [repo](https://github.com/echadaniYassine/Officiel_Portfolio)
cd <repo-folder>
npm install
```


Then run:

```bash
npm run dev       # development server
npm run build     # production build
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/   UI pieces (navbar, loader, cursor, tilt, contact form...)
  sections/     Hero, Projects, Skills, Experience, About, Contact
  three/        Three.js scene (galaxy, sun, camera rig)
  context/      Theme and language providers
  data/         Profile, projects, skills content
  i18n/         English and French strings
  pages/        Home and 404
public/         Images, CV PDFs, favicon, sitemap, robots.txt
scripts/        Image conversion and link checker
```

## Deployment

Deployed on Vercel. Add `VITE_WEB3FORMS_KEY` in the Vercel project settings (Environment Variables). `vercel.json` rewrites all routes to `index.html` for the SPA.

## Contact

- Portfolio: https://yassine-echadani.vercel.app/
- LinkedIn: https://www.linkedin.com/in/yassine-echadani-5904b8268

## License

All rights reserved. The code is public for reference; please don't reuse the design or content as your own.