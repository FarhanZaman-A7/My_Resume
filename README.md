# Farhan Zaman Aurko — Portfolio

Personal portfolio website built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

No environment variables are required for the current version.

## Updating Content

All portfolio copy, links, and project entries live in `src/data/`:

- `src/data/profile.ts` — Name, headline, bio, GSTU education entry, email, and social URLs (`github` and `linkedin` stay hidden while empty).
- `src/data/projects.ts` — Featured projects and case studies (`status: 'draft'` keeps unfinished entries like Nexus Pay out of the public UI).
- `src/data/achievements.ts` — Hackathon awards, finalist appearances, and competitive programming practice.
- `src/data/skills.ts` — Grouped technical skills without proficiency percentages.
- `src/data/learning.ts` — Currently exploring topics and honest status labels.

## Assets

Organized media folders are located under `public/images/` (`profile/`, `projects/`, `achievements/`), `public/icons/`, and `public/og/`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Deploy using the default build command (`npm run build`) and output settings.
