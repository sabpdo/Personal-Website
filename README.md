# Sabrina Do — Personal Website

Home, Portfolio, Photos, and Resume for Sabrina Do. Cream minimalist editorial with
green and wood accents and hand-drawn SVG line animations (botanical sprig,
hills, project motifs) that trace-draw on load and reveal on scroll.
Respects `prefers-reduced-motion`.

## Edit content

All text — profile, projects, resume — lives in **`lib/content.ts`**.
Edit that one file to update the site. No phone number is published.

## Stack

Next.js 15, React 19, TypeScript. Routes: `/`, `/portfolio`, `/photos`, `/resume`.
Resume page is print-friendly and links the PDF resume.

## Run / deploy

```bash
npm install
npm run dev     # local
npm run build   # production build
```

Live at https://sabrina-do.vercel.app — deployed on Vercel (project
`sabrina-do`) from this repo (`sabpdo/sabrina-do`); pushes to `main`
auto-deploy once the Vercel Git connection is enabled.
