# hasselpunk.com (`augustohassel.github.io`)

Sitio web personal, portfolio profesional y blog de **Augusto Hassel** ([www.hasselpunk.com](https://www.hasselpunk.com)).

Construido con **Astro 5** (SSG), **Tailwind CSS** bajo principios de **Material Design 3** y desplegado automáticamente en **GitHub Pages**.

## Idiomas y Feeds RSS

El blog está disponible en tres idiomas con metadatos Open Graph / Twitter, JSON-LD, sitemap i18n y feeds RSS dedicados:

| Idioma | Blog | Feed RSS |
| :--- | :--- | :--- |
| Español (default) | [www.hasselpunk.com/blog/](https://www.hasselpunk.com/blog/) | [`/rss.xml`](https://www.hasselpunk.com/rss.xml) |
| English | [www.hasselpunk.com/en/blog/](https://www.hasselpunk.com/en/blog/) | [`/en/rss.xml`](https://www.hasselpunk.com/en/rss.xml) |
| Deutsch | [www.hasselpunk.com/de/blog/](https://www.hasselpunk.com/de/blog/) | [`/de/rss.xml`](https://www.hasselpunk.com/de/rss.xml) |

Otros artefactos de descubrimiento público:
- Sitemap: [`/sitemap-index.xml`](https://www.hasselpunk.com/sitemap-index.xml)
- Robots: [`/robots.txt`](https://www.hasselpunk.com/robots.txt)
- Contexto para LLMs: [`/llms.txt`](https://www.hasselpunk.com/llms.txt)

## Series y Artículos Destacados

- **Monstruito / IA aplicada**: artículos sobre construcción de agentes, delegación de pensamiento y economía de herramientas de IA (`bringing-the-little-monster-to-life`, `thinking-cannot-be-delegated`, `nobody-pays-20-dollars-for-the-ai-they-use`).
- **Parra**: retrospectiva técnica y lecciones aprendidas (`farewell-to-parra-lessons-learned`).
- **Skydive**: cambio de paradigma en paracaidismo y tecnología (`skydive-paradigm-shift`).
- **Archivo / R & Shiny**: publicaciones históricas en español sobre Shiny, Docker y Google Cloud.

## Desarrollo Local

```bash
npm install
npm run dev       # Servidor local en http://localhost:4321
npm run build     # astro check + astro build + scripts/check-links.mjs
```

## Distribución Orgánica

La sindicación hacia **Dev.to** y **Hashnode** es *opt-in* por artículo (`syndicate: true` en el frontmatter de posts en inglés) y siempre crea borradores (`published: false`) preservando `canonical_url` hacia `www.hasselpunk.com`.

- Script idempotente: `node scripts/syndicate.mjs --dry-run`
- Workflows: [`.github/workflows/syndicate.yml`](.github/workflows/syndicate.yml) y [`.github/workflows/indexnow.yml`](.github/workflows/indexnow.yml)
- Runbook completo y checklist operativo: [`docs/distribucion.md`](docs/distribucion.md)
