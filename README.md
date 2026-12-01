# Gabi Garcia · Portfolio

**Live: https://portfolio-gabigarcia.vercel.app** · [English version](https://portfolio-gabigarcia.vercel.app/en)

My portfolio as a full-stack developer: the projects I ship, small features I can add to a client's site (the Lab), and demo sites built for real kinds of businesses. Each demo has its own visual identity, taken from the business it is for, instead of a generic template.

## What's inside

- **[RongAlong](https://portfolio-gabigarcia.vercel.app/projetos/rongalong)** case study: my app for singing Thai songs, with AI romanization that flags the lines it isn't sure about.
- **[Kissa](https://portfolio-gabigarcia.vercel.app/demos/kissa)**: demo site for a Japanese neighbourhood café, with menu, the space and a real map.
- **[Prumo](https://portfolio-gabigarcia.vercel.app/demos/prumo)**: demo site for a clinical pilates studio. Its AI assistant (Claude Haiku) answers the front-desk questions from the studio's own info, ends every answer with a booking button, and logs usage in Supabase.
- **[Lab](https://portfolio-gabigarcia.vercel.app/lab)**: small interactive features a business can add to its site.
- Portuguese and English versions of everything, light and dark theme, SEO and link previews.

**Stack:** Next.js (App Router), TypeScript, plain CSS with design tokens, Claude API, Supabase, Vercel.

AI helps me build faster; I review and test everything that goes live.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Add a project

1. Open `content/projects.ts` and copy an entry.
2. Fill both languages (`pt` and `en`), the stack and the links.
3. Pick a cover in `components/Cover.tsx`, or add a new one (a drawn sketch, or swap it for a real screenshot in `public/`).
4. Add `caseStudy` if the project deserves its own page (`/projetos/<slug>` and `/en/projects/<slug>`).

All text that isn't about a project lives in `lib/i18n.ts`.

## Design

Colors, fonts and components follow the "Gabi Garcia" design system: paper background, violet brand, peach blocks, one coral accent, Archivo + DM Sans + JetBrains Mono. Tokens are at the top of `app/globals.css`, with a dark theme that follows the visitor's system setting.

## Deploy

Import the repository in Vercel (no environment variables needed). Every push to `main` goes to production; every branch gets a preview link. The site lives at https://portfolio-gabigarcia.vercel.app. If it moves to a custom domain, set `NEXT_PUBLIC_SITE_URL` in Vercel (or change the default in `lib/meta.ts`).
