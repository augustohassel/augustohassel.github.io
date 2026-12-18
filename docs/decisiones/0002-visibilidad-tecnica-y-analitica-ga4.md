# 0002: Visibilidad Técnica Estática y Analítica Condicional GA4 (Consent Mode v2 Cookieless)

- **Fecha**: 2026-12-18
- **Estado**: Aceptada

## Contexto y Problema
El sitio personal y blog multilingüe de Augusto Hassel (`www.hasselpunk.com`) necesitaba infraestructura completa de visibilidad orgánica (sitemap i18n, `robots.txt`, `llms.txt`, feeds RSS por idioma, metadatos Open Graph/Twitter absolutos y datos estructurados JSON-LD) junto con métricas básicas de tráfico en producción. Sin embargo, incorporar analítica web en un sitio estático con versión en alemán (`/de/`) y postura *privacy-first* plantea tensiones entre visibilidad de audiencia, cumplimiento normativo (GDPR/ePrivacy), rendimiento y limpieza de entornos de desarrollo y Pull Requests.

## Alternativas Evaluadas
1. **Google Analytics 4 tradicional con cookies activas y banner de consentimiento (CMP)**:
   - *Ventajas*: Medición completa a nivel de sesión y usuario recurrente desde el primer día.
   - *Desventajas*: Obliga a introducir un banner invasivo de cookies (especialmente crítico en `/de/`), añade JavaScript de terceros de gestión de consentimiento y contradice la filosofía minimalista y *privacy-first* del sitio.
2. **Analítica sin cookies de terceros pagos (Plausible / Fathom) o auto-hospedada (Umami)**:
   - *Ventajas*: Excelente enfoque de privacidad sin banners.
   - *Desventajas*: Implica costo recurrente mensual o mantenimiento de infraestructura backend externa (contradiciendo la simplicidad Zero-Backend de GitHub Pages).
3. **Visibilidad técnica 100% estática en build + GA4 condicional con Consent Mode v2 sin cookies por defecto**:
   - *Ventajas*: Cero costo de infraestructura, cero scripts externos en desarrollo local y Pull Requests (activado solo en builds de producción mediante `vars.PUBLIC_GA_MEASUREMENT_ID`), cumplimiento sin cookies por defecto (`analytics_storage: 'denied'`, `ad_storage: 'denied'`, `ad_user_data: 'denied'`, `ad_personalization: 'denied'`), y total compatibilidad con el pipeline estático de Astro 5 + GitHub Pages.
   - *Desventajas*: Los datos en GA4 son agregados y modelados (menor granularidad individual que con cookies habilitadas), y requiere cargar manualmente `PUBLIC_GA_MEASUREMENT_ID` en GitHub Actions Variables.

## Decisión Adoptada
Se adopta la **Alternativa 3**:
- **SEO y descubrimiento 100% estáticos en tiempo de compilación**:
  - `@astrojs/sitemap` configurado con soporte i18n (`es-AR`, `en-US`, `de-DE`), `public/robots.txt` y `src/pages/llms.txt.ts` generado dinámicamente desde la colección `blog`.
  - `@astrojs/rss` con tres endpoints independientes (`/rss.xml`, `/en/rss.xml`, `/de/rss.xml`) filtrados estrictamente a los artículos nativos de cada idioma.
  - Centralización en `src/utils/seo.ts` de resolución segura de URLs absolutas (`new URL(...)` con codificación automática de rutas con espacios y fallback a `/img/og-default.jpg`) y serialización JSON-LD escapando `<` como `\u003c` (`Person`, `WebSite`, `BlogPosting`, `BreadcrumbList`).
- **Google Analytics 4 condicional y cookieless por defecto**:
  - `BaseLayout.astro` inyecta `gtag.js` únicamente cuando `import.meta.env.PUBLIC_GA_MEASUREMENT_ID` está definido con formato válido (`G-*`).
  - Antes de cargar `gtag.js`, se declara `gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })`.
  - El workflow `.github/workflows/deploy.yml` expone `PUBLIC_GA_MEASUREMENT_ID` únicamente en compilaciones de producción sobre `master` (nunca en `pull_request`), leyendo `vars.PUBLIC_GA_MEASUREMENT_ID`.
- **Auditoría automatizada en build**:
  - `scripts/check-links.mjs` valida tanto enlaces internos como la presencia de artefactos críticos (`CNAME`, `robots.txt`, `llms.txt`, `sitemap-index.xml`, `rss.xml`, `en/rss.xml`, `de/rss.xml`) y que todo `og:image` / `twitter:image` emitido sea una URL absoluta `https://`.

## Consecuencias y Trade-offs
- **Positivas**: Cero rastreadores en local y PRs, sin banners invasivos de cookies, artefactos SEO/RSS/JSON-LD verificados automáticamente en cada `npm run build` y preservación intacta de `CNAME` y slugs históricos.
- **Trade-offs**: Si en el futuro se requiere medición basada en cookies con consentimiento explícito, deberá incorporarse un mecanismo de actualización de consentimiento (`gtag('consent', 'update', ...)`). Además, la activación efectiva en producción depende de que `PUBLIC_GA_MEASUREMENT_ID` esté definido en las Variables del repositorio en GitHub Actions.
