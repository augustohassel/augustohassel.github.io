---
description: 'Directrices de desarrollo Astro 5, TypeScript y Material Design 3 para HasselPunk: arquitectura SSG, tokens M3, i18n, SEO, validación local y criterios de simplificación.'
applyTo: 'src/**/*.astro, src/**/*.ts, src/**/*.css, astro.config.mjs, tailwind.config.mjs, tsconfig.json'
---

# Directrices de desarrollo: Astro 5, TypeScript y Material Design 3

Convenciones técnicas y criterios de calidad para el código web estático (SSG) de `www.hasselpunk.com`.

## Arquitectura y diseño

- Mantener generación estática pura (`output: 'static'` en `astro.config.mjs`) sin introducir frameworks JS de cliente (React/Vue/Svelte) ni librerías pesadas en runtime cuando HTML estático, CSS o un script inline mínimo resuelven el caso.
- Separar responsabilidades por capa:
  - `src/layouts/`: estructura documental, metadatos SEO/OG/JSON-LD, `hreflang`, GA4 condicional y script anti-FOUC.
  - `src/components/`: piezas UI reutilizables con tokens semánticos Material Design 3 y accesibilidad WCAG 2.1 AA (`aria-*`, navegación por teclado, `forced-colors: active` y `prefers-reduced-motion`).
  - `src/utils/`: lógica pura y determinista de blog (`blog.ts`), fechas (`date.ts`) y SEO/JSON-LD (`seo.ts`).
  - `src/i18n/`: configuración, diccionarios tipados y resolución de rutas (`es` por defecto con `prefixDefaultLocale: false`, `en`, `de`).
  - `src/content.config.ts`: contrato único de Content Collections con esquemas Zod estrictos.
- Preservar intactos `public/CNAME` y los slugs históricos en español (`/blog/<slug>/`); nunca romper URLs existentes ni modificar `legacy-content/`.
- Mantener `local` y `legacy-content` excluidos en `tsconfig.json` para evitar fallos de memoria (OOM) en `astro check`.

## Patrones esperados (Do / Don't)

- **Hacer (Do):**
  - Respetar `astro/tsconfigs/strict` y prohibir `any` explícito en todo código nuevo (`.ts` y `.astro`). Para propagar atributos HTML (`...rest`) en componentes Astro nuevos, usar `HTMLAttributes<...>` de `astro/types` o `Record<string, unknown>`.
  - Usar exclusivamente tokens semánticos M3 (`bg-md-*`, `text-md-*`, `border-md-*`, `shadow-m3-*`) definidos en `tailwind.config.mjs` y `src/styles/global.css`, conforme a `docs/glosario.md` y `docs/decisiones/0001-sistema-de-diseno-m3-y-theming.md`.
  - Al modificar `src/components/AboutMe.astro` o `src/components/ContactSection.astro`, migrar oportunistamente los colores raw heredados (`bg-emerald-500`, `text-emerald-300`) a tokens semánticos `md-*`.
  - Mantener la fuente `Inter` auto-hospedada mediante `@fontsource/inter` sin cargar fuentes externas de terceros.
  - Usar `const` por defecto, tipado explícito en firmas públicas y exportación nombrada clara en `src/utils/` y `src/i18n/`.
