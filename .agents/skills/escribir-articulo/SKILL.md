---
name: escribir-articulo
description: Redacta, itera y valida artículos para el blog de hasselpunk.com con la voz editorial 2026 de Augusto Hassel, cumpliendo el esquema Zod de Astro, frontmatter YAML inline compatible con sindicación, i18n (es/en/de), manejo seguro de portada y validación local obligatoria.
---

# Skill: `escribir-articulo`

Guía de punta a punta para redactar, iterar, transcrear y validar artículos del blog en `src/content/blog/` para [www.hasselpunk.com](https://www.hasselpunk.com), preservando la voz editorial contemporánea 2026 del autor y el contrato técnico del repositorio.

> **Nota:** Esta skill es local al repositorio (`.agents/skills/escribir-articulo/`). Antes de ejecutar cualquier fase, leer completa la guía de referencia [references/guia-de-voz.md](references/guia-de-voz.md) y verificar los conceptos de dominio en `docs/glosario.md`.

---

## Reglas Duras (Innegociables)

1. **Cero invenciones:** Nunca inventar anécdotas personales, proyectos, citas, fechas ni cifras atribuidas a Augusto Hassel. Si faltan insumos reales, frenar en briefing/sparring.
2. **Aprobación antes de escribir archivos:** El borrador en español (`es`) se redacta e itera íntegramente en la conversación; recién se crea `src/content/blog/<slug-es>.md` cuando el autor aprueba el texto.
3. **Sin sobrescritura silenciosa:** Nunca sobrescribir un archivo existente en `src/content/blog/` ni reutilizar un `translationKey` de otro artículo distinto.
4. **Cero secretos y cero marcas residuales:** Nunca incluir credenciales, tokens, correos privados, `TODO` ni comentarios HTML residuales en artículos publicados.
5. **Sin `git push` ni sindicación live automática:** Nunca ejecutar `git push` ni `node scripts/syndicate.mjs` sin `--dry-run` sin autorización explícita previa del autor.

---

## Flujo de Trabajo en 6 Fases

### Fase 1 — Calibración de Voz Editorial

1. Leer completa la guía [references/guia-de-voz.md](references/guia-de-voz.md) y consultar `docs/glosario.md` para alinear nombres propios y términos del proyecto (ej. `HasselPunk`, `Astro`, `Devcontainer`, `Antigravity`, `AgentToolkit`, `Content Collections`, `Archivo / R`).
2. Muestrear en vivo los **2 a 3 artículos más recientes en español** dentro de `src/content/blog/` aplicando este filtro exacto sobre su frontmatter:
   - `lang: "es"` (o sin `lang`, por el default del esquema).
   - Excluir `category: "Archivo / R"`.
   - Excluir artículos con `date < 2026-01-01`.
   - Ordenar de forma descendente por el campo `date` del frontmatter y leer los 2–3 primeros.
3. **Caso de falla / degradación controlada (muestreo insuficiente):**
   - Si existen **menos de 2 artículos elegibles** que cumplan el criterio anterior o si ocurre un error al leer `src/content/blog/`, **no bloquear el flujo**: continuar apoyándose en [references/guia-de-voz.md](references/guia-de-voz.md) como ancla principal (incorporando el único post elegible solo si estuviera disponible y legible) e **informar explícitamente al autor** que el muestreo en vivo fue insuficiente.

---

### Fase 2 — Briefing / Sparring sin Invenciones

1. Evaluar si el pedido del autor ya incluye:
   - **Tesis o postura central** (qué quiere sostener, cuestionar o contar).
   - **Anclaje real** (experiencia vivida, experimento, proyecto, conversación o fuente verificable).
   - **Sub-registro editorial:** *Ensayo técnico-arquitectónico*, *Crónica / experiencia* o *Tutorial técnico*.
   - **Metadatos editoriales:** categoría (ej. `"Inteligencia Artificial"`, `"Emprendimiento"`), etiquetas principales y si pertenece a una serie (`series` y `seriesOrder`).
2. **Caso de falla / borde (idea cruda):**
   - Si el autor entrega solo un tema suelto o una idea cruda sin tesis, postura ni experiencia real, **detenerse antes de redactar** y formular una ronda breve de preguntas concretas (numeradas y con opción sugerida cuando corresponda) para recabar su ángulo real, ejemplos vividos, sub-registro, categoría, posible serie y enlaces/fuentes.
   - Prohibido completar los vacíos inventando anécdotas, métricas, resultados de pruebas o citas en boca del autor.

---

### Fase 3 — Esquema y Verificación de Slug / `translationKey`

1. Acordar con el autor el esquema del artículo antes de redactar el texto completo:
   - Título tentativo (`title`) y resumen (`description`).
   - Estructura de secciones usando **encabezados desde `###`** separados por líneas horizontales `---`, y **subsecciones `####`** (el layout `src/layouts/BlogPostLayout.astro` ya renderiza el título del post como `<h1>` y secciones inferiores como `<h2>`, por lo que el cuerpo del artículo nunca usa `#` ni `##`).
   - Proponer el **slug en español** en `kebab-case` localizado y sin fecha (ej. `skydive-cambio-de-paradigma`) y un **`translationKey` único** en `kebab-case` (por convención, igual al slug base en español).
2. **Verificación obligatoria de no colisión (estructura plana en `src/content/blog/`):**
   - Todos los artículos de todos los idiomas conviven como archivos planos `src/content/blog/<slug>.md` (sin subcarpetas por idioma).
   - Comprobar en `src/content/blog/` que:
     1. **Colisión global de slug:** No exista ningún archivo `src/content/blog/<slug-es>.md` (ni `.mdx`).
     2. **Colisión de `translationKey` (artículo nuevo):** Ningún archivo existente en `src/content/blog/` declare el mismo `translationKey`.
   - **Caso de falla (colisión detectada):** Bloquear inmediatamente cualquier escritura o sobrescritura, informar exactamente qué archivo o `translationKey` colisiona y proponer un slug y/o `translationKey` alternativo para acordar con el autor.

---

### Fase 4 — Redacción e Iteración en Español (`es`) y Contrato Técnico

1. **Iteración en conversación:**
   - Redactar el borrador completo en español directamente en el chat aplicando [references/guia-de-voz.md](references/guia-de-voz.md) (voseo rioplatense natural, primera persona anti-humo, párrafos cortos, negritas funcionales, citas `>` como axiomas, sin emojis en prosa y sin antipatrones de texto IA genérico).
   - Verificar consistencia terminológica contra `docs/glosario.md`.
   - Iterar con el autor hasta recibir su **aprobación explícita** antes de crear el archivo `src/content/blog/<slug-es>.md`.
2. **Contrato técnico obligatorio del frontmatter (`src/content.config.ts` + `scripts/syndicate.mjs`):**
   - Respetar todos los campos del esquema Zod de `src/content.config.ts`:
     - Obligatorios: `title`, `description`, `date` (formato ISO estricto `YYYY-MM-DD` para parseo determinista UTC en `src/utils/date.ts`), `author: "Augusto Hassel"`, `tags`, `category`, `lang: "es"`, `translationKey`.
     - Opcionales: `image`, `featured` (`true`/`false`), `series`, `seriesOrder` (entero positivo consistente dentro del mismo idioma), `syndicate` (`false` por defecto).
   - **YAML estrictamente de una sola línea por campo:** `parseFrontmatter()` en `scripts/syndicate.mjs` parsea línea por línea; por eso **todo campo debe ir en una sola línea** (ej. `tags: ["Inteligencia Artificial", "Arquitectura"]`), sin arrays multilínea (`- item`) ni bloques plegados/literales (`|` o `>`).
   - Ejemplo válido de frontmatter en `es`:

     ```yaml
     ---
     title: "Título concreto y directo del artículo"
     author: "Augusto Hassel"
     date: 2026-12-22
     featured: false
     description: "Resumen claro y honesto en 1-2 oraciones."
     tags: ["Inteligencia Artificial", "Arquitectura"]
     category: "Inteligencia Artificial"
     lang: "es"
     translationKey: "slug-base-del-articulo"
     syndicate: false
     ---
     ```

3. **Rutas, enlaces y bloques de código:**
   - Usar siempre **rutas absolutas desde raíz** para enlaces internos (`/blog/<slug>/`, `/en/blog/<slug>/`, `/de/blog/<slug>/`) e imágenes (`/img/blog/<archivo>`), para que `scripts/check-links.mjs` y `scripts/syndicate.mjs` los validen y reescriban correctamente.
   - Declarar siempre el lenguaje en los bloques de código cercados (```` ```ts ````, ```` ```bash ````, ```` ```mermaid ````) y evitar restos de borrador (`TODO`, comentarios HTML ocultos).
4. **Manejo seguro de portada (`cover`):**
   - Comprobar físicamente en disco si la imagen existe en `public/img/blog/<archivo>`.
   - **Si la portada YA existe en `public/img/blog/<archivo>`:**
     - Incluir `image: "/img/blog/<archivo>"` en el frontmatter.
     - Insertar al inicio del cuerpo (justo debajo del frontmatter, antes del primer párrafo) el bloque HTML estándar con `alt` descriptivo localizado:

       ```html
       <p align="center" class="my-6">
         <img src="/img/blog/<archivo>" alt="<descripción editorial localizada>" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
       </p>
       ```

   - **Caso de borde (si la portada aún NO existe en `public/img/blog/`):**
     - **Omitir tanto `image` del frontmatter como el bloque `<p align="center"><img></p>` del cuerpo** (`src/layouts/BlogPostLayout.astro` no renderiza `frontmatter.image` en el cuerpo y delega automáticamente el fallback `/img/og-default.jpg` a `BaseLayout.astro` para Open Graph y Twitter Cards).
     - No generar imágenes automáticamente sin pedido expreso del autor; en su lugar, preparar un **prompt editorial sugerido** (acorde a la estética arquitectónica M3 del sitio) para entregar al cierre en la Fase 6.
5. **Escritura del archivo en español:**
   - Una vez aprobado el borrador en `es`, escribir `src/content/blog/<slug-es>.md`.

---

### Fase 5 — Transcreación Opcional a Inglés (`en`) y Alemán (`de`)

1. Tras escribir `src/content/blog/<slug-es>.md`, ofrecer al autor generar las versiones transcreadas en inglés (`en`) y alemán (`de`). Si el autor prefiere publicar solo en español, pasar directo a la Fase 6.
2. Si el autor aprueba transcrear:
   - **Coherencia de metadatos:** Compartir exactamente el mismo `translationKey`, la misma `date` (`YYYY-MM-DD`) y la misma `image` (solo si la portada física existe en `public/img/blog/`). Localizar `title`, `description`, `tags`, `category`, `series` (si aplica) y el texto `alt` del bloque `<img>` (si existe portada).
   - **Control de no colisión en `en` y `de`:**
     - Proponer slugs localizados en `kebab-case` sin fecha (`src/content/blog/<slug-en>.md` y `src/content/blog/<slug-de>.md`).
     - Verificar que **ninguno colisione globalmente** con archivos existentes en `src/content/blog/` **y** que no exista ya otro archivo con el mismo par `(translationKey, lang)`. Si colisiona, bloquear sobrescritura y proponer otro slug.
   - **Estilo de transcreación:** Aplicar las pautas de `en` y `de` en [references/guia-de-voz.md](references/guia-de-voz.md) (naturalidad idiomática, puntuación correcta de cada idioma, cero traducción literal de argentinismos).
   - **Integridad de enlaces internos entre idiomas (caso de borde obligatorio):**
     - Antes de reescribir un enlace interno `/blog/<destino-es>/` a `/en/blog/<destino-en>/` o `/de/blog/<destino-de>/`, **verificar en `src/content/blog/` que el artículo destino tenga traducción real en ese idioma** buscando por su `translationKey` y `lang`.
     - Si el destino **sí** tiene traducción en `en` o `de`, enlazar a `/en/blog/<destino-en>/` o `/de/blog/<destino-de>/` usando su slug real.
     - Si el destino **solo existe en español**, mantener el enlace hacia `/blog/<destino-es>/` agregando una indicación breve del idioma en el texto (ej. `*(in Spanish)*` en `en` o `*(auf Spanisch)*` en `de`) para evitar enlaces rotos (404).
   - **Política de sindicación (`syndicate`):**
     - Mantener `syndicate: false` por defecto en todos los idiomas.
     - Consultar expresamente al autor si desea activar `syndicate: true` en el artículo en inglés (`lang: "en"`).
     - **Caso de borde (`syndicate: true` pedido en `es` o `de`):** Advertir explícitamente que `scripts/syndicate.mjs` solo procesa artículos con `lang === 'en'` y mantener `syndicate: false` en `es` y `de`.

---

### Fase 6 — Validación Local Obligatoria y Entrega

1. **Build completo y validación de enlaces:**
   - Ejecutar desde la raíz del repositorio:

     ```bash
     npm run build
     ```

   - Este comando encadena `astro check`, `astro build` (validación de esquemas Zod de `src/content.config.ts`, feeds RSS, `llms.txt` y sitemap) y `node scripts/check-links.mjs` (enlaces internos, activos y etiquetas `og:image`/`twitter:image`). Debe finalizar con **código de salida `0`**.
2. **Dry-run de sindicación (obligatorio si `syndicate: true` en `en`):**
   - Si el artículo en inglés tiene `syndicate: true`, ejecutar:

     ```bash
     node scripts/syndicate.mjs --dry-run --slug=<slug-en>
     ```

   - Verificar:
     1. Código de salida `0`.
     2. Que el candidato `<slug-en>` aparezca listado con `1 English post(s) with syndicate: true` y su `canonical_url=https://www.hasselpunk.com/en/blog/<slug-en>/` (confirmando el parseo YAML línea por línea y la reescritura de URLs).
     3. Si el post contiene bloques ```` ```mermaid ````, verificar en la salida el aviso informativo (no bloqueante) de detección de Mermaid (`contains Mermaid block(s)`), lo que confirma que `buildSyndicatedBody()` inserta la nota automática hacia la versión interactiva en `www.hasselpunk.com`.
   - Si el comando falla o reporta `0 English post(s)`, corregir el frontmatter YAML o slug y re-ejecutar hasta pasar en verde.
3. **Cierre limpio (sin escritura remota):**
   - Verificar `git status` para asegurar que solo se crearon/modificaron los archivos previstos del artículo.
   - Entregar al autor:
     - Lista clickable de los archivos creados (`src/content/blog/<slug>.md`).
     - Resultado exacto de `npm run build` (y del `--dry-run` de `scripts/syndicate.mjs` si aplicó).
     - El **prompt editorial sugerido para la portada** si la imagen física todavía no existía en `public/img/blog/`.
     - Recordatorio explícito de que no se ejecutó `git push` ni sindicación live.
