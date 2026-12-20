---
title: "Skydive y un nuevo cambio de paradigma: cuando la IA deja de mirar código y toma el escritorio"
author: "Augusto Hassel"
date: 2026-12-20T20:00:00-03:00
featured: true
image: "/img/blog/skydive-cambio-de-paradigma-cover.jpg"
description: "Primeras impresiones probando Skydive en Windows, cómo mi asistente personal (Karina) me avisó apenas salió, el truco de combinarlo con Codex y Antigravity, y por qué terminé pasando de USD 20 a USD 100."
tags: ["Inteligencia Artificial", "Skydive", "ChatGPT", "Productividad", "Dev Containers"]
category: "Inteligencia Artificial"
lang: "es"
translationKey: "skydive-cambio-de-paradigma"
---

<p align="center" class="my-6">
  <img src="/img/blog/skydive-cambio-de-paradigma-cover.jpg" alt="Ilustración editorial arquitectónica de un escritorio minimalista con ventanas superpuestas controladas por una esfera de voz ámbar conectada a un contenedor Linux aislado" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Este posteo es un poco distinto a los anteriores: más que abrir el capó de una arquitectura específica, quiero contar algunas cosas que me vienen llamando la atención en el día a día y, en particular, mi primera experiencia con **Skydive** en ChatGPT.

Siento que estamos frente a otro cambio de paradigma —o al menos uno que sacudió fuerte mi dinámica de trabajo— y vale la pena bajarlo a tierra antes de que la industria nos pase por arriba con el próximo lanzamiento.

---

### Primero, el aviso de Karina

Me enteré casi de casualidad (creo que por Instagram, en la cuenta oficial) de que OpenAI había lanzado **Skydive** —el modo de ChatGPT que ve tu pantalla en tiempo real y controla la computadora por voz o texto— pero que inicialmente solo estaba disponible para Mac (salió el **14 de diciembre**).

En lugar de quedarme pendiente revisando noticias, le pedí a **Karina** —mi asistente personal, un *dot* de OpenAI— que se acordara de que me interesaba y le hiciera seguimiento. Literalmente cuatro días después, el **18 de diciembre**, me avisó ella misma: *"Acaba de salir para Windows"*.

Y no es la primera vez que me sorprende. Hace poco también me tiró un recordatorio de esos que te cambian el día: *"En un mes abre la inscripción al mundial, fijate si te vas a anotar"*. No solo se acordó: ya había buscado todas las pruebas que corrí este año, chequeado mis tiempos para confirmar que estoy en condiciones de mandar la inscripción y hasta me armó un plan de viaje sabiendo que después me quiero ir a otro lado.

Que un asistente personal empiece a funcionar así de proactivo ya me venía impresionando. Que encima ahora pueda interactuar directo con mi escritorio fue el remate.

---

### Lo primero que te vuela la cabeza: la velocidad

Ni bien lo probé en Windows, lo que más me impactó fue la **velocidad**. Hablarle a la computadora sabiendo que está viendo absolutamente todo lo que hay en la pantalla y decirle *"abrí tal ventana, hacela más grande, clickeá acá, buscame tal cosa, compará esto con esto"* tiene una fricción casi nula.

**Dato de color (y advertencia):** como en Plus entra dentro de una beta/promo con **una hora de uso semanal**, hay un detalle no menor: **no es una hora de vos hablando**. Si lo dejás prendido y está en silencio escuchando en modo activo, el reloj sigue corriendo igual. Te la fumás rapidísimo si te colgás.

---

### El verdadero truco: Skydive + agentes de código

Al rato de usarlo me di cuenta de que donde más brilla no es en reemplazar a las herramientas que ya uso, sino en **combinarse con ChatGPT, Codex, Antigravity o la que sea**.

Hay tareas que para un agente de código tradicional son mucho más engorrosas: abrir múltiples ventanas, saltar entre programas distintos, lidiar con configuraciones de varios *dev containers* o levantar entornos de Linux desde cero. Si bien muchas de esas cosas se pueden resolver por consola, me pareció absurdamente intuitivo **pedirle a una IA que me dé los pasos y dejar que Skydive los ejecute en mi máquina**.

Y acá se abre una puerta enorme que todavía ni empecé a explorar del todo: pedirle a Skydive que resuelva algo a mano, que **vaya anotando lo que hizo** y después pasarle esos apuntes a cualquier IA de desarrollo para transformarlo en una automatización real.

---

### Mi prueba piloto: replicar *dev containers* fuera de VS Code

Como vengo del palo de VS Code, me gustan mucho los *dev containers*. El problema es que no estaba encontrando una experiencia idéntica ni en **Codex** (cuando lo uso en su propia interfaz) ni en **Antigravity**. Hoy uso Antigravity dentro de VS Code con su chat, pero trabajando dentro de un *dev container* pierdo cosas clave —por ejemplo, el acceso al navegador.

Era un proyecto que venía pateando por falta de tiempo: la alternativa más cercana era virtualizar un Ubuntu y armar todo ahí adentro.

Así que le tiré la posta a Skydive: *"Che, necesito que pensemos una manera de replicar un dev container"*. De golpe me hizo el análisis y empezó a generarme toda la configuración para virtualizar la máquina. No solo eso: llegamos al punto de tener **un acceso directo en Windows** que levanta un contenedor corriendo Linux con Antigravity adentro y me abre la interfaz en Windows ya conectada a ese entorno.

Como prueba piloto estuvo buenísimo. El siguiente paso ya se lo delegué a **Codex** para armar la estrategia y replicarlo en todos mis repos personales (tengo algunos repartidos entre Antigravity y Codex, mientras que todo lo laboral sigue yendo con GitHub Copilot).

---

### Caí: de USD 20 a USD 100

La hora semanal que te dan en la prueba se queda recontra corta. Así que **claramente caí**: terminé pasando a la versión **Pro** —que te da **5 horas semanales**—, saltando de USD 20 a USD 100 por mes. Al menos un mes lo voy a probar para ver qué tanto rinde.

La idea es aprovechar ese envión para seguir empujando los proyectos que tengo andando y, si me da la vida, meterme en algo que tengo muy pendiente entre las miles de cosas que doy vueltas en la cabeza: **investigar cómo hacer ingeniería inversa de algo así y correrlo con modelos locales**.

---

### Un momento difícil (y muy divertido)

La realidad es que es un momento **re divertido** para estar en esta industria. Salen cosas todo el tiempo —entre los IDEs, OpenAI, **Claude Code** sacando novedades cada día y medio— y es casi imposible estar al día con todo.

Agota un poco intentar seguirle el ritmo, sí. Pero nunca fue tan entretenido sentarse frente a la compu a probar qué se puede armar.
