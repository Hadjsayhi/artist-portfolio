# Zacharo Karakonstanti · Artist Portfolio

A Next.js and TypeScript portfolio with shared views for English and Greek.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [the English homepage](http://localhost:3000/) or [the Greek homepage](http://localhost:3000/el). The page header switches to the equivalent route.

## Checks

```sh
npm run lint
npm run build
npm run start
```

Review the gallery, an artwork and About/Contact in both languages on mobile and desktop. On an artwork page, open the full-screen viewer, navigate with the arrow keys and press Escape to close.

## Content

- `src/data/artworks.ts` and `src/data/collections.ts`: the existing collections and artwork records.
- `public/artworks/`: images already in the portfolio.
- `src/data/locale.ts`: interface labels and language-aware links.
- `src/views/About.tsx` and `src/views/Contact.tsx`: biography and contact information.

Artwork and collection titles retain their supplied spelling. The website links to external shops; it does not accept payments.

Before public launch, confirm the artist's preferred Greek and Latin display names, final bio, featured artwork (currently Hold Me Tight for review), and launch collection selection. This branch uses the data shipped with GitHub `main`; it does not configure or migrate Sanity. Review newer local CMS work before merging.
