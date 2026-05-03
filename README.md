# ameen-shaik-portfolio

Personal portfolio website for **Ameen Shaik** — Senior Data Engineer specializing in cloud-native lakehouse architecture, Azure pipelines, and scalable BI systems.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** (Syne, Space Mono, DM Sans)

## Design

- Dark-mode only, terminal-inspired aesthetic
- Animated network graph hero (canvas)
- Monospace + display font pairing for technical credibility
- Accent: `#00e5cc` (cyan) with gradient highlights

## Sections

1. **Hero** — animated tagline, network canvas, key stats
2. **About** — bio, education, pipeline flow diagram
3. **Projects** — 3 featured projects with metrics + 1 research paper
4. **Experience** — vertical timeline, 4 roles with stack tags
5. **Skills** — proficiency bars + categorized tech stack
6. **Contact** — email CTA, social links, availability badge

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

## Customization

All content lives in `src/lib/data.ts` — edit that single file to update:
- Profile info, taglines, contact details
- Project descriptions and metrics
- Experience history
- Skills and certifications

No environment variables required. No external APIs called at runtime.
