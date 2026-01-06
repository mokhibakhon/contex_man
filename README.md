# AICA Website

Modern multi-page website for the Central Asian Association for Artificial Intelligence (AICA).

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Content editing

- **Programs:** `content/programs.json`
- **Events:** `content/events.json`
- **Insights (MDX):** `content/insights/*.mdx`
- **Translations:** `content/i18n/*.json`

## Notes

- Tailwind design tokens are defined in `tailwind.config.ts`.
- The contact and residency forms submit to dummy API routes under `app/api`.
