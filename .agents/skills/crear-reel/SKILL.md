---
name: crear-reel
description: Genera videos cortos verticales (1080x1920 MP4) listos para Instagram Reels/Shorts a partir de posts del blog de hasselpunk.com usando IA (voces en español rioplatense, subtítulos sincronizados palabra por palabra, paleta Material Design 3 y el avatar Monstruito).
---

# Skill: `crear-reel`

Genera Reels verticales (`1080×1920`, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo) 100% automatizados a partir de los posts en `src/content/blog/`, respetando la identidad visual Material Design 3 de `www.hasselpunk.com` y sin modificar el sitio salvo que el usuario lo pida explícitamente.

> **Nota:** Esta skill vive temporalmente en este repositorio (`.agents/skills/crear-reel/`) antes de promoverla a `AgentToolkit`.

---

## 1. Estilos disponibles

| Estilo | Cuándo usarlo | Características |
| :--- | :--- | :--- |
| **Editorial clásico** | Notas con datos, tesis claras y métricas. | Portada con Ken Burns, tarjetas M3 oscuras, gráficos/barras animadas y cierre con CTA a `hasselpunk.com`. |
| **Monstruito dinámico (v2)** | Notas con humor/tono cercano o arquitectura de agentes. | El avatar *Monstruito* (Frankenstein blueprint) con **lip-sync real por amplitud**, parpadeo, *squash & stretch*, desplazamiento por la pantalla, transformación en 4 mini-monstruitos y props acordes a cada escena (escudo, venda, chispas). |
| **Diálogo de 2 Monstruitos** | Contrastes o tensiones (*Elefante vs. Pescado*, *Junior vs. Senior*). | Dos voces distintas (`es-AR-TomasNeural` + `es-AR-ElenaNeural`), dos variantes transformadas del *Monstruito*, zoom dinámico al hablante activo y globos de chat arriba. |

---

## 2. Regla obligatoria: pronunciación en inglés (TTS vs. pantalla)

Las voces `es-AR-TomasNeural` y `es-AR-ElenaNeural` de `edge-tts` **no interpretan SSML `<lang>`** (lo leen literal o lo escapan).

Por lo tanto, **siempre** mantener dos textos separados por escena:
1. **`text` (pantalla / subtítulos):** ortografía original correcta (`toolkit`, `hasselpunk`, `eval`, etc.).
2. **`tts_text` (voz):** adaptación fonética en español para que el TTS pronuncie las palabras en inglés con naturalidad rioplatense sin cambiar de timbre.

### Diccionario fonético base

| En pantalla (real) | En TTS (fonético) |
| :--- | :--- |
| `hasselpunk` | `jásel pank` |
| `toolkit` / `toolkits` | `túlkit` / `túlkits` |
| `eval` / `evals` | `íval` / `ívals` |
| `issue` / `issues` | `íshu` / `íshus` |
| `pull requests` | `pul recuests` |
| `prompt` / `prompts` | `prómpt` / `prómpts` |
| `harness` | `járnes` |
| `skill` / `skills` | `eskil` / `eskils` |
| `sparring` | `espáring` |
| `senior` / `junior` | `sínior` / `yúnior` |
| `seniority` | `senióriti` |
| `Faros AI` | `Faros éi ai` |
| `AgentToolkit` | `éiyent túlkit` |
| `self-improving agents` | `self imprúving éiyents` |

> Si una palabra del post no está en esta tabla y es claramente inglesa (marca, término técnico o sigla), agregarla al mapa fonético antes de sintetizar el audio y **alinear los `WordBoundary`** de vuelta a los tokens originales para que los subtítulos sigan mostrando la ortografía correcta.

---

## 3. Especificaciones técnicas y estética

- **Salida:** `reel-output/<slug>.mp4` dentro del workspace (fácil de descargar; **no commitear** salvo pedido explícito).
- **Video:** `1080×1920`, `30 fps`, `libx264` (`-preset medium -crf 20 -pix_fmt yuv420p -profile:v high -level 4.1 -movflags +faststart`).
- **Audio:** `AAC 192 kbps`, `48 kHz`, estéreo. Cama ambient sutil generada por código con *ducking* bajo la voz + chimes suaves en transiciones.
- **Voces:** `es-AR-TomasNeural` (masculina) y `es-AR-ElenaNeural` (femenina), `rate` entre `+6%` y `+10%`.
- **Safe zones (Instagram Reels):** mantener texto crítico, badges y avatares dentro de `x: 72..1008`, `y: 100..1580`.
- **Paleta:** Material Design 3 Dark de `src/styles/global.css` (`#0b100f`, `#19211f`, `#53dbca`, `#72f8e6`, `#adcae6`, `#ff8b80`, más ámbar `#f2c968` para acentos cálidos).
- **Tipografías:** `Inter` (variable) + `JetBrains Mono` (variable).

### Gotchas de Pillow a evitar
- Dibujar siempre sobre una imagen base **`RGB`** con `ImageDraw.Draw(img, "RGBA")` para que los rellenos translúcidos hagan *alpha blending* correcto (si la base es `RGBA`, Pillow reemplaza el canal alfa y deja bloques opacos).
- Evitar glifos no presentes en `JetBrains Mono` (por ejemplo, usar `→` en vez de `✓` para evitar cajas vacías).
- En subtítulos, cortar bloques también ante pausas de voz (`gap >= 0.20s`) para no unir el final de una oración con el inicio de la siguiente.

---

## 4. Checklist antes de entregar

1. Confirmar que el audio tiene nivel saludable (`mean_volume` aprox. `-18` a `-20 dB`, `max_volume` `< 0 dB`).
2. Inspeccionar visualmente al menos 2–4 capturas clave del render final (texto dentro de pills, sin glifos faltantes ni solapamientos con subtítulos).
3. Verificar `git status` para no dejar archivos no deseados trackeados.
4. Entregar el link clickable al MP4 en `reel-output/` y un caption breve listo para Instagram.