- **Evitar (Don't):**
  - Introducir clases de colores hardcodeados de Tailwind (`bg-slate-*`, `text-emerald-*`, `bg-white`, `text-black`) en código nuevo.
  - Incrustar iframes pesados de terceros (por ejemplo reproductores de YouTube) que degraden rendimiento o privacidad.
  - Emitir scripts de analítica en entornos locales o previews de PR: GA4 solo puede cargarse cuando `import.meta.env.PUBLIC_GA_MEASUREMENT_ID` cumple `^G-[A-Z0-9]+$`, manteniendo `analytics_storage: 'granted'` y señales publicitarias en `'denied'` (ver `ADR 0002`).
  - Usar `catch` vacíos que oculten fallos lógicos en tiempo de compilación (reservar fallbacks silenciosos únicamente a APIs de navegador restringidas como `localStorage`).
- **Comentarios:** comentar únicamente el porqué (decisiones técnicas, guardas anti-FOUC, restricciones de navegadores o SEO); evitar banners decorativos, código comentado y comentarios que repiten lo obvio.

## Manejo de errores y casos borde

- En scripts de cliente (`<script is:inline>`), encapsular accesos a `localStorage`, `navigator.clipboard` o APIs del navegador en `try/catch` con fallback degradado seguro para entornos No-JS o restringidos (`SecurityError`).
- En utilidades de fecha (`src/utils/date.ts`), validar entradas nulas, vacías o `NaN` retornando fallbacks localizados sin lanzar excepciones que rompan el build.
- En utilidades SEO (`src/utils/seo.ts`), codificar rutas con espacios o caracteres especiales (especialmente archivos históricos de 2020) mediante `new URL(...)`, aplicar fallback a `/img/og-default.jpg` y escapar `<` como `\u003c` al serializar JSON-LD para prevenir cierre prematuro de `<script>` o XSS.
- En i18n (`src/i18n/utils.ts` y `src/utils/blog.ts`), contemplar siempre artículos sin traducción en `en`/`de` aplicando fallback seguro hacia `/en/blog/` o `/de/blog/` para evitar 404.

## Datos, consultas y librerías compartidas

- Reutilizar siempre los helpers existentes antes de crear utilidades nuevas:
  - Fechas UTC deterministas: `src/utils/date.ts` (`Intl.DateTimeFormat` con `timeZone: 'UTC'`; no agregar `date-fns`, `dayjs` ni `moment`).
  - URLs, series, relacionados, RSS y rutas estáticas de posts: `src/utils/blog.ts`.
  - URLs absolutas y grafos Schema.org: `src/utils/seo.ts`.
  - Traducciones y cambio de idioma: `src/i18n/` (`useTranslations`, `getLocalizedPath`, `getSwitchLocalePath`).
- Leer variables de entorno únicamente desde `import.meta.env` (prefijo `PUBLIC_` solo para valores públicos explícitos como `PUBLIC_GA_MEASUREMENT_ID`); nunca hardcodear tokens ni credenciales.

## Pruebas y validación

- Compuerta obligatoria antes de dar por completo cualquier cambio web o abrir PR:
  - `npm run build` (ejecuta `astro check && astro build && node scripts/check-links.mjs`, validando tipos, compilación estática, enlaces internos, `CNAME`, `robots.txt`, `llms.txt`, `sitemap-index.xml`, los 3 feeds RSS y URLs absolutas de `og:image`/`twitter:image`).
- Chequeo rápido de tipos durante el desarrollo: `npm run check`.
- Si se incorpora lógica pura nueva con casos borde no triviales en `src/utils/` o `src/i18n/`, acompañar opcionalmente con pruebas livianas ejecutables mediante `node --test` (nativo de Node 22, sin agregar frameworks pesados de testing).

## Criterios de simplificación

- **Simplificar activamente en el `git diff`:**
  - Duplicación de lógica ya cubierta por `src/utils/{blog,date,seo}.ts` o `src/i18n/`.
  - Anidamientos profundos reemplazables por retornos anticipados (*guard clauses*).
  - Código muerto, props sin uso, reglas CSS redundantes y JavaScript de cliente resoluble en build estático o CSS puro.
- **Evitar al simplificar:**
  - Crear helpers genéricos o capas de abstracción especulativas para un único punto de uso.
  - Refactorizar componentes existentes no tocados por el diff (incluidos los `[key: string]: any` heredados en `Badge`, `Button` o `Card` si esos archivos no forman parte del cambio).
  - Alterar `legacy-content/`, slugs históricos del blog o `public/CNAME`.
