---
title: "Nadie paga USD 20 por la IA que usa: tokens, evals y el regreso de la ingeniería"
author: "Augusto Hassel"
date: 2026-12-07T10:00:00-03:00
featured: true
image: "/img/blog/nadie-paga-20-usd-cover.jpg"
description: "Detrás de las suscripciones de USD 20, el costo real de programar con agentes es otro. Aprendizajes a los golpes sobre economía de tokens, paradoja de productividad, por qué evaluar prompts es hacer tests de integración y cómo prepararse cuando te cambian el harness."
tags: ["Inteligencia Artificial", "Agentes", "Arquitectura", "Evals", "Ingeniería de Software"]
category: "Inteligencia Artificial"
lang: "es"
translationKey: "nadie-paga-20-usd-por-la-ia"
series: "Construyendo un Toolkit de IA"
seriesOrder: 2
---

<p align="center" class="my-6">
  <img src="/img/blog/nadie-paga-20-usd-cover.jpg" alt="Ilustración editorial de un iceberg arquitectónico: un pequeño bloque sobre la superficie y una compleja infraestructura técnica debajo" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

En el [posteo anterior](/blog/no-se-puede-delegar-el-pensar/) cerré prometiendo abrir el capó de cómo diseñamos nuestro flujo de trabajo con agentes y cómo empezamos a medir lo que realmente cuesta.

Vaya una aclaración honesta antes de arrancar: **no soy ningún especialista en infraestructura de IA**. Vengo aprendiendo a los golpes, probando en producción y corrigiendo sobre la marcha. Tengo la suerte de trabajar en un lugar donde me dan libertad para experimentar en serio, y eso me obligó a chocarme rápido con la realidad que rara vez aparece en las demos prolijas de redes sociales.

---

### La ilusión de los USD 20

Si hoy usás Claude Code, Codex, Cursor o GitHub Copilot con una suscripción de USD 10 o USD 20 al mes, hay una verdad incómoda detrás de la cortina: **no estás pagando el costo real de los tokens que consumís**.

Esos planes de entrada funcionan sobre una subvención enorme —o sobre usuarios livianos financiando a los intensivos—, contenida con límites horarios, cuotas semanales o degradación silenciosa. El baño de realidad llega el día que te ponés a hacer *"código en serio"* con bucles agénticos (leer repositorios, correr tests, iterar errores) y empezás a pagar tokens por consumo directo o a medirlos con telemetría: un desarrollador trabajando a ritmo fuerte consume fácil entre **USD 100 y USD 250+ por mes** a precio de lista.

Ahí entendés dos cosas a la vez: **sin control, es caro de verdad** —porque en un chat largo cada turno reenvía todo el historial y el gasto crece de forma cuadrática—; y aun así, **sigue siendo muchísimo más barato que un desarrollador senior**. El problema no es el precio absoluto, sino operar a ciegas.

---

### El otro costo: más rápidos solos, ¿más lentos en equipo?

Cuando empezás a medir en serio descubrís que la factura de tokens no es el único costo oculto. Varios estudios recientes de la industria vienen señalando la llamada *paradoja de productividad de la IA*:

