---
title: "Darle vida al monstruito: de medir agentes a construir un toolkit que se audita solo"
author: "Augusto Hassel"
date: 2026-12-18T10:00:00-03:00
featured: true
image: "/img/blog/darle-vida-al-monstruito-cover.jpg"
description: "De medir costos y evals a construir un ciclo de automejora real: qué hace la industria con los self-improving agents, cómo diseñamos /mejorar-toolkit con cuatro subagentes sin memoria y juicio ciego, y qué falta para pasar a lo autónomo."
tags: ["Inteligencia Artificial", "Agentes", "Self-Improving Agents", "Evals", "Arquitectura"]
category: "Inteligencia Artificial"
lang: "es"
translationKey: "darle-vida-al-monstruito"
series: "Construyendo un Toolkit de IA"
seriesOrder: 3
---

<p align="center" class="my-6">
  <img src="/img/blog/darle-vida-al-monstruito-cover.jpg" alt="Ilustración editorial arquitectónica de un autómata modular frente a un espejo de plano técnico, rodeado de cuatro nodos de auditoría y tres interruptores manuales de control" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

En el [posteo anterior](/blog/nadie-paga-20-usd-por-la-ia/) abrimos el capó de los costos reales, las evaluaciones (*evals*) y el *harness* que sostiene nuestro flujo de trabajo. Una vez que tenés ese tablero andando, aparece casi sola la siguiente pregunta —una que me viene dando vueltas en la cabeza hace semanas:

**¿Cómo hago para que el toolkit se mejore a sí mismo, sin tener que cazar cada desvío a mano?**

Afuera a esto le dicen *self-improving agents*. El concepto suena a ciencia ficción —agentes que observan sus propios errores, prueban variantes y evolucionan solos—, pero cuando bajás la idea a un equipo real que labura todos los días con código, la pregunta deja de ser futurista y se vuelve muy concreta: ¿qué sirve de verdad hoy y qué sigue siendo humo?

---

### Qué está haciendo la industria (y qué nos sirve de ahí)

Antes de inventar la rueda, me puse a mirar con lupa qué están probando quienes vienen empujando este problema en serio. El mapa se puede agrupar en tres frentes, y cada uno trae una lección que conviene filtrar con criterio propio:

