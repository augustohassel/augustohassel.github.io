---
title: "Porque podía. O cómo terminé construyendo una plataforma de desarrollo para escribir un blog"
author: "Augusto Hassel"
date: 2026-12-22
featured: true
image: "/img/blog/porque-podia-cover.jpg"
description: "Sobre la sobreingeniería, los agentes de IA y el peligro de que implementar una idea sea cada vez más barato que detenerse a cuestionarla."
tags: ["Inteligencia Artificial", "Agentes", "Dev Containers", "Arquitectura", "Ingeniería de Software"]
category: "Inteligencia Artificial"
lang: "es"
translationKey: "porque-podia"
series: "Construyendo un Toolkit de IA"
seriesOrder: 4
syndicate: false
---

<p align="center" class="my-6">
  <img src="/img/blog/porque-podia-cover.jpg" alt="Ilustración editorial arquitectónica de una pequeña página de blog a la izquierda conectada a una compleja maquinaria isométrica de contenedores apilados, engranajes, capas y tuberías que da toda la vuelta hasta volver mediante un único enchufe ámbar simple" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Hace un tiempo escribí un artículo que se llamaba [No se puede delegar el pensar](/blog/no-se-puede-delegar-el-pensar/).

Bueno. Aparentemente necesitaba volver a leerlo.

Quería escribir un artículo para mi blog. Para eso necesitaba levantar un proyecto de Astro y, como soy bastante hinchapelotas con las instalaciones de dependencias en mi computadora, quería evitar instalar Node directamente en Windows.

Una cosa llevó a la otra y terminé investigando cómo persistir un llavero de GNOME entre reinicios de una distribución Linux virtualizada, mientras diseñaba un sistema de aprovisionamiento de entornos de desarrollo.

Todo para escribir un blog.

¿Por qué?

Porque podía.

---

### El problema original (que era bastante razonable)

Arranquemos por lo sano: la necesidad inicial no tenía nada de descabellada.

Quería trabajar en este blog —armado con Astro— usando **Antigravity IDE** en Windows, respetando unas pocas reglas básicas de higiene: no instalar Node, `npm` ni herramientas sueltas directo en el sistema host, mantener aisladas las dependencias de cada proyecto para evitar peleas entre versiones, poder reconstruir un entorno desde cero sin dolor, tener integrados mis agentes de IA y abrir cada proyecto con un clic para ponerme a laburar.

En criollo: poder actualizar Node en un proyecto sin quedarme pensando qué otro repositorio acabo de romper en el camino.

---

### El intento lógico que se quedó colgado

Por supuesto, antes de inventar nada raro probé la solución obvia: **Dev Containers**.

