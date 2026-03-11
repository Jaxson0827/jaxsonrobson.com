# Jaxson Robson — Personal Site

A professional personal website built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Deployment

Deploy to [Vercel](https://vercel.com) with one click. The project is configured for the Vercel platform.

**Environment variable:** Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://jaxsonrobson.com`) for SEO metadata, sitemap, and canonical URLs.

For contact form delivery, set `CONTACT_FORM_WEBHOOK_URL` to your endpoint (Formspree, automation webhook, or your own API). The form sends JSON payloads to this URL.

## Project Structure

- `src/app/` — Next.js App Router pages and layout
- `src/components/` — React components (Header, Footer, homepage sections)
- `src/content/` — Local content files (projects, reading, resume, summary)
