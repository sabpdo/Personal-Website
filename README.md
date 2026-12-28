# Sabrina Do — Personal Website

Home, Portfolio, Photos, and Resume for Sabrina Do. Mature editorial minimalist:
cream ground, deep green ink, muted walnut accent, hairline rules, numbered
sections, and a Stanley-style portfolio index whose floating preview follows
the cursor with lerp smoothing, velocity tilt, and inner zoom (tap-to-preview
on touch). Respects `prefers-reduced-motion`.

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