De hecho, el blog ya tenía su configuración armada desde el [issue #2](https://github.com/augustohassel/augustohassel.github.io/commit/6a74dead9f6d9f6d74952d1e3906941b16460163). Era cuestión de abrir la carpeta, apretar *Reopen in Container* en Antigravity y arrancar.

Excepto que no arrancó.

Docker creaba el contenedor sin problemas, pero el editor quedaba clavado indefinidamente en el cartel de *Starting Dev Container...* y nunca terminaba de conectarse.

Recién bastante después —cuando ya había recorrido un desvío monumental— me senté a rascar de verdad qué estaba pasando. Y ahí apareció el primer baldazo de realidad: **la solución al problema original ya estaba publicada en GitHub**.

El 11 de noviembre de 2025 otro desarrollador había reportado exactamente el mismo síntoma en el [issue #1102 de Dev Containers CLI](https://github.com/devcontainers/cli/issues/1102), acompañado por un [reporte en Docker/Moby (#51524)](https://github.com/moby/moby/issues/51524) que terminó marcado como duplicado. Docker 29 había dejado de emitir ciertos campos obsoletos en sus eventos, pero las versiones viejas de la CLI seguían esperándolos para enterarse de que el contenedor había levantado. En mis pruebas locales reproduje exactamente el mismo mecanismo en Antigravity: Docker Engine `29.10.1` emitía el campo `Action`, mientras que la CLI `0.72.0` que venía empaquetada dentro de Antigravity IDE `2.10.0` seguía esperando `status` o `Status`.

La comunidad ya había confirmado el arreglo el 14 de noviembre de 2025 en la versión `0.80.2` de la CLI. O sea: el parche existía antes de que yo construyera buena parte de la infraestructura alternativa que viene a continuación.

---

### Cuando una buena idea se te va de las manos

Volvamos al momento en que *Reopen in Container* se quedaba colgado y yo todavía no había mirado los eventos de Docker.

En vez de abrir el capó del error puntual, apareció una alternativa técnicamente tentadora: **¿y si uso WSL y armo una distribución Linux independiente para cada proyecto?**

Sobre el papel sonaba impecable. Sistemas Linux completos, dependencias separadas, configuraciones limpias e incluso instalaciones independientes del editor. Y acá entra el ingrediente que cambió el juego: **con agentes de IA a mano, implementar esa arquitectura parecía totalmente viable**.

Así que arranqué. Y en cuanto resolvés el primer paso de una arquitectura sobredimensionada, cada solución te regala un problema nuevo que, dentro del universo que acabás de inventar, tiene todo el sentido resolver:

| Nueva necesidad | Solución desarrollada o investigada |
| :--- | :--- |
| Independizar proyectos | Distribuciones WSL individuales |
| Evitar instalaciones repetitivas | Imágenes base reutilizables |
| Compartir configuraciones | Bases `Dev-Base` y `Antigravity-Base` |
| Reconstruir entornos | Exportación e importación de distribuciones |
| Automatizar instalaciones | Scripts de PowerShell y Bash |
| Validar configuraciones | Perfiles y esquemas JSON |
| Garantizar integridad | Manifiestos y verificación de hashes |
| Evitar creaciones simultáneas | Bloqueos y gestión de concurrencia |
| Recuperar instalaciones interrumpidas | Conservación de estados parciales |
| Mantener herramientas de IA | Distribución y actualización de `AgentToolkit` |
| Persistir autenticaciones | D-Bus, `libsecret` y GNOME Keyring |
| Controlar permisos de los agentes | Experimentos de aislamiento en Linux |
| Simplificar el acceso | Lanzadores personalizados desde Windows |

Terminé creando un repositorio de infraestructura aparte, con sus propios issues, pruebas automatizadas, documentación, experimentos y una estrategia para administrar siete proyectos. Construí y restauré imágenes base, peleé con la persistencia de credenciales entre reinicios y estudié los permisos efectivos de los agentes dentro de Linux.

Tenía un problema de compatibilidad entre dos herramientas y terminé diseñando una plataforma de aprovisionamiento de sistemas operativos.

**Cada decisión tenía sentido individualmente. El problema aparecía cuando miraba todas juntas.**

Mirado en perspectiva, el recorrido completo se parece demasiado a una comedia de enredos:

```mermaid
flowchart TD
    A["Quiero escribir en mi blog"] --> B["Quiero aislar sus dependencias"]
    B --> C["Dev Containers falla en Antigravity"]
    C --> D["Una distribución WSL por proyecto"]
    D --> E["Automatizar la creación de distribuciones"]
    E --> F["Construir imágenes base"]
    F --> G["Validar instalaciones y gestionar errores"]
    G --> H["Resolver autenticación y seguridad"]
    H --> I["Administrar múltiples entornos"]
    I --> J["Parar y revisar el problema original"]
    J --> K["Investigar la incompatibilidad concreta"]
    K --> L["Utilizar una CLI actualizada"]
    L --> M["Abrir el contenedor desde Antigravity"]
    M --> N["Volver al blog"]
```

---

### El punto de inflexión: confundir arquitectura con requerimiento

En algún momento me cayó la ficha de que estaba demasiado metido en el barro y que hacía falta frenar la pelota.

Hay una prueba documental casi graciosa de dónde estaba la trampa, escrita por mí mismo en el `README` del repositorio de infraestructura. Al principio, el objetivo decía esto:

> *"Queremos que un clic en Inicio → Antigravity → Abrir Blog abra el clon correcto en Antigravity. Cada proyecto tendrá su propia distribución Linux y sus propias dependencias."*

Cuando volví a leerlo en frío y lo reescribí, quedó así:

> *"Usar Antigravity IDE con las herramientas y dependencias de cada proyecto instaladas dentro de su entorno."*

La diferencia parecen dos renglones, pero es enorme. **Había convertido una decisión de arquitectura en un requerimiento.**

Nunca había sido imprescindible tener una distribución Linux por proyecto. Lo único imprescindible era mantener independientes las dependencias. En el instante en que saqué esa restricción autoimpuesta de la mesa, las alternativas simples volvieron a aparecer solas.

---

### La vuelta de tuerca que sí hacía falta

Al volver al problema real con cabeza fresca, la pista era mucho más simple de lo que creía: Antigravity se trababa al *preparar* el contenedor con su CLI vieja, pero podía conectarse sin drama a un contenedor que ya estuviera corriendo.

Entonces la pregunta cambió por completo: **¿qué pasa si separar la preparación del entorno de la apertura del editor alcanza para destrabar todo?**

La solución fue usar una versión actualizada de la CLI oficial de Dev Containers (`0.92.0`), ejecutándola con el propio *runtime* que ya trae Antigravity. Con ese truco ni siquiera hizo falta instalar Node, `npm` ni VS Code en Windows para correr el flujo.

Armé un [lanzador en PowerShell](https://github.com/augustohassel/augustohassel.github.io/blob/72814c78272482ccd018fc15070a671e186c957e/scripts/windows/Open-DevContainer.ps1) que invoca esa CLI actualizada para crear, iniciar o reutilizar el contenedor del proyecto, toma su identificador, conecta Antigravity directo adentro y se encarga de instalar las extensiones y aplicar las preferencias del editor. Hasta conservé el capricho original de abrir el blog con un clic.

Todo terminó integrado en el propio [repositorio del blog](https://github.com/augustohassel/augustohassel.github.io) a través del [issue #43](https://github.com/augustohassel/augustohassel.github.io/issues/43) y el [PR #46](https://github.com/augustohassel/augustohassel.github.io/pull/46): una [configuración de Dev Containers](https://github.com/augustohassel/augustohassel.github.io/tree/72814c78272482ccd018fc15070a671e186c957e/.devcontainer) con `Dockerfile` sobre Node 22 y Debian Bookworm, `devcontainer.json`, `setup.sh`, extensiones de Astro, Tailwind CSS y Prettier, un volumen Docker para persistir `AgentToolkit`, GitHub CLI con credenciales opcionales, preview en el puerto local `4321` y opciones para reconstruir con o sin caché.

Toda la receta del entorno quedó versionada al lado del código del proyecto. Y tiene una virtud adicional que hoy valoro muchísimo más que hace un mes: **si en el futuro Antigravity actualiza su CLI interna y arregla la integración, buena parte del lanzador simplemente se borra**. También hay que aprender a diseñar soluciones que podamos dejar de necesitar.

---

### Lo que igual sirvió aprender en el barro

Sería injusto —y un poco deshonesto— tirar todo el desvío anterior a la basura como si hubiera sido tiempo perdido. Varias cosas que descubrí en esos experimentos valieron la pena:

- **Aislar dependencias no es aislar seguridad:** durante las pruebas en WSL, un agente de Antigravity en modo automático pudo leer y escribir fuera del directorio del proyecto. Separar paquetes de Node es un problema; contener lo que puede tocar un agente es otro distinto que exige sus propias verificaciones.
- **Las credenciales en Linux tienen su propia física:** intentar persistir autenticaciones entre reinicios dentro de entornos virtualizados trae una complejidad que conviene conocer antes de subestimarla.
- **Un detalle mínimo de versiones puede romper toda una integración:** entre `Action` y `status` hubo semanas de vueltas.
- **La receta versionada paga dividendos rápido:** con Dev Containers andando, las pruebas locales compilaron las **27 páginas** del blog, validaron **1.058 enlaces y recursos**, levantaron el servidor de desarrollo accesible desde Windows, instalaron las extensiones remotas y dejaron a Antigravity reconociendo los archivos de Astro como corresponde.

El aprendizaje técnico estuvo. Lo que no necesitaba era una plataforma entera para llegar hasta ahí.

---

### Cuando ejecutar cuesta menos que frenar

Acá es donde el asunto deja de ser una anécdota sobre Docker y WSL y se vuelve el eje de todo esto.

Antes, el costo de implementar una solución funcionaba como un freno de mano natural. Si una idea te iba a costar una semana de programación, investigación, scripts, documentación y pruebas, el propio esfuerzo te obligaba a parar cinco minutos y preguntarte: *¿de verdad necesito construir todo esto?*

Los agentes de IA bajaron esa fricción casi a cero.

Hoy podés pedirle a un agente que explore una alternativa, arme la arquitectura, escriba scripts en PowerShell y Bash, diseñe esquemas JSON, agregue tests, documente decisiones y te resuelva cada bug que salta en el camino. **Cada paso está técnicamente justificado. Cada issue cierra una mejora concreta. Cada test pasa en verde.** Y, sin embargo, el proyecto completo puede estar avanzando a toda velocidad en una dirección innecesariamente compleja.

> **La IA también nos permite equivocarnos mucho más rápido.** Que algo sea técnicamente interesante —o ridículamente fácil de implementar— no significa que sea necesario.

Cuando la capacidad de ejecutar deja de ser el cuello de botella, el criterio para decidir *qué* ejecutar se vuelve todavía más caro. Porque generar código puede ser casi gratis, pero mantenerlo, entenderlo dentro de seis meses, actualizarlo y hacerse cargo de sus consecuencias sigue teniendo el mismo costo de siempre.

Y si miro hacia atrás la seguidilla de artículos de esta serie, la ironía me pega de lleno:

- En [No se puede delegar el pensar](/blog/no-se-puede-delegar-el-pensar/) escribí que la responsabilidad intelectual sigue siendo humana.
- En [Nadie paga USD 20 por la IA que usa](/blog/nadie-paga-20-usd-por-la-ia/) conté el costo real de automatizar trabajo intelectual —y hasta mencioné de pasada esa trampa de ponernos a sobrediseñar solo porque ahora es rápido.
- En [Darle vida al monstruito](/blog/darle-vida-al-monstruito/) mostré cómo armamos agentes cada vez más capaces de trabajar con autonomía.

Venía construyendo herramientas para automatizar lo mecánico y liberar cabeza para pensar problemas más grandes. Y esa misma capacidad de ejecución fue la que me dejó profundizar tanto en una arquitectura alternativa antes de frenar a cuestionarla.

**El monstruito funcionó. El que tenía que frenar era yo.**

¿Cuántas veces confundimos estar resolviendo problemas con estar avanzando hacia nuestro objetivo?

---

Tal vez una de las habilidades más importantes que tengamos que desarrollar como ingenieros de software en esta nueva etapa sea aprender a interrumpir a un agente que está haciendo un trabajo técnicamente excelente.

Especialmente cuando está haciendo exactamente lo que le pedimos.

Porque sigue siendo nuestra responsabilidad preguntarnos si tenía sentido pedírselo en primer lugar.

En fin.

Ahora que finalmente tengo funcionando el entorno de desarrollo de mi blog, voy a poder escribir el artículo que quería escribir.

Aunque primero terminé escribiendo este.
