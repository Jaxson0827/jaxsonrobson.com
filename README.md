# jaxsonrobson.com

Personal site for Jaxson Robson: projects, experience, and a downloadable resume.
Built with Next.js (App Router), TypeScript, Tailwind CSS, and `@react-pdf/renderer`.

**This repo is the one that deploys to the live site.** Pushing to `main` publishes to
https://www.jaxsonrobson.com. The older `personal-site` repo is not connected to it.

## Updating content

**All content lives in [`src/content/profile.ts`](src/content/profile.ts).** That one file
feeds the homepage, the PDF resume at `/resume.pdf`, search results, and link previews, so
they can't disagree. Edit it, push, and Vercel rebuilds everything.

To add a project, add an entry to `projects` and put its screenshot (1.6:1, about 1400px
wide, `.webp`) in `public/projects/`. The first project in the list gets the large spot.

This repository is public. Don't add a street address, a phone number, or anything
confidential to an employer.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # production build (also renders /resume.pdf)
```

No environment variables are needed. `NEXT_PUBLIC_SITE_URL` can override the site address.

## Where things are

- `src/content/profile.ts`: all site and resume content
- `src/app/page.tsx`: the homepage
- `src/components/NameArt.tsx`: the name in the hero, traced like a cut path on load
- `src/content/nameArt.ts`: the letter outlines it draws
- `src/components/ResumeDocument.tsx`: the PDF layout (keep it to one page)
- `src/app/opengraph-image.tsx`: the link preview image
- `next.config.mjs`: redirects from the old site's pages
- `docs/genai-process-log.md`: how this version was built with generative AI

The typeface is Archivo, used under the SIL Open Font License.
