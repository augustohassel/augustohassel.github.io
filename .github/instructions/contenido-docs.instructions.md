---
description: 'Directrices para artículos del blog multilingüe y documentación en HasselPunk: frontmatter, slugs históricos, i18n, glosario, ADRs y simplificación.'
applyTo: 'src/content/blog/**/*.md, src/content/blog/**/*.mdx, docs/**/*.md, README.md'
---

# Directrices de desarrollo: Contenido Editorial y Documentación

Convenciones técnicas y de mantenimiento para los artículos del blog (`src/content/blog/`) y la documentación del repositorio (`docs/`, `README.md`).

## Arquitectura y diseño

- Mantener una única fuente de verdad por tipo de documento y enlazar en lugar de duplicar:
  - `docs/glosario.md`: entidades de dominio, jerga y definiciones del proyecto (actualizado en el momento en que se aclara o define un término nuevo).
  - `docs/decisiones/NNNN-<titulo>.md`: ADRs ligeros para elecciones técnicas difíciles de revertir surgidas de evaluar alternativas reales.
  - `docs/distribucion.md`: runbook operativo de SEO, indexación y sindicación orgánica.
  - `README.md`: guía de arranque, desarrollo local, Devcontainer y comandos vigentes.
- En el blog (`src/content/blog/`), respetar la arquitectura multilingüe (`es`, `en`, `de`) definida en `src/content.config.ts`:
  - Preservar intactos todos los slugs históricos publicados (especialmente artículos de archivo 2020) para no romper enlaces externos.
  - Enlazar versiones traducidas de un mismo artículo mediante el mismo `translationKey` y declarar explícitamente `lang: 'es' | 'en' | 'de'`.
  - Mantener `legacy-content/` como archivo histórico de solo referencia sin modificarlo.

## Patrones esperados (Do / Don't)

- **Hacer (Do):**
  - Respetar el esquema de frontmatter de `src/content.config.ts`: `title`, `description`, `date` (`YYYY-MM-DD`), `author`, `tags`, `category`, `lang`, y opcionalmente `image`, `featured`, `translationKey`, `series`, `seriesOrder`, `syndicate`.
  - Mantener `syndicate: false` (valor por defecto) salvo habilitación explícita *opt-in* en artículos en inglés (`lang: 'en'`).
  - Usar rutas absolutas desde raíz (`/img/...`) para imágenes y enlaces internos del sitio para que sean verificados por `scripts/check-links.mjs` y reescritos correctamente por `scripts/syndicate.mjs`.
  - Mantener Markdown limpio: encabezados jerárquicos sin saltos arbitrarios, bloques de código con lenguaje declarado y cerrados correctamente, y tablas bien formadas.
- **Evitar (Don't):**
  - Renombrar o borrar slugs de artículos ya publicados en `master`.
  - Incluir credenciales, tokens personales, correos privados no públicos o datos sensibles en artículos, ejemplos o runbooks.
  - Duplicar reglas completas de `AGENTS.md`, `docs/glosario.md` o ADRs en múltiples documentos cuando basta una referencia con enlace.
- **Comentarios:** evitar comentarios HTML residuales o notas de borrador (`TODO`, texto sin traducir) en artículos publicados.

## Manejo de errores y casos borde

- Usar formato ISO estricto `YYYY-MM-DD` en `date` para garantizar el parseo determinista UTC en `src/utils/date.ts` y evitar desfases `off-by-one`.
- Si un artículo en inglés con `syndicate: true` incluye bloques ```` ```mermaid ````, verificar mediante dry-run que se inserte la nota hacia la versión interactiva en `www.hasselpunk.com`.
- Al agregar `series`, asignar `seriesOrder` entero positivo consistente dentro del mismo idioma para evitar ordenamientos ambiguos.
- Al referenciar imágenes en frontmatter (`image`) o cuerpo del post, verificar que el archivo exista bajo `public/` y no tenga rutas rotas.

## Datos, consultas y librerías compartidas

- Cualquier término nuevo de arquitectura o producto introducido en documentación o artículos estructurales debe verificarse contra `docs/glosario.md` para evitar contradicciones terminológicas.
- Referenciar los comandos reales vigentes en `package.json` (`npm run dev`, `npm run check`, `npm run build`, `npm run check:links`, `node scripts/syndicate.mjs --dry-run`) y no scripts inexistentes.

## Pruebas y validación

- Al agregar o editar artículos en `src/content/blog/`:
  - Ejecutar `npm run build` para validar el esquema Zod de Content Collections, enlaces internos, `llms.txt`, feeds RSS por idioma y metadatos `og:image`/`twitter:image`.
  - Si el artículo tiene `syndicate: true`, ejecutar además `node scripts/syndicate.mjs --dry-run --slug=<slug>`.
- Al editar `docs/**/*.md` o `README.md`: verificar que todos los enlaces relativos apunten a archivos existentes y que los comandos documentados coincidan con el repositorio real.

## Criterios de simplificación

- **Simplificar activamente en el `git diff`:**
  - Secciones duplicadas entre `README.md` y `docs/`, consolidando una única fuente de verdad con enlaces.
  - Redacción redundante o checklists desactualizados dentro de los documentos modificados.
- **Evitar al simplificar:**
  - Reescribir estilo o voz editorial de artículos ya publicados fuera del alcance del cambio.
  - Eliminar contexto histórico de ADRs aceptados (las modificaciones a decisiones previas se registran como enmiendas fechadas, como en `ADR 0002`).
