# Guía de Voz Editorial — Blog de HasselPunk (Estándar 2026)

Esta referencia sintetiza la voz editorial contemporánea de **Augusto Hassel** para [www.hasselpunk.com](https://www.hasselpunk.com), extraída del corpus real publicado en `src/content/blog/` a partir de 2026. Es el ancla estilística obligatoria de la skill `escribir-articulo` y la red de seguridad cuando el muestreo en vivo tiene menos de 2 artículos elegibles.

---

## 1. Identidad Editorial Contemporánea (2026)

La marca **HasselPunk** combina rigor técnico y postura directa sin imposturas. Todo artículo contemporáneo respeta estos rasgos base:

- **Primera persona honesta y anti-humo:** Habla desde el hacer real, no desde un pedestal académico ni desde la épica corporativa. Reconoce límites y aprendizajes a los golpes (*"no soy ningún especialista en infraestructura de IA"*, *"claramente caí"*, *"todavía no camina solo"*).
- **Anclaje en experiencia verificable:** Cada tesis se apoya en un sistema construido, una medición, una prueba piloto, una fricción concreta del equipo o fuentes externas verificables. Nunca se rellena con generalidades abstractas ni se inventan experiencias.
- **Voseo rioplatense natural:** En español (`es`) se usa voseo argentino consistente y relajado (*usás, pasás, tenés, fijate, bajás, decidís, te chocás, te colgás*). Nunca se mezcla con tuteo neutro (*tú usas*, *conoce*, *disfruta*) ni con *ustedes* en tono formal de conferencia.
- **Coloquialismos argentinos dosificados sobre rigor técnico:** Expresiones como *abrir el capó*, *bajarlo a tierra*, *en el barro*, *en criollo*, *tirar la posta*, *pasarse de rosca* o *dar vuelta la tortilla* sirven para descomprimir conceptos densos y dar ritmo, nunca como caricatura ni muletilla repetida en cada párrafo.
- **Párrafos cortos y respirables:** Entre 2 y 4 líneas por párrafo. Alterna afirmaciones directas con preguntas concretas que empujan el hilo narrativo (*"¿qué sirve de verdad hoy y qué sigue siendo humo?"*).
- **Énfasis tipográfico con función clara:**
  - **Negritas funcionales** para fijar tesis, giros argumentales o alertas prácticas (no para decorar sustantivos sueltos).
  - *Cursivas* para anglicismos técnicos no castellanizados (*evals*, *harness*, *dev containers*, *self-improving agents*, *Sycophancy*) y citas breves de diálogo.
  - Raya larga `—` pegada al inciso (`—o al menos uno que sacudió fuerte mi dinámica de trabajo—`) para aclaraciones de ritmo oral.
- **Citas `>` como axiomas:** Los bloques `>` se reservan para una tesis central o destilado memorable del argumento (ej. *"> **El verdadero tesoro no es el parche, es el eval:** ..."*), no para rellenar secciones ni resumir obviedades.
- **Diagramas y evidencia visual cuando aclaran:** Usar bloques `mermaid` (`flowchart TD`, `sequenceDiagram`) solo cuando descomprimen una arquitectura o coreografía real que en prosa costaría seguir.
- **Cierres sobrios y secos:** Terminar en 1 o 2 párrafos breves que dejen resonando el criterio central (ej. *"La máquina puede escribir la sintaxis. El criterio sigue siendo nuestro."*). Sin despedidas efusivas ni CTA marketineros.
- **Cero emojis en prosa:** La prosa narrativa y los encabezados no llevan emojis. (Excepción: si el autor pide explícitamente íconos dentro de nodos de un diagrama `mermaid`).

---

## 2. Aplicación a los 3 Sub-registros Habilitados

La voz 2026 es única, pero ajusta ritmo y estructura según el formato acordado con el autor en la Fase 2:

| Sub-registro | Referencias reales del corpus | Estructura y tono esperado |
| :--- | :--- | :--- |
| **Ensayo técnico-arquitectónico** | `no-se-puede-delegar-el-pensar.md`, `nadie-paga-20-usd-por-la-ia.md`, `darle-vida-al-monstruito.md` | Abre planteando una tensión real o continuidad de serie; contrasta discurso de industria con evidencia/estudios y experiencia propia; usa listas con **tesis en negrita**, citas-axioma `>` y diagramas `mermaid` cuando aportan claridad estructural; cierra con síntesis sobria de criterio. |
| **Crónica / experiencia** | `skydive-cambio-de-paradigma.md` | Ritmo más ágil y conversacional desde una anécdota o prueba piloto concreta; incluye advertencias prácticas (*"Dato de color (y advertencia)"*) y trade-offs vividos (costos, fricciones reales); evita sobre-teorizar y cierra con balance honesto de próximos pasos. |
| **Tutorial técnico** | Evolución del enfoque práctico de `Archivo / R` hacia la voz contemporánea 2026 | Mantiene intacta la voz 2026 (voseo natural, sin emojis, sin `TL;DR` ni botones de donación). Expone el problema real antes del código, justifica cada decisión técnica con alternativas descartadas, incluye bloques de código con lenguaje declarado y pasos reproducibles, señala gotchas reales y cierra con criterio práctico. |

---

## 3. Contraste con el Archivo Histórico (Qué NO Imitar por Defecto)

El repositorio conserva artículos históricos valiosos por archivo, pero responden a etapas editoriales anteriores que **no** deben replicarse en publicaciones nuevas:

- **Archivo 2023 (ej. `adios-a-parra-lecciones-aprendidas.md`, originado en LinkedIn Pulse):**
  - Usa **tuteo neutro** (*"Disfruta del proceso y sé fiel a ti mismo"*, *"Conoce tus fortalezas"*, *"Recuerda"*).
  - Tiene un tono más aforístico e introspectivo propio de LinkedIn.
  - **Regla:** En artículos nuevos en `es` usar siempre voseo rioplatense natural, salvo pedido explícito del autor.
- **Archivo 2020 — `category: "Archivo / R"` (ej. `2020-06-13serverlessshinyengooglecloud.md`, `miprimerrepositorioendocker.md`):**
  - Abre con bloque `> **TL;DR**:` y mezcla registro informal con *ustedes* (*"están invitados"*, *"ustedes dirán"*).
  - Usa emojis en prosa (`👏`, `😑`, `💡`, `😍`), exclamaciones sueltas sin signo de apertura (`Listo!`, `Tenía razón!`), posdatas (`PD:`, `PD2:`) y bloques HTML de *Buy Me a Coffee*.
  - **Regla:** Nunca copiar `TL;DR` inicial, emojis en prosa, exclamaciones sin apertura ni botones de donación en artículos contemporáneos.

---

## 4. Antipatrones de Texto IA Genérico a Evitar

Antes de entregar cualquier borrador, auditar y eliminar explícitamente estos síntomas de redacción sintética:

1. **Aperturas cliché y relleno grandilocuente:** Prohibido abrir con *"En el vertiginoso mundo actual..."*, *"En la era de la inteligencia artificial..."*, *"Hoy más que nunca..."* o *"La tecnología ha revolucionado..."*. Entrar directo al hecho, la fricción o la pregunta.
2. **Adjetivación inflada y adulación vacía:** Evitar palabras comodín de marketing (*revolucionario, disruptivo, sin precedentes, game-changer, fascinante, robusto ecosistema, clave fundamental, viaje transformador*). Reemplazar por hechos, medidas o trade-offs concretos.
3. **Listas infladas sin postura:** No convertir cada idea en 7 bullets simétricos con subtítulos obvios. Si hay una lista, cada ítem debe sostener una distinción o aprendizaje real con postura clara.
4. **Simetrías retóricas repetitivas ("No es X, es Y"):** Una fórmula de contraste puntual funciona bien (*"El problema no es el precio absoluto, sino operar a ciegas"*), pero abusar de ella en párrafos consecutivos delata escritura generada.
5. **Conectores acartonados:** Evitar muletillas de ensayo escolar (*"En conclusión"*, *"En resumen"*, *"Cabe destacar que"*, *"Es importante mencionar que"*, *"Por otro lado, cabe señalar"*).
6. **Cierres resumen artificiales o CTA forzados:** No repetir los subtítulos en el último párrafo ni cerrar con *"¿Y vos qué opinás? ¡Dejalo en los comentarios!"*.
7. **Invención de datos o experiencias:** Nunca atribuir al autor anécdotas, métricas, reuniones, proyectos, fechas o citas que no hayan sido aportadas por él o verificadas en el repositorio.

---

## 5. Pautas de Transcreación Natural (`en` y `de`)

Cuando el autor aprueba generar versiones en inglés (`en`) y alemán (`de`), el objetivo es **transcrear** (reescribir de forma idiomática conservando tesis, datos, ritmo y personalidad), nunca traducir palabra por palabra.

### Inglés (`en`)
- **Registro y ritmo:** Directo, claro e idiomático, como un ingeniero senior conversando con pares técnicos. Contracciones naturales dosificadas (*it's, isn't, you'll, don't*) y párrafos breves.
- **Puntuación:** Usar *em-dash* sin espacios (`—`, ej. `another paradigm shift—or at least one that shook up my workflow—`) y comillas dobles estándar con puntuación interior según uso estadounidense (*"It just launched for Windows."*).
- **Equivalencia de argentinismos (no traducción literal):**
  - *abrir el capó* → *pop the hood* / *look under the hood*
  - *bajarlo a tierra* → *bring it down to earth* / *put it into words*
  - *en el barro* → *in the trenches* / *hands-on in production*
  - *en criollo* → *in plain terms* / *in plain English*
  - *tirar la posta* → *lay it out straight*
  - *pasarse de rosca* → *go overboard*
  - *caí* (en comprar/actualizar) → *I caved*
- **Identificadores técnicos propios:** Conservar nombres de comandos o repos reales (ej. `/mejorar-toolkit`, `AgentToolkit`). Si un nombre de agente o concepto está en español en el repo, puede traducirse manteniendo el original entre paréntesis en su primera mención (ej. `observer` (`observador`)).

### Alemán (`de`)
- **Registro y ritmo:** Registro natural y cercano entre colegas técnicos usando **`du`** o **`man`** (nunca *Sie* corporativo distante ni burocracia pesada). Frases limpias sin subordinadas interminables.
- **Puntuación y ortografía:**
  - Usar *en-dash* con espacios (` – `, ej. `ein echter Paradigmenwechsel – zumindest für meinen Alltag –`).
  - Usar comillas tipográficas alemanas (`„…“`) en citas y diálogos (ej. *„Es ist gerade für Windows erschienen.“*).
  - Respetar la capitalización de sustantivos en alemán incluso en tecnicismos compuestos (*Dev Containers*, *Harness*, *Evals*, *Skills*, *Self-Improving Agents*).
- **Equivalencia idiomática (no calco del español):**
  - *abrir el capó* → *unter die Motorhaube schauen* / *aufschrauben*
  - *bajarlo a tierra* → *auf den Boden holen* / *greifbar machen*
  - *en el barro* → *in der Praxis* / *im echten Alltag*
  - *pasarse de rosca* → *übers Ziel hinausschießen*
  - *caí* → *ich bin schwach geworden*
- **Coherencia con `en` y `es`:** Mantener idéntica estructura de encabezados (`###` / `####`), mismo `translationKey`, misma `date` y misma `image` (si existe), localizando `title`, `description`, `tags`, `category`, `series` (si aplica) y el atributo `alt` de la portada.
