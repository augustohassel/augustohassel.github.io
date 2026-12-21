# Runbook de Distribución Orgánica (`www.hasselpunk.com`)

Guía operativa y checklist único para mantener la distribución orgánica del blog sin autopromoción invasiva.

---

## 1. Estado del Checklist Operativo (actualizado al 21/12/2026)

### Buscadores e indexación
- [x] **Google Search Console**: propiedad verificada automáticamente por DNS; `sitemap-index.xml` en estado *Correcto* con 27 páginas descubiertas (indexación y rendimiento procesándose).
- [x] **Bing Webmaster Tools**: sitio importado desde Search Console (sin código adicional); `sitemap-index.xml` enviado y en *Processing* (datos e informes demoran hasta 48 horas).
- [x] **IndexNow**: clave pública configurada en `public/c94d08995c48923cfe9ef5620273a3ef.txt` y workflow [`.github/workflows/indexnow.yml`](../.github/workflows/indexnow.yml) disparado tras cada deploy exitoso en `master`.

### Analítica
- [x] **Google Analytics 4**: variable `PUBLIC_GA_MEASUREMENT_ID` ya configurada en GitHub y coincidente con el flujo web de HasselPunk (`analytics_storage: 'granted'` manteniendo señales publicitarias en `'denied'`; ver [ADR 0002](decisiones/0002-visibilidad-tecnica-y-analitica-ga4.md)).

### Sindicación automatizada (borradores con `canonical_url`)
- [x] **Dev.to**: perfil `@augustohassel` creado (sin seguimientos sugeridos) y secreto `DEVTO_API_KEY` guardado en GitHub Secrets.
- [ ] **Hashnode** *(bloqueado en plan gratuito)*: perfil `@augustohassel`, publicación `HasselPunk` en `hasselpunk.hashnode.dev` y secretos cargados. **Nota (21/12/2026):** desde el 13/05/2026 Hashnode retiró el acceso gratuito a `https://gql.hashnode.com` (redirige `301` a `/announcements/graphql-api`); toda consulta o mutación requiere un plan **Hashnode Pro** en la publicación. Sin Pro, la publicación en Hashnode debe hacerse manualmente o desactivando los secrets de Hashnode.
- [x] **Feeds RSS públicos verificados**: `/rss.xml` (ES), `/en/rss.xml` (EN) y `/de/rss.xml` (DE).

### Directorios y agregadores RSS
- [ ] **ooh.directory**: sugerencia del blog en inglés enviada el 21/12/2026 (confirmación recibida; pendiente de revisión y listado).
- [ ] **IndieBlog.page**: RSS en inglés (`/en/rss.xml`) sugerido el 21/12/2026 (confirmación recibida; pendiente de revisión).
- [ ] **daily.dev** *(no aplicable como feed directo)*: la documentación exige 250 de reputación y excluye blogs personales como fuente directa. Alternativas no configuradas: crear un Squad o publicar manualmente enlaces seleccionados.
- [ ] **Buttondown (opcional)**: RSS-to-email si en el futuro se decide abrir newsletter automática a partir de `/en/rss.xml` o `/rss.xml`.

---

## 2. Cómo Sindicar un Nuevo Artículo

La sindicación es estrictamente ***opt-in*** por post en inglés (`lang: "en"`):

1. Agregar `syndicate: true` en el frontmatter del artículo (`src/content/blog/<slug>.md`).
   - Todos los posts existentes quedan en `false` por defecto para evitar borradores masivos inesperados.
2. Probar localmente antes de mergear:
   ```bash
   node scripts/syndicate.mjs --dry-run --slug=<slug>
   ```
3. Al mergear en `master`, [`.github/workflows/syndicate.yml`](../.github/workflows/syndicate.yml) ejecuta `scripts/syndicate.mjs`:
   - Reescribe rutas relativas de imágenes y enlaces (tanto Markdown como HTML `<img src="/...">` / `<a href="/...">`) a URLs absolutas `https://www.hasselpunk.com/...`.
   - Asigna `canonical_url` apuntando a `https://www.hasselpunk.com/en/blog/<slug>/`.
   - Advierte si el post contiene bloques ```` ```mermaid ```` y agrega una nota enlazando a la versión interactiva original.
   - Verifica idempotencia por `canonical_url` en Dev.to antes de crear nada (y en Hashnode si sus secrets están configurados con plan Pro).
   - En **Dev.to** publica directamente (`published: true`); en Hashnode (cuando haya Pro) crea borrador (`createDraft`).
4. Para el primer post ya creado en borrador (`skydive-paradigm-shift`), publicarlo una vez desde el panel de Dev.to; los siguientes con `syndicate: true` se publicarán directamente.

### Higiene de secretos y claves
- **Nunca** commitear tokens, API keys ni IDs privados en el repositorio ni imprimirlos en logs de CI.
- Secrets requeridos en GitHub (`Settings -> Secrets and variables -> Actions -> Secrets`):
  - `DEVTO_API_KEY`
  - `HASHNODE_TOKEN`
  - `HASHNODE_PUBLICATION_ID`
- Variable pública en GitHub (`Variables`):
  - `PUBLIC_GA_MEASUREMENT_ID`
- Rotar periódicamente las claves de API o regenerarlas de inmediato ante cualquier sospecha de exposición.

---

## 3. Guía Manual para Comunidades (Sin Autobombo)

Estos canales tienen políticas anti-bot/anti-spam estrictas y se gestionan siempre de forma manual:

### Hacker News (`news.ycombinator.com`) / Lobste.rs
- Compartir únicamente piezas con aprendizaje técnico o retrospectiva concreta (ej. `thinking-cannot-be-delegated`, `farewell-to-parra-lessons-learned`).
- Título sobrio y factual (sin adjetivos de marketing ni signos de exclamación).
- Responder preguntas técnicas en los comentarios durante las primeras horas.

### Reddit (`r/ExperiencedDevs`, `r/ClaudeAI`, etc.)
- Aportar contexto en el primer párrafo: problema real, qué falló, qué funcionó y enlace al artículo como referencia extendida.
- Respetar las reglas de autopromoción de cada subreddit (no pegar solo el link).

### LinkedIn
- Plantilla sobria:
  1. Idea o decisión concreta que motivó el artículo (2–3 líneas).
  2. Un hallazgo o trade-off específico que el lector se lleva sin hacer clic.
  3. Enlace al artículo completo en `www.hasselpunk.com` (en el cuerpo o primer comentario).

### Perfil de GitHub (`augustohassel/augustohassel`)
- Crear un repositorio público con el mismo nombre de usuario (`augustohassel/augustohassel`) y un `README.md` breve enlazando a:
  - Portfolio y blog: `https://www.hasselpunk.com`
  - Feeds RSS: `/rss.xml`, `/en/rss.xml`, `/de/rss.xml`
  - 3 o 4 artículos destacados.
