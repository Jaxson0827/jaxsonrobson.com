# jaxsonrobson.com

Personal site for Jaxson Robson: what he's built, what he does, and how to reach him.
Built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP, and Lenis.

**This repo is the one that deploys to the live site.** Pushing to `main` publishes to
https://www.jaxsonrobson.com. The older `personal-site` repo is not connected to it.

## Updating content

**All content lives in [`src/content/profile.ts`](src/content/profile.ts).** That one file
feeds the homepage, search results, and link previews, so they can't disagree. Edit it,
push, and Vercel rebuilds everything.

To add a project, add an entry to `projects` and put its screenshot (1.6:1, about 1400px
wide, `.webp`) in `public/projects/`. The first three projects also float past in the intro.

This repository is public. Don't add a street address, a phone number, or anything
confidential to an employer.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # production build
```

No environment variables are needed. `NEXT_PUBLIC_SITE_URL` can override the site address.

## Where things are

- `src/content/profile.ts`: all site content
- `src/app/page.tsx`: the homepage, section by section
- `src/components/ScrollEffects.tsx`: all scroll motion, driven by `data-` attributes on the page
- `src/components/Header.tsx`: the header and full-screen menu
- `src/app/opengraph-image.tsx`: the link preview image
- `next.config.mjs`: redirects from the old site's pages
- `docs/genai-process-log.md`: how this version was built with generative AI

The design follows the system of ollivere.co: Lora and Lato (both under the SIL Open Font
License), cream `#F7F7EF`, and near-black `#252222`. Motion respects the visitor's
reduced-motion setting. The favicon is a "J" from Fraunces Black (also SIL Open Font
License) in rust `#C4471B`, in `src/app/icon.svg`, with `favicon.ico` and `apple-icon.png`
copies for older browsers and phone home screens.
