---
title: "Desarrollar se volvió barato; saber desarrollar se volvió caro"
author: "Augusto Hassel"
date: 2026-12-30
featured: true
image: "/img/blog/desarrollar-es-barato-cover.jpg"
description: "Balance de fin de año sobre el salto de la IA: velocidad individual vs. embudo en equipo, la trampa de la utilidad inmediata, el costo oculto en seguridad y por qué todavía no llegamos al toolkit que hace innecesario el criterio técnico."
tags: ["Inteligencia Artificial", "Ingeniería de Software", "Seguridad", "Arquitectura", "Cultura de Ingeniería"]
category: "Inteligencia Artificial"
lang: "es"
translationKey: "desarrollar-es-barato-saber-desarrollar-es-caro"
series: "Construyendo un Toolkit de IA"
seriesOrder: 5
syndicate: false
---

<p align="center" class="my-6">
  <img src="/img/blog/desarrollar-es-barato-cover.jpg" alt="Ilustración editorial arquitectónica isométrica de un cubo luminoso ámbar apoyado sobre una plataforma dividida: a la izquierda columnas quebradas, cables sueltos y una reja abierta; a la derecha vigas reforzadas, conductos ordenados y una compuerta cerrada con candado" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Dudé bastante si escribir este artículo o dejarlo guardado en notas sueltas. Los anteriores de esta serie tenían un anclaje más técnico: arquitectura, costos, *evals*, contenedores. Esto que quiero bajar a tierra hoy es distinto. Nace menos desde las certezas y más desde una incomodidad que me viene dando vueltas a fin de año.

Si mirás para atrás, 2026 fue una locura. A comienzos del año no estábamos ni cerca —ni de casualidad— del punto en el que estamos hoy con el uso de inteligencia artificial para programar y trabajar.

