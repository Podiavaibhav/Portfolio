# Vaibhav Deep Singh — portfolio

A single-page, statically exported portfolio for an AI/ML student. It presents work as measured, readable case studies rather than a grid of cards.

## The idea

Most portfolios show a list of cards. This one borrows its signature moment from the annotation-QA project: the hero flies detection boxes in from outside its own text in a raw state — one box shifted, one mislabelled, one resized, one missing, one duplicated — then corrects them into "after QA" and lets them leave again, looping without a control. The same idea returns as a small generated-shapes demo in the first case study, and the warehouse project gets a query-plan switch that compares sequential and index scans on a log scale.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site is a static export: `npm run build` writes `out/`.

## Editing the content

Everything lives in `src/content/site.ts`. The file is parsed by `src/content/schema.ts` at build time, so a bad edit fails `npm run check` instead of breaking the page.

Fields waiting for real values:

| Field | What it needs |
| --- | --- |
| `site.photo` | A portrait at `public/profile/vaibhav.jpg`. The circular photo in the hero is hidden until the file exists. |
| `projects[annotation-qa].mapResults` | `{ original, noisy, cleaned }` mAP50 values between 0 and 1. The bar chart renders only when these are present. |
| `projects[annotation-qa].links.live` | A live URL, or leave `null`. |
| `projects[ecommerce-warehouse].links.live` | A live URL, or leave `null`. |
| `projects[ecommerce-warehouse].benchmark` | Rows of `{ query, beforeMs, afterMs }`. The query-plan demo renders only when this is non-empty. |
| `site.visuals` | `{ src, alt, title, tool, width, height }` entries. The whole Visuals section stays hidden while the array is empty. |
| `experience[].certificate` | A PDF file name and label. Each certificate link is hidden until the file exists in `public/certificates/`. |

Put the resume PDF at `public/Vaibhav_Deep_Singh_Resume.pdf`. The Resume link is hidden until that file exists. Put internship certificates in `public/certificates/` using the file names in `site.ts` (`Vaibhav_IITR_Certificate.pdf` and `Vaibhav_IITB.pdf`). Put visual images in `public/visuals/` and reference them as `/visuals/name.png`.

The certificate PDFs currently in `public/certificates/` are typeset text transcriptions of the issued certificates, not scans; replace them with the originals when available. The e-commerce case study uses `public/visuals/ecommerce-warehouse-benchmark.png`, generated from the benchmark table in the project repository. The music case study uses a screenshot of the live site, the reinforcement-learning card uses the project's learning curve, and the colour-extraction case study uses the project's own output figure.

Run `npm run check-content` to see which fields are still empty, which files are missing, and whether a stat number has drifted from the project bullets.

## Deploy to Vercel

Import the repository in Vercel. The framework preset is Next.js; the static export needs no other configuration. Optionally set `SITE_URL` (for example `https://example.com`) in the project environment variables. When it is set, the build adds `metadataBase`, a canonical URL, an absolute Open Graph image URL, `robots.txt` with a sitemap reference, and a one-entry `sitemap.xml`. When it is not set, no domain is invented.

## Design decisions

- **Dark theme only.** The palette is tuned for a dark, tool-like surface. A light theme is future work, not a hidden toggle.
- **One scroll library, no animation framework.** Lenis handles smooth scrolling and anchor jumps; it is disabled when reduced motion is requested. The hero canvas, the QA demo and the section reveals use small hooks around `requestAnimationFrame` and `IntersectionObserver`.
- **Static export.** No server, no database, no API routes, no environment secrets. Deploy the `out/` directory anywhere.
- **Honesty labels stay.** The demo shapes and the warehouse data are labelled synthetic. Nothing on the page claims more than the resume.
- **CSS Modules and custom properties.** No utility framework. One easing curve and three durations.
- **Next.js 15.5 rather than 16.** Next 16's App Router baseline is roughly 165 kB of first-load JavaScript on its own, which leaves no room under the site's 170 kB budget. The 15.5 line keeps the page at 111 kB.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the static export into `out/`. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run `tsc --noEmit`. |
| `npm run test` | Run the Vitest suite. |
| `npm run check-content` | Report empty fields, missing files and number drift. |
| `npm run check` | Lint, typecheck, test, content check, then build. |
| `npm run og` | Regenerate `public/og.png` from the SVG template with sharp. |

## Accessibility and motion

The page uses semantic landmarks, one `h1`, ordered headings, a skip link, visible focus rings and 44px touch targets. Colour pairs meet WCAG AA and are checked in the unit tests. The detection canvas is decorative and hidden from assistive technology; every fact it shows is also text.

With `prefers-reduced-motion: reduce`, the hero starts in the clean state, all tweens and reveals are instant or skipped, Lenis is not initialised, and smooth scrolling is disabled.
