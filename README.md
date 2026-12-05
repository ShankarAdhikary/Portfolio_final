# Shankar Adhikary | Cybersecurity Portfolio

A responsive, single-page portfolio for Shankar Adhikary, a cybersecurity student focused on offensive security, OSINT, digital investigations, and security tools.

## Features

- Portfolio sections for projects, experience, skills, TryHackMe, education, certifications, writing, and contact.
- A cinematic portrait intro with a skip option and reduced-motion support.
- Project workflow diagrams that animate as they enter the viewport, with reduced-motion support.
- Responsive navigation, scroll progress, and a back-to-top button.
- Medium articles loaded through an RSS-to-JSON service.
- TryHackMe statistics displayed as a dated snapshot, with a link to the live profile.
- A contact form that opens a prefilled email draft in the visitor's email application.
- SEO metadata, sitemap, robots rules, and security response headers.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion and Three.js
- Lucide React
- Vitest and React Testing Library

## Getting started

Install dependencies and start the development server from the project root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is in use, Next.js will choose another available port.

## Optional environment variables

The site runs locally without an environment file. Set these in `.env.local` when you need to customize deployment or external integrations:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site origin used for metadata and SEO URLs. Set this to the deployed site URL. |
| `NEXT_PUBLIC_MEDIUM_RSS_URL` | Medium RSS feed URL. Defaults to the portfolio owner's Medium feed. |
| `NEXT_PUBLIC_RSS_API_URL` | RSS-to-JSON service URL. Defaults to `https://api.rss2json.com/v1/api.json`. |
| `NEXT_PUBLIC_MEDIUM_URL` | Medium profile link shown in the writing section. |
| `NEXT_PUBLIC_CLARITY_ID` | Optional Microsoft Clarity project ID. |

Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Do not put secrets in them.

## Commands

```bash
npm run dev       # Start the development server
npm run lint      # Run ESLint
npx vitest run    # Run component tests
npm run build     # Create a production build
npm start         # Start the production server
```

## Contact form and data

This portfolio does not require an application backend, database, or admin dashboard. The contact form prepares a `mailto:` message and does not store submissions. The blog feed depends on the configured RSS-to-JSON service and network access. TryHackMe statistics are a dated snapshot; use the profile link for current values.

## Project structure

```text
src/
  app/                  Next.js route, metadata, SEO files, and global styles
  components/           Page sections and shared UI
    __tests__/          Component tests
  hooks/                Reusable React hooks
  lib/                  Shared configuration and utilities
public/                 Static images, documents, and icons
```

## License

See [LICENSE](./LICENSE) for the license terms.
