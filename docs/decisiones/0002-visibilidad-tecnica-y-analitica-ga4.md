# 0002: Visibilidad Técnica Estática y Analítica Condicional GA4

- **Fecha**: 2026-12-18 (enmendada el 2026-12-18)
- **Estado**: Aceptada (enmendada para habilitar `analytics_storage: 'granted'`)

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
- **Google Analytics 4 condicional (analítica habilitada, señales publicitarias denegadas)**:
  - `BaseLayout.astro` inyecta `gtag.js` únicamente cuando `import.meta.env.PUBLIC_GA_MEASUREMENT_ID` está definido con formato válido (`G-*`).
  - Antes de cargar `gtag.js`, se declara `gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })`.
  - El workflow `.github/workflows/deploy.yml` expone `PUBLIC_GA_MEASUREMENT_ID` únicamente en compilaciones de producción sobre `master` (nunca en `pull_request`), leyendo `vars.PUBLIC_GA_MEASUREMENT_ID`.
- **Auditoría automatizada en build**:
  - `scripts/check-links.mjs` valida tanto enlaces internos como la presencia de artefactos críticos (`CNAME`, `robots.txt`, `llms.txt`, `sitemap-index.xml`, `rss.xml`, `en/rss.xml`, `de/rss.xml`) y que todo `og:image` / `twitter:image` emitido sea una URL absoluta `https://`.

## Enmienda (2026-12-18): Cambio de `analytics_storage` de `'denied'` a `'granted'`
Tras el primer despliegue a producción se verificó que GA4 con `analytics_storage: 'denied'` permanente envía pings sin cookies (`gcs=G100`) que **no aparecen en Tiempo Real ni en reportes estándar**, porque Google exige para *Behavioral Modeling* un umbral mínimo de 1.000 eventos/día denegados y 1.000 usuarios/día con consentimiento otorgado (`granted`) durante 7 días. Para habilitar métricas reales en un blog personal manteniendo bloqueado todo seguimiento publicitario, se enmendó `BaseLayout.astro` fijando `analytics_storage: 'granted'` y conservando `ad_storage`, `ad_user_data` y `ad_personalization` en `'denied'`.

## Consecuencias y Trade-offs
- **Positivas**: Estadísticas reales y en Tiempo Real visibles desde la primera visita en producción, cero señales ni cookies publicitarias, cero rastreadores en local y PRs, artefactos SEO/RSS/JSON-LD verificados automáticamente en cada `npm run build` y preservación intacta de `CNAME` y slugs históricos.
- **Trade-offs**: GA4 utiliza cookies analíticas de primera parte (`_ga`). Si en el futuro se requiere cumplimiento formal estricto de consentimiento previo (GDPR/ePrivacy en la UE), deberá añadirse un aviso mínimo de cookies con `gtag('consent', 'update', ...)` o migrar a una alternativa cookieless nativa (p. ej. GoatCounter o Cloudflare Web Analytics). Además, la activación efectiva en producción depende de que `PUBLIC_GA_MEASUREMENT_ID` esté definido en las Variables del repositorio en GitHub Actions.