- El experimento controlado de [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) mostró que desarrolladores experimentados trabajando sobre repositorios complejos tardaron un **19% más** con IA, aunque estaban convencidos de haber ido un 20% más rápido.
- El resumen del estudio de [Faros AI](https://www.faros.ai/blog/ai-software-engineering) encontró que, si bien el volumen individual de tareas y PRs se dispara (+98% en pull requests), los tiempos de revisión crecen un **91%** y la velocidad real de entrega del equipo queda prácticamente plana.
- Y el reporte [DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) lo resume sin vueltas: la IA no arregla problemas de proceso, **es un amplificador**.

A eso se suma una trampa muy humana: cuando construir algo se vuelve tan rápido, **de golpe nos ponemos a hacer cosas que antes ni hubiésemos encarado**. Se dispara la tentación de abrir frentes nuevos o sobrediseñar, y terminamos retrasando entregas concretas.

Tanto el descontrol de tokens como la fricción del equipo nacen del mismo lugar y se resuelven con la misma herramienta: **arquitectura**.

---

### Controlar el costo es un problema de arquitectura

Cuando incorporamos telemetría local (OpenTelemetry dentro del devcontainer) para medir cuánto cuesta cada issue en [AgentToolkit](https://github.com/datoscohen/AgentToolkit), quedó claro que optimizar no es "acortar prompts", sino diseñar el flujo con disciplina de sistemas:

- **Aislar el contexto:** Las lecturas pesadas (esquemas de bases, logs, `git diff`) corren en subagentes con su propia ventana y devuelven al chat principal solo un dictamen compacto.
- **Poner frenos explícitos:** Topes de llamadas a herramientas por subagente, cortes limpios de sesión (*Session Handoff*) antes de que el historial se infle y atajos por Git (*Fast-Path*) para no reanalizar archivos que no cambiaron.
- **Separar pensar de ejecutar:** No tiene sentido pagar un modelo frontera carísimo para editar dos líneas de un plan ya acordado, ni usar uno barato para auditar arquitectura.

Así se ve un issue de punta a punta con esa separación de responsabilidades y presupuestos de contexto:

```mermaid
sequenceDiagram
    autonumber
    actor P as Persona
    participant O as Orquestador<br/>(modelo del chat)
    participant AN as analista
    participant RF as revisor-fresco
    participant DV as developer
    participant ED as explorador-datos
    participant QA as verificador-qa
    participant SU as supervisor
    participant GI as gestor-issues
    participant GH as GitHub

    P->>O: /trabajar-issue y el número
    O->>O: Línea de arranque: skill, nivel y modelo
    O->>GH: Lee el issue y el tablero (solo lectura)
    alt Estándar o Profundo
        O->>AN: Pedido y contexto del issue
        AN-->>O: Informe: alcance, datos, supuestos
        O->>RF: Solo el texto del alcance y el plan
        RF-->>O: Huecos y contradicciones
    end
    O->>GI: preparar: resolver IDs del tablero
    GI-->>O: Tablas del dry-run
    O->>P: Alcance, preguntas y dry-run
    P->>O: Confirma
    O->>GI: aplicar: In Progress, Sprint y plan
    GI->>GH: Escribe y relee
    alt Liviano
        O->>DV: Archivos del alcance y cambio acordado
        DV-->>O: Archivos tocados (sin validar)
        O->>O: Verifica el alcance, valida y revisa criterios
    else Estándar o Profundo
        O->>O: Edita y valida
        O->>QA: Criterios de aceptación
        QA-->>O: Matriz PASS / GAP / FAIL
        O->>SU: git diff, plan y decisiones
        SU-->>O: Hallazgos y simplificaciones
    end
    opt Hace falta mirar datos
        O->>ED: Consulta acotada
        ED-->>O: Resumen, sin tablas crudas
    end
    O->>O: Commit
    O->>P: Dry-run del push y el PR
    P->>O: Confirma
    O->>GH: git push (terminal)
    O->>GI: aplicar: PR y consumo de IA
    GI->>GH: Abre el PR y relee
```

Ahora bien: una vez que dividís el sistema en piezas y empezás a probar modelos más económicos o a ajustar skills, aparece el problema clásico de cualquier software: **¿cómo sabés que un cambio no rompió lo que ya andaba?**

---

### Evals: tests de integración de toda la vida (y la vuelta del TDD)

Hoy **cualquiera que usa IA es un desarrollador en potencia**. El riesgo es que, sin las buenas prácticas y el pensamiento de arquitectura de la vieja escuela, es fácil olvidarse de lo básico.

Evaluar prompts, skills y qué modelo asignarle a cada subagente no es ninguna disciplina mística: **son tests de integración y regresión**. Si modificás una instrucción o cambiás un modelo para bajar costos, necesitás retrocompatibilidad: comprobar que el agente sigue respetando las reglas duras (pedir confirmación antes de escribir, leer el issue antes de aprobar, no saltear validaciones).

Cuando armamos nuestra propia batería de casos de prueba (*evals*), la realidad nos bajó rápido del marketing de los benchmarks públicos: vimos modelos populares aprobar cambios con respuestas genéricas sin leer el issue, otros chocar con límites de herramientas MCP, y modelos mucho más económicos pasar exactamente los mismos casos en tareas acotadas.

> **La revancha del TDD:** Toda la vida nos dijeron que los tests tenían que escribirse *antes* del código, y seamos honestos: casi nadie lo hacía, los escribíamos después. Con la IA se dio vuelta la tortilla. Hoy es muchísimo más natural decirle *"el sistema tiene que cumplir con A, B y C; armá los tests primero y después desarrollá"*. Con los agentes y sus evals pasa exactamente lo mismo.

---

### Cuando te cambian el *harness* — y hacia dónde sigue esto

Esas evaluaciones no solo te protegen de tus propios cambios; también son tu seguro cuando las plataformas te mueven el piso desde afuera.

Últimamente se habla mucho del ***harness*** de los modelos. En criollo, el *harness* (el "arnés") no es el modelo que elegís en el selector, sino **el runtime que lo coordina**: el que maneja el contexto, dispara herramientas, controla permisos y ejecuta tus skills. Quienes usamos GitHub Copilot lo vivimos al tener que migrar del *harness* local del editor al nuevo *Copilot harness*, adaptando autenticaciones, MCP y telemetría en el camino.

Lo interesante es que, funcionalmente, todas las plataformas e IAs están **convergiendo** hacia las mismas piezas. Las diferencias reales quedan en los modelos de frontera, en cuestiones de gusto sobre cómo te responde cada uno y, sobre todo, en **la relación costo-calidad medida sobre tu propio flujo**. Dependemos mucho de estas plataformas y, a la vez, necesitamos depender lo menos posible de una en particular.

En esa búsqueda de optimizar y ganar independencia están justamente mis próximos frentes abiertos —y material para futuras notas—:

- **Modelos locales más baratos:** todavía no di ese paso y es una deuda pendiente que tengo para tareas acotadas de bajo costo.
- **Salir del editor:** hoy estos agentes viven dentro de VS Code con GitHub Copilot, pero el gran objetivo a futuro es llevarlos a una infraestructura propia y disponibilizada usando el **ADK (Agent Development Kit) de Google en Gemini Enterprise**, para que operen más allá del puesto de trabajo de cada desarrollador.

---

### Nunca dejamos de programar

Aunque ya no estemos tipeando línea por línea como antes, **no dejamos de estar programando**.

Medir costos, aislar contexto, escribir tests antes de implementar, garantizar retrocompatibilidad cuando cambia un *harness* y pensar cómo portar un sistema a otra infraestructura son problemas puros de ingeniería de software. Solo subimos un escalón de abstracción. Y en ese nivel, volver a los fundamentos dejó de ser nostalgia de la vieja escuela: es lo único que separa un sistema que escala de una fábrica carísima de ruido.