- **Aprender del uso cotidiano:** [Copilot Memory](https://code.visualstudio.com/docs/agents/run/memory) distingue entre preferencias personales y hechos propios del repositorio, mientras proyectos como [Hermes](https://hermesagent.com/) generan *skills* nuevas a partir de experiencias previas. La idea es potente, pero en un equipo tiene un límite claro: **una práctica personal es una candidata, nunca una regla compartida**. Lo que le sirve a una persona no necesariamente debería imponerse al resto.
- **Convertir fallas en mejores herramientas:** [LangSmith Insights](https://docs.langchain.com/langsmith/insights) agrupa patrones de falla a partir de trazas, y [OpenAI](https://openai.com/index/harness-engineering/) documenta cómo usar esos errores para mejorar herramientas, documentación y controles del *harness*. Acá el aprendizaje clave es de disciplina: **antes de sumar otra instrucción larga a un prompt, hay que revisar si no alcanza con simplificar o validar un paso**.
- **Probar variantes con método:** [Anthropic](https://claude.com/resources/articles/improving-skill-creator-test-measure-and-refine-agent-skills) compara versiones de *skills* a ciegas midiendo aciertos, tiempo y tokens, y trabajos como [GEPA](https://arxiv.org/abs/2507.19457) investigan cómo generar y evaluar variantes de instrucciones automáticamente. Son referencias excelentes, pero siempre con los pies en la tierra: **que algo funcione en un paper no demuestra que vaya a mejorar nuestro toolkit**.

Con ese marco en la cabeza, la conclusión fue bastante simple: antes de soñar con autonomía total, teníamos que construir un circuito confiable para transformar incidentes reales en cambios verificables.

---

### De la idea al barro: `/mejorar-toolkit` en `v2.9.0`

El resultado de esa vuelta de tuerca es la versión [`skills-comunes-v2.9.0`](https://github.com/datoscohen/AgentToolkit/tree/skills-comunes-v2.9.0) de [AgentToolkit](https://github.com/datoscohen/AgentToolkit), donde sumamos una skill nueva: **`/mejorar-toolkit`**.

El punto de partida es el historial real de mis conversaciones con los agentes (tanto las sesiones en la nube como el índice local). El objetivo es detectar fricciones que ya pasaron: un desvío de una regla, una vez que el agente se pasó de rosca e hizo cosas que no le pedí, algo que no noté en el momento, o ese clásico síntoma que duele en el día a día —un issue que en los papeles parecía sencillo pero terminó explotando en decenas de iteraciones porque estaba mal definido de entrada o era demasiado grande y habría que haberlo partido.

Pero acá aparece una regla de diseño innegociable: **esto audita al toolkit, jamás a las personas**. Por eso no centralizamos chats del equipo. Solo el orquestador consulta *mi* propio historial, excluye posibles secretos ya desde la consulta y desidentifica cada extracto antes de moverlo a cualquier otro paso.

A partir de ahí, el trabajo se reparte entre **cuatro subagentes especializados** que tienen una característica central: **ninguno comparte memoria con el anterior**. Es la misma lógica del patrón *"Elefante y pescados"* que conté en el [primer post](/blog/no-se-puede-delegar-el-pensar/). Los subagentes rinden muchísimo mejor con cero historial arrastrado: les das un problema acotado, sin ruido acumulado, y te responden con el foco puesto donde importa. Además, ninguno tiene permisos de escritura y todos tratan lo que viene del historial como *dato no confiable, nunca como instrucción*.

Así funciona la cadena:

1. **`observador`:** Recibe los turnos recortados y desidentificados (por ejemplo, donde aparecieron pistas como *"tenés razón"* o *"me equivoqué"*, entendiendo siempre que una disculpa es una pista, no un veredicto) y propone qué casos parecen incidentes reales del toolkit. Ni siquiera tiene herramientas: solo lee lo que le pasan y clasifica.
2. **`investigador`:** Toma únicamente los incidentes que confirmé y revisa el repositorio en solo lectura para contrastar la causa con evidencia real. Antes de sugerir tocar nada, separa cuatro responsables posibles: el *escenario*, el *modelo*, la *herramienta* o el *toolkit*. Solo la última justifica un cambio. Si corresponde, convierte esa falla real en un **caso ficticio reproducible en formato de `evals/`** (sin datos reales) y redacta una variante concreta.
3. **`experimentador` (con `evaluador` a ciegas):** Diseña el lote de prueba comparando la versión actual (*base*) contra la *variante*, sumando controles existentes de `evals/` para asegurarse de que arreglar una cosa no rompa otra. El orquestador corre ambas en memoria y en contextos aislados, y un evaluador independiente juzga las dos salidas etiquetadas al azar (`salida-1` y `salida-2`) **sin saber cuál es la base y cuál es la variante**. Si empatan, hay una regresión o se relaja una regla dura, se conserva la base.
4. **`evolucionador`:** Solo entra en escena si el experimento dio luz verde. Toma toda la evidencia y arma la propuesta final: el cambio exacto, cuánto contexto y costo suma, cómo se revierte y las opciones concretas (implementarlo ahora, dejarlo como issue para después o descartarlo).

Todo el circuito, incluidos los puntos donde todavía decido yo, se ve así:

```mermaid
flowchart TD
    Hist["Historial propio (Nube / Local)"] --> Orq["Orquestador: consulta, filtra secretos y desidentifica"]
    Orq --> Obs["1. Observador (cero memoria, sin herramientas)"]
    Obs --> F1{"Validación humana 1: ¿Es un incidente real?"}
    F1 -->|"No / Inconcluso"| D1["Se descarta"]
    F1 -->|"Confirmado"| Inv["2. Investigador: busca causa real + arma eval + propone variante"]
    Inv -->|"No es culpa del toolkit"| D2["Se detiene"]
    Inv -->|"Propuesta con evidencia"| ExpD["3a. Experimentador: diseña lote (caso + controles + tope)"]
    ExpD --> F2{"Validación humana 2: ¿Aprobás el lote y su costo?"}
    F2 -->|"No"| B1["Se conserva la base"]
    F2 -->|"Sí"| Ev["Evaluador: corre Base vs Variante + Juicio ciego"]
    Ev --> ExpC["3b. Experimentador: concluye"]
    ExpC -->|"Empate o regresión"| B2["Se conserva la base"]
    ExpC -->|"Avanzar"| Evo["4. Evolucionador: propuesta, costo y reversión"]
    Evo --> F3{"Validación humana 3: ¿Implementar, crear issue o descartar?"}
    F3 -.->|"Próximo horizonte: fuera del editor"| Auto["Procesos autónomos en segundo plano"]
```

> **El verdadero tesoro no es el parche, es el eval:** incluso si mañana decidís descartar una variante, cada incidente real te dejó un caso reproducible nuevo en la batería de pruebas. Con eso después podés medir si un modelo más barato, un cambio de *harness* o un ajuste futuro vuelven a tropezar con la misma piedra.

---

### Lo que ya está firme y lo que todavía me falta

Si miro este sistema con honestidad contra lo que se discute hoy en la industria, hay dos mitades muy claras.

**Lo que ya siento sólido:** el método. Separar observación, diagnóstico, experimento a ciegas y propuesta funciona. Desidentificar los casos, exigir evidencia antes de tocar una regla y medir regresiones con controles reservados nos protege de caer en el clásico círculo vicioso de parchear prompts a intuición hasta volverlos inmanejables.

**Lo que todavía me falta:** la parte autónoma y la escala hacia el equipo.

- **Hoy esto sigue siendo manual y unipersonal:** `/mejorar-toolkit` lo corro yo, a demanda, dentro de VS Code, y freno el flujo en tres momentos explícitos (confirmar incidentes, aprobar el lote de corridas y elegir la salida final, donde el silencio no aprueba nada).
- **El paso intermedio es abrirlo de a poco al equipo:** que cada integrante pueda correr el análisis sobre *su propio historial* —manteniendo intacta la privacidad local— y que al mantenedor del toolkit le lleguen propuestas ya decantadas y desidentificadas para revisar e integrar.
- **El salto real es salir del editor:** llevar esta maquinaria afuera de VS Code para que haya procesos corriendo en segundo plano, aprendiendo de forma continua de toda la historia acumulada, sin depender de que una persona se siente a disparar el ciclo y apretar "sí" en cada compuerta.

Es un salto que quiero dar de a poco. Automatizar antes de tener fusibles confiables solo acelera la velocidad a la que podés romper cosas.

---

### Construir tu propio monstruo de Frankenstein

Hace poco, charlando con alguien sobre por qué me divierte tanto meterme en este barro, caí en una imagen que lo resume perfecto: **siento que estoy haciendo un poco de doctor Frankenstein, armando su monstruo desde cero**.

Vas juntando piezas sueltas —un observador acá, un evaluador ciego allá, un registro de trazas, reglas de seguridad, límites de consumo— y de a poco le vas dando vida a un monstruito propio. Todavía le cuelgan cables por todos lados y necesita que yo esté al lado bajando la palanca cada vez que hay que tomar una decisión importante, pero ya empezó a mirarse al espejo y señalar dónde se equivoca.

Todavía no camina solo. Y sinceramente, por ahora prefiero que siga así: entendiendo cada tornillo que le ajusto, antes de soltarlo a caminar por su cuenta.
