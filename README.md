# jaxsonrobson.com

Personal site for Jaxson Robson: a one-page resume site with a downloadable PDF resume.
Built with Next.js (App Router), TypeScript, Tailwind CSS, and `@react-pdf/renderer`.

## Updating content

**All content lives in [`src/content/profile.ts`](src/content/profile.ts).** That one file
feeds both the homepage and the PDF resume at `/resume.pdf`, so they can never disagree.
Edit it, push, and Vercel rebuilds both.

This repository is public, so don't put a street address or phone number in it.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also renders /resume.pdf)
```

## How the resume PDF works

`src/app/resume.pdf/route.ts` renders `src/components/ResumeDocument.tsx` with
`@react-pdf/renderer`. The route is `force-static`, so the PDF is generated once at build
time and served as a static file. The download buttons use
`<a href="/resume.pdf" download="Jaxson-Robson-Resume.pdf">`. Visiting `/resume` redirects
to the PDF.

## Deployment

Deployed on Vercel. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://jaxsonrobson.com`) for
canonical URLs, the sitemap, and social previews.

## Project structure

- `src/content/profile.ts`: all site and resume content
- `src/app/page.tsx`: the homepage (intro, experience, education, skills, contact)
- `src/app/resume.pdf/route.ts`: the PDF resume endpoint
- `src/components/ResumeDocument.tsx`: the PDF layout
- `next.config.mjs`: redirects from the old site's pages
- `docs/genai-process-log.md`: how this version was built with generative AI