Hace unos meses, cuando empecé a armar mi *monstruo de Frankenstein* en paralelo —un toolkit para el día a día laboral y mi [AgentToolkit personal](https://github.com/augustohassel/AgentToolkit) para proyectos propios—, la intención era bastante concreta: revisar dinámicas de trabajo y estructuras de pensamiento para simplificar cómo construimos software. En el camino, sin buscarlo, terminé chocando con preguntas bastante más incómodas sobre hacia dónde vamos como industria.

---

### Lo que acelera a una persona suele trabar al equipo

Hay una asimetría que ya mencioné en [Nadie paga USD 20 por la IA que usa](/blog/nadie-paga-20-usd-por-la-ia/) y que se vuelve cada vez más evidente con el correr de los meses: **a nivel individual, la IA potencia la capacidad de desarrollo de una forma abismal; a nivel de equipo, la cuenta no cierra igual de rápido**.

Sí, cada persona produce mucho más. Pero esa velocidad cruda suele trasladar el cuello de botella al siguiente eslabón y armar un embudo gigante en los *pull requests*. Cuando generar mil líneas de código cuesta minutos, el límite deja de ser quién escribe y pasa a ser quién entiende, revisa, integra y se hace cargo de lo que entra al repositorio.

En ese desfasaje —entre la velocidad de producir y la capacidad real de absorber y controlar lo producido— es donde empiezan a aparecer las grietas.

---

### "La IA potencia la inteligencia y maquilla la estupidez"

Hay una frase que me viene rondando hace tiempo. Es dura, lo sé, y hasta cuesta decirla en voz alta sin sonar sobrador, pero describe bastante bien el momento en el que estamos:

> **La IA potencia la inteligencia y maquilla la estupidez.**

Antes de que alguien se ofenda, vale aclarar a qué me refiero —porque no habla de gente lista contra gente tonta, sino de **criterio contra velocidad sin fundamentos**. Y en esa segunda bolsa caemos todos en algún momento.

En el [artículo anterior](/blog/porque-podia/) conté sin filtro cómo yo mismo terminé diseñando una plataforma entera de entornos virtualizados solo para escribir un post del blog. Cada paso estaba técnicamente impecable, cada script pasaba sus pruebas y la IA me acompañaba a toda velocidad. El error no era de sintaxis; era de criterio. La herramienta hacía que un desvío innecesario pareciera una obra de ingeniería seria.

Cuando tenés criterio, la IA te multiplica: te ahorra fricción, te permite probar hipótesis en una tarde y te empuja a pensar más arriba. Cuando no lo tenés —o cuando dejás de frenar para usarlo—, la IA no te avisa que vas mal: **te entrega algo prolijo, convincente y funcional que esconde el vacío que hay abajo**.

---

### La trampa de la utilidad inmediata

Hoy se ve en todos lados —ya llegó incluso al terreno de los memes— cómo personas sin formación técnica o perfiles con muy poca experiencia se encuentran resolviendo problemas técnicos con ayuda de la IA.

Y acá hay algo que conviene reconocer sin caretas, porque si no el análisis queda rengo: **para quienes venimos de la ingeniería tradicional, ese fenómeno puede ser apabullante**.

Pasa todo el tiempo en la industria. Hay pedidos internos, automatizaciones o herramientas chicas que los equipos técnicos no llegan a priorizar por falta de tiempo o de recursos. De golpe aparece alguien con una cuenta de IA, lo resuelve en un par de horas y se lo entrega al usuario. **Al que lo usa le sirve, y punto.**

Frente a esa utilidad inmediata, pararte a decir *"ojo, esto no tiene pruebas, no respeta buenas prácticas, nadie auditó cómo guarda los datos"* suele quedar en la nada. Suena a burocracia, a resistencia al cambio o a defensa gremial.

El problema de fondo no es quién escribió el código ni si la herramienta sirve hoy. El problema es el **no dimensionamiento**: creer que desarrollar software termina el día que el botón hace lo que le pediste.

```mermaid
flowchart TD
    P["Necesidad puntual de negocio"] --> G["Generación rápida con IA"]
    G --> D1["Día 1 — Lo que se ve"]

    subgraph Visible ["Utilidad inmediata"]
        D1 --> U["Funciona y resuelve el problema hoy"]
    end

    U -.-> D2["Día 2 en adelante — Lo que no se dimensiona"]

    subgraph Invisible ["Costo real de sostener software"]
        D2 --> M["Mantener código viejo y dependencias"]
        D2 --> T["Testear cambios sin romper lo anterior"]
        D2 --> PL["Planificar y gestionar evolución"]
        D2 --> S["Controlar accesos, secretos y seguridad"]
        D2 --> R["Responder cuando se cae en producción"]
    end
```

Desarrollar nunca fue solamente crear cosas nuevas. Es **mantener cosas viejas**, planificar qué pasa cuando cambia una regla de negocio, gestionar integraciones, testear que un arreglo no rompa otra punta del sistema y hacerse cargo seis meses después cuando nadie se acuerda cómo funciona lo que se subió a las apuradas.

Cuando la creación cuesta casi cero pero el mantenimiento sigue costando lo mismo —o más, porque nadie leyó de verdad lo que se generó—, la utilidad del Día 1 puede terminar saliendo carísima.

---

### Cuando lo invisible pasa factura en producción

Ese no dimensionamiento tiene además un costado todavía más delicado: **la IA no solo abarató desarrollar sin red; también abarató atacar**.

No hace falta especular en abstracto. Alcanza con mirar lo que dejó 2026 —e incluso las noticias de las últimas semanas— para ver dónde pega la factura:

- **El código que "andaba" pero dejó la puerta abierta:** a principios de año, el caso de **Moltbook** —una red social para agentes construida íntegramente con *vibe coding*— se volvió el ejemplo de manual. Investigadores de [Wiz](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) encontraron su base de datos en Supabase completamente expuesta a internet: la clave pública estaba en el cliente sin políticas de *Row Level Security* activadas, dejando al descubierto alrededor de 1,5 millones de tokens de API, correos y mensajes privados. La aplicación cumplía su función; lo que faltaba era todo lo que el usuario no ve.
- **El flujo de desarrollo como vector de ataque:** en diciembre, [AIR Security](https://www.air.security/blog-posts/ai-hulud) documentó la campaña **AI-Hulud**, que aprovechó tokens robados de GitHub para inyectar archivos de configuración y *hooks* maliciosos dirigidos a Claude Code, Cursor, Gemini CLI y VS Code en casi 400 repositorios. Bastaba abrir un proyecto infectado para disparar el robo de credenciales. La confianza ciega en el entorno agéntico ya es superficie de ataque.
- **La seguridad es difícil incluso para quienes juegan en primera:** esta misma última semana del año, [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) confirmó una intrusión en un entorno cloud de pruebas durante Navidad a partir de una credencial comprometida, con exfiltración de código de versiones de Gemini 4 Hydrogen y Carbon. Claramente eso no es *vibe coding* —es un ataque sofisticado contra una empresa con equipos de seguridad de clase mundial—. Pero justamente ahí está el punto: **si hasta los gigantes tienen que pelear cada borde de credenciales y entornos aislados, mandar a producción software generado a ciegas sin controles básicos no es agilidad; es esperar a que te toque el turno**.

---

### El toolkit que todavía no existe (pero probablemente llegue)

Dicho todo esto, tampoco creo que la respuesta sea atrincherarse diciendo que las personas no técnicas nunca van a poder construir software serio.

Al contrario: mi sensación es que **en algún momento vamos a llegar a un punto donde cada empresa tenga su propio toolkit** —una plataforma interna con reglas, validaciones, sandboxes y controles automatizados— capaz de llevar de la mano a una persona no técnica para que lo que desarrolle cumpla por diseño con las normativas, la seguridad y las buenas prácticas de la organización. En el fondo, lo que vengo experimentando en [Darle vida al monstruito](/blog/darle-vida-al-monstruito/) apunta en esa dirección, aunque todavía en una escala mucho más chica.

Pero lo que me dice la experiencia real, en el barro del día a día, es que **hoy todavía no estamos ahí**.

Hasta que ese piso exista de verdad —y probablemente incluso después—, los perfiles técnicos seguimos siendo, entre comillas, necesarios. Y pongo el "entre comillas" a propósito: no porque nadie pueda reemplazar el acto de tipear sintaxis, sino porque **siempre va a hacer falta alguien sosteniendo el pensamiento abstracto por encima del sistema**, definiendo las fronteras, diseñando esas redes de contención y haciéndose responsable cuando las piezas chocan entre sí.

---

Alguna vez alguien me dijo algo que hoy me resuena mucho más fuerte que cuando lo escuché: **desarrollar se iba a volver muy barato, pero saber desarrollar iba a ser muy caro**.

Tenía razón.

Hoy desarrollar algo simple es baratísimo y puede hacerlo casi cualquiera. Saber desarrollar —saber todo lo que hay que considerar para que eso sobreviva, escale y no te explote en la cara— sigue siendo caro.

La duda con la que cierro el año no es técnica. Es si las empresas están dispuestas a pagar ese criterio antes de que sucedan las cosas que suceden.
