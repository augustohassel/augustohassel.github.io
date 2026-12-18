# Glosario de Dominio — HasselPunk

Este documento reúne las entidades, conceptos técnicos y jerga funcional del sitio personal y ecosistema de desarrollo de Augusto Hassel (`www.hasselpunk.com`).

---

### HasselPunk

- **Definición**: Identidad digital, marca personal y nombre de dominio histórico de Augusto Hassel para su sitio web y blog profesional. Surge de la combinación de "Hassel" (su apellido) y la filosofía "punk" como postura de vida y trabajo: desafiar convenciones, cuestionar lo establecido con pensamiento crítico, actuar con franqueza directa y comunicar ideas complejas de finanzas, tecnología y negocios sin rodeos ni imposturas.
- **Alcance / Propósito**: Nombre del proyecto y del sitio web publicado en [www.hasselpunk.com](https://www.hasselpunk.com).
- **Lo que NO es**: No es un producto comercial independiente ni una organización externa.

---

### Astro

- **Definición**: Framework web enfocado en contenido y rendimiento mediante arquitectura de islas y generación de sitios estáticos (SSG).
- **Alcance / Propósito**: Motor principal del sitio a partir de la versión 5, responsable de compilar el contenido Markdown y componentes UI en HTML/CSS altamente optimizado.
- **Lo que NO es**: No es una Single Page Application (SPA) pesada ni depende de un servidor Node.js en tiempo de ejecución.

---

### Material Design 3 (Material You)

- **Definición**: Sistema de diseño desarrollado por Google que enfatiza la personalización dinámica de color, contraste accesible, elevaciones sutiles y bordes redondeados.
- **Alcance / Propósito**: Guía visual y conceptual para los estilos, tipografía, paleta de colores y componentes del sitio (implementado mediante Tailwind CSS).
- **Lo que NO es**: No impone una dependencia obligatoria de librerías propietarias cerradas; se aplica siguiendo sus especificaciones de diseño.

---

### Devcontainer

- **Definición**: Especificación abierta que define un contenedor Docker completo de desarrollo con todas las herramientas, extensiones y dependencias configuradas.
- **Alcance / Propósito**: Proveer un entorno aislado y 100% reproducible basado en Node.js 22 LTS para que cualquier agente o desarrollador ejecute el proyecto sin contaminar el sistema host.
- **Lo que NO es**: No es el contenedor que se ejecuta en producción (la producción se compila a archivos estáticos puros para GitHub Pages).

---

### Antigravity

- **Definición**: Entorno y plataforma de desarrollo asistida por agentes autónomos de IA de Google DeepMind.
- **Alcance / Propósito**: Asistente principal de codificación, auditoría y resolución de tareas sobre el repositorio, operando en coordinación con subagentes especializados (`analista`, `supervisor`).
- **Lo que NO es**: No actúa de forma autónoma sin supervisión del usuario en acciones críticas (como push a ramas remotas).

---

### Skills Personales (AgentToolkit)

- **Definición**: Conjunto estandarizado de capacidades, reglas y flujos de trabajo empaquetados para agentes de IA (gestión de issues, ramas, revisiones y ciclo de vida Git).
- **Alcance / Propósito**: Estandarizar la forma en que los agentes analizan (`analista`), implementan y auditan (`supervisor`) cada tarea en el repositorio.
- **Lo que NO es**: No son librerías de runtime del sitio web, sino herramientas exclusivas del entorno de desarrollo de agentes.

---

### GitHub Pages

- **Definición**: Servicio de hosting de sitios estáticos de GitHub que sirve archivos HTML/CSS/JS directamente desde un repositorio.
- **Alcance / Propósito**: Infraestructura de producción para alojar `www.hasselpunk.com`, actualizado mediante un pipeline automatizado de GitHub Actions.
- **Lo que NO es**: No ejecuta backend dinámico, base de datos ni procesamiento del lado del servidor.

---

### Tokens Semánticos M3

- **Definición**: Nombres abstractos de color y estilo definidos por la especificación de Material Design 3 (`primary`, `surface`, `on-surface`, `container`, `outline`) que representan la función y contraste de un elemento en lugar de un valor cromático fijo.
- **Alcance / Propósito**: Facilitar la conmutación fluida entre tema claro y tema oscuro mediante variables CSS y utilidades Tailwind, preservando el contraste WCAG AA.
- **Lo que NO es**: No son clases de colores hardcodeados (como `slate-900` o `emerald-400`), sino roles contextuales dinámicos.

---

### Parra Payments

- **Definición**: Startup tecnológica y plataforma de pagos digitales mediante código QR cofundada por Augusto Hassel orientada al sector gastronómico. Transitó aceleración y financiamiento por parte de DC Ventures y posteriormente fue adquirida y fusionada con Eastern Point Trust Company (NEMI).
- **Alcance / Propósito**: Entidad fundacional destacada en la sección de trayectoria y startups del portfolio personal.
- **Lo que NO es**: No es un producto operativo actualmente activo en el mercado bajo la marca independiente.

---

### Puerto Finanzas

- **Definición**: Primera comunidad y red social financiera argentina dedicada al análisis de mercados de capitales e investigación de modelos de procesamiento de lenguaje natural (NLP) y aprendizaje automático (ML) aplicados a instrumentos financieros.
- **Alcance / Propósito**: Proyecto histórico y fundacional de la trayectoria de Augusto Hassel en finanzas y tecnología.
- **Lo que NO es**: No es un broker ni una entidad de custodia financiera.

---

### MiBarcito

- **Definición**: Aplicación web progresiva (PWA) offline-first y mobile-first para gestión inteligente de despensa, stock de insumos y recetario dinámico de coctelería y bebidas con asistencia de modelos de IA multimodal y almacenamiento 100% en dispositivo (`IndexedDB`).
- **Alcance / Propósito**: Proyecto activo 2026 en producción pública en `https://barcito.hasselpunk.com` con repositorio en `https://github.com/augustohassel/MiBarcito`.
- **Lo que NO es**: No requiere servidores centrales ni almacena información de inventario o datos privados en bases de datos remotas.

---

### Split

- **Definición**: Aplicación web progresiva (PWA) offline-first y mobile-first para nadadores de competición y entrenamiento. Permite el registro de marcas por prueba oficial, cálculo automático de parciales (*splits*), computación local de Puntos FINA (World Aquatics) y seguimiento de evolución temporal con almacenamiento 100% en dispositivo (`IndexedDB`).
- **Alcance / Propósito**: Proyecto activo 2026 en producción pública en `https://split.hasselpunk.com`.
- **Lo que NO es**: No requiere backend ni cuentas centralizadas con sincronización en la nube.

---

### AntropoPopo

- **Definición**: Aplicación mobile-first y PWA para antropometría orientada a profesionales de la nutrición y el deporte basada en el protocolo ISAK Nivel 1. Calcula composición corporal, densidad y somatotipo de Heath & Carter con somatocarta interactiva y compartición cifrada extremo a extremo vía AES-GCM sin almacenamiento en servidores (Zero-Backend).
- **Alcance / Propósito**: Proyecto activo 2026 en producción pública en `https://antropo.hasselpunk.com/`.
- **Lo que NO es**: No es un sistema médico centralizado ni conserva datos de pacientes en bases de datos remotas.

---

### RatingsApp

- **Definición**: Aplicación mobile-first y PWA para auto-evaluación personal y seguimiento ponderado dinámico de criterios vitales y profesionales. Permite asignar pesos e importancias relativas calculando promedios ponderados en tiempo real con total privacidad local.
- **Alcance / Propósito**: Proyecto activo 2026 en producción pública en `https://ratings.hasselpunk.com/`.
- **Lo que NO es**: No es una plataforma de encuestas colectivas ni recopila telemetría de usuario.

---

### Listita

- **Definición**: Herramienta de productividad ágil y personal para confeccionar listados estructurados (vinos, bares, restaurantes) con atributos dinámicos, notas y rankings manuales ordenables sin backend ni registro de usuarios.
- **Alcance / Propósito**: Proyecto activo 2026 en producción pública en `https://listita.hasselpunk.com`.
- **Lo que NO es**: No es un recomendador algorítmico automatizado; los rankings son curados de forma manual por el usuario.

---

### Tecnoemprendedores

- **Definición**: Serie audiovisual y canal de YouTube conducido por Augusto Hassel dedicado a la divulgación de tecnología, inteligencia artificial, finanzas cuantitativas y cultura emprendedora.
- **Alcance / Propósito**: Registro audiovisual en el portfolio accesible directamente en `https://www.youtube.com/@AugustoHassel`.
- **Lo que NO es**: No se incrusta mediante reproductores iframes pesados en el sitio para no penalizar el rendimiento ni la velocidad de carga inicial.

---

### Content Collections (Content Layer API)

- **Definición**: Mecanismo nativo de Astro (versión 5+) para gestionar contenido estructurado en archivos Markdown, MDX o fuentes externas con validación estricta de esquemas Zod en tiempo de compilación.
- **Alcance / Propósito**: Define y tipa la colección `blog` en `src/content.config.ts`, permitiendo consultar artículos de forma estática con seguridad de tipos para renderizado de posts y feeds.
- **Lo que NO es**: No es un CMS desacoplado (headless CMS) en la nube ni requiere bases de datos externas.

---

### Archivo / R

- **Definición**: Categoría de archivo histórico dentro del blog de HasselPunk dedicada a tutoriales y artículos técnicos publicados en 2020 sobre el lenguaje de programación R, empaquetado con Docker, despliegue serverless de aplicaciones Shiny en Google Cloud Run y gestión de datos con Pins.
- **Alcance / Propósito**: Preservar y catalogar el material técnico fundacional del sitio, distinguiéndolo de reflexiones profesionales o ensayos contemporáneos.
- **Lo que NO es**: No representa el stack de desarrollo principal actual del sitio ni código activo en producción.

---

### Localización de Fechas (i18n de Fechas)

- **Definición**: Convención y módulo utilitario (`src/utils/date.ts`) para el formateo homogéneo y determinista de fechas de publicaciones y metadatos en español de Argentina (`es-AR`), inglés estadounidense (`en-US`) y alemán (`de-DE`) utilizando la API nativa `Intl.DateTimeFormat` con zona horaria UTC (`timeZone: 'UTC'`).
- **Alcance / Propósito**: Garantizar que las fechas parseadas desde Markdown (`YYYY-MM-DD`, interpretadas como medianoche UTC) se muestren de forma idéntica, consistente y según el idioma activo tanto en compilaciones locales como en pipelines de CI (GitHub Actions) y en cualquier navegador, previniendo el desfase de un día (`off-by-one`), capturando valores inválidos con fallbacks seguros y evitando duplicaciones en componentes.
- **Lo que NO es**: No utiliza librerías externas de fechas (`date-fns`, `dayjs`, `moment`) ni aplica la zona horaria local del cliente para fechas fijas de contenido histórico.

---

### Internacionalización UI (i18n UI)

- **Definición**: Arquitectura y conjunto de módulos (`src/i18n/`) que habilita el soporte multi-idioma (Español `es`, Inglés `en` y Alemán `de`) en la interfaz de usuario, landing page, portfolio profesional y secciones compartidas mediante las capacidades nativas de enrutamiento estático de Astro 5 (`prefixDefaultLocale: false`).
- **Alcance / Propósito**: Proveer traducciones tipadas estrictas de textos institucionales, metadatos, navegación y proyectos (`src/data/projects.ts`), acompañadas de un selector de idioma accesible (`LanguagePicker.astro`) y helpers de resolución de rutas para anclas y páginas sin versión traducida, preservando intactas las URLs canónicas y slugs históricos en español.
- **Lo que NO es**: No utiliza librerías pesadas de runtime del lado del cliente ni impone redirecciones automáticas basadas en la IP del visitante.

---

### Internacionalización del Blog y Fallback Seguro (i18n Blog)

- **Definición**: Arquitectura de contenidos y enrutamiento localizada para el blog (`/blog`, `/en/blog`, `/de/blog`) en Astro 5 mediante Content Collections tipadas con `lang` y `translationKey`.
- **Alcance / Propósito**: Soportar artículos traducidos con slugs semánticos propios enlazados mediante etiquetas SEO `hreflang` recíprocas, feeds multilingües con badges distintivos de idioma (`In Spanish only` / `Nur auf Spanisch`) para contenidos que solo existen en español, y resolución de fallback seguro en el selector de idioma hacia los índices respectivos evitando enlaces rotos (404) y preservando los slugs históricos en español (`/blog/<slug>/`).
- **Lo que NO es**: No duplica entradas en los índices de idiomas secundarios ni altera los identificadores ni URLs de los artículos de archivo técnico de 2020.

---

### Visibilidad Técnica (SEO, Open Graph y JSON-LD)

- **Definición**: Conjunto de metadatos semánticos, mapas de sitio (`sitemap-index.xml`, `robots.txt`), tarjetas de previsualización social (Open Graph y Twitter Cards con URLs absolutas codificadas) y grafos de datos estructurados Schema.org (`Person`, `WebSite`, `BlogPosting`, `BreadcrumbList`) emitidos en tiempo de compilación estática.
- **Alcance / Propósito**: Facilitar el descubrimiento, la indexación multilingüe y la citación orgánica de HasselPunk en buscadores tradicionales, redes sociales y motores de respuesta basados en IA.
- **Lo que NO es**: No depende de servicios externos de generación dinámica de imágenes en runtime ni altera las URLs históricas del blog.

---

### llms.txt

- **Definición**: Documento de índice estructurado en texto plano / Markdown servido en `/llms.txt` y generado automáticamente en build con la identidad del autor, secciones principales y catálogo actualizado de artículos por idioma.
- **Alcance / Propósito**: Ofrecer a crawlers y agentes de inteligencia artificial un punto de entrada conciso, determinista y siempre sincronizado con las publicaciones del sitio.
- **Lo que NO es**: No reemplaza a `robots.txt` ni al sitemap XML estándar, sino que los complementa para consumo por modelos de lenguaje.

---

### Feeds RSS Multilingües

- **Definición**: Canales de sindicación XML independientes por idioma (`/rss.xml` para español, `/en/rss.xml` para inglés y `/de/rss.xml` para alemán), filtrados estrictamente a los artículos nativos de cada idioma.
- **Alcance / Propósito**: Permitir la suscripción directa desde lectores de feeds y habilitar flujos futuros de sindicación o distribución sin mezclar idiomas en un mismo canal.
- **Lo que NO es**: No incluye artículos sin traducir de otros idiomas ni requiere un servidor dinámico para actualizarse.

---

### Analítica Condicional GA4 (Consent Mode v2 sin Publicidad)

- **Definición**: Integración condicional de Google Analytics 4 activada únicamente en compilaciones de producción (`master`) cuando existe una variable de entorno pública (`PUBLIC_GA_MEASUREMENT_ID`), inicializada con medición analítica habilitada (`analytics_storage: 'granted'`) y almacenamiento/señales publicitarias denegadas (`ad_storage: 'denied'`, `ad_user_data: 'denied'`, `ad_personalization: 'denied'`).
- **Alcance / Propósito**: Obtener métricas reales y en tiempo real del tráfico y lectura de artículos en producción sin emitir perfilado ni cookies publicitarias, garantizando cero scripts externos en entornos locales o Pull Requests.
- **Lo que NO es**: No habilita señales publicitarias, retargeting ni se ejecuta en builds de desarrollo o vistas previas de PR.


