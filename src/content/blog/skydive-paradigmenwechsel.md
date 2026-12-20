---
title: "Skydive und ein neuer Paradigmenwechsel: Wenn die KI nicht mehr nur Code liest, sondern den Desktop übernimmt"
author: "Augusto Hassel"
date: 2026-12-20T20:00:00-03:00
featured: true
image: "/img/blog/skydive-cambio-de-paradigma-cover.jpg"
description: "Erste Eindrücke mit Skydive unter Windows, wie mir meine persönliche Assistentin (Karina) sofort Bescheid gab, die Kombination mit Codex und Antigravity – und warum ich von 20 auf 100 USD gewechselt bin."
tags: ["Künstliche Intelligenz", "Skydive", "ChatGPT", "Produktivität", "Dev Containers"]
category: "Künstliche Intelligenz"
lang: "de"
translationKey: "skydive-cambio-de-paradigma"
---

<p align="center" class="my-6">
  <img src="/img/blog/skydive-cambio-de-paradigma-cover.jpg" alt="Redaktionelle Architektur-Illustration eines minimalistischen Desktop-Arbeitsplatzes mit überlagerten Bauplan-Fenstern, gesteuert von einer leuchtend bernsteinfarbenen Sprachsphäre mit Verbindung zu einem isolierten Linux-Container" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Dieser Beitrag ist etwas anders als die bisherigen: Statt eine konkrete Architektur aufzuschrauben, möchte ich ein paar Dinge teilen, die mir gerade im Alltag auffallen – und vor allem meine ersten Erfahrungen mit **Skydive** in ChatGPT.

Es fühlt sich wirklich nach dem nächsten Paradigmenwechsel an – zumindest nach einem, der meinen Workflow ordentlich durchgeschüttelt hat –, und es lohnt sich, das festzuhalten, bevor die Branche nächste Woche schon die nächste Neuheit drüberlegt.

---

### Zuerst der Hinweis von Karina

Ich habe eher zufällig (ich glaube auf Instagram, auf dem offiziellen Account) mitbekommen, dass OpenAI **Skydive** veröffentlicht hat – den Modus in ChatGPT, der deinen Bildschirm in Echtzeit sieht und den Computer per Sprache oder Text steuert –, zunächst aber nur für macOS (Release war am **14. Dezember**).

Statt ständig selbst nach News zu schauen, habe ich **Karina** – meine persönliche Assistentin, einen *Dot* von OpenAI – gebeten, sich zu merken, dass mich das interessiert, und dranzubleiben. Buchstäblich vier Tage später, am **18. Dezember**, meldete sie sich von selbst: *„Es ist gerade für Windows erschienen.“*

Und das war nicht das erste Mal, dass sie mich überrascht hat. Vor Kurzem schickte sie mir eine dieser Erinnerungen, die einem echt den Tag retten: *„In einem Monat öffnet die Anmeldung für die WM – schau, ob du dich anmeldest.“* Sie hatte nicht nur daran gedacht, sondern gleich alle meine diesjährigen Rennen und Zeiten herausgesucht, um zu bestätigen, dass ich qualifiziert bin, und sogar schon einen Reiseplan entworfen, weil sie wusste, dass ich danach noch woanders hinwill.

Dass ein persönlicher Assistent so proaktiv agiert, hat mich schon beeindruckt. Dass die KI jetzt aber auch direkt auf meinen Desktop zugreifen kann, war endgültig der Punkt.

---

### Was dich als Erstes umhaut: die Geschwindigkeit

Kaum unter Windows ausprobiert, hat mich vor allem die **Geschwindigkeit** umgehauen. Mit dem Computer zu sprechen, während er wirklich alles auf dem Bildschirm sieht – *„mach das Fenster auf, zieh es größer, klick hier, such mir das raus, vergleich die beiden“* –, hat praktisch keine Reibung mehr.

**Kleiner Hinweis (und Warnung):** Da Skydive bei Plus im Rahmen einer Beta/Aktion mit **einer Stunde pro Woche** läuft, gibt es einen Haken: **Es ist nicht eine Stunde, in der du sprichst.** Wenn du es einfach stumm mit aktiver Zuhörfunktion weiterlaufen lässt, tickt die Uhr trotzdem herunter. Die Stunde ist schneller weg, als man denkt.

---

### Der eigentliche Trick: Skydive + Coding-Agenten

Nach kurzer Zeit wurde mir klar: Die größte Stärke liegt nicht darin, meine bestehenden Werkzeuge zu ersetzen, sondern Skydive **mit ChatGPT, Codex, Antigravity oder was auch immer man nutzt zu kombinieren**.

Manche Aufgaben sind für klassische Coding-Agenten schlicht umständlich: mehrere Fenster öffnen, zwischen verschiedenen Programmen springen, mehrere *Dev Containers* konfigurieren oder Linux-Umgebungen von Grund auf hochziehen. Klar geht vieles davon im Terminal – aber es fühlte sich absurd intuitiv an, **einer KI die Schritte zu entlocken und Skydive sie direkt auf meinem Rechner ausführen zu lassen**.

Und damit öffnet sich eine riesige Tür, die ich noch kaum ausgereizt habe: Skydive etwas von Hand erledigen lassen, dabei **mitschreiben lassen, was es getan hat**, und diese Notizen anschließend an eine Entwicklungs-KI übergeben, um daraus eine echte Automatisierung zu bauen.

---

### Mein Pilotprojekt: *Dev Containers* außerhalb von VS Code

Da ich aus der VS-Code-Welt komme, mag ich *Dev Containers* sehr. Das Problem: Weder in **Codex** (in der eigenen Oberfläche) noch in **Antigravity** fand ich exakt dasselbe Erlebnis. Derzeit nutze ich Antigravity innerhalb von VS Code mit dem Chat – aber im *Dev Container* verliere ich wichtige Dinge, etwa den Zugriff auf den Browser.

Es war so ein Projekt, das ich aus Zeitmangel ständig vor mir hergeschoben habe: Die naheliegendste Alternative war, ein Ubuntu zu virtualisieren und dort alles einzurichten.

Also habe ich es Skydive direkt gesagt: *„Wir müssen einen Weg finden, einen Dev Container nachzubauen.“* Sofort analysierte es das Ganze und begann, die komplette Konfiguration für die Virtualisierung zu erstellen. Und nicht nur das: Am Ende hatte ich **eine Verknüpfung unter Windows**, die einen Container mit Linux und Antigravity startet und die Windows-Oberfläche direkt damit verbindet.

Als Pilotprojekt war das großartig. Den nächsten Schritt habe ich bereits an **Codex** übergeben, um die Strategie für alle meine privaten Repos zu entwerfen (einige laufen mit Antigravity, andere mit Codex, während die reguläre Arbeit bei GitHub Copilot bleibt).

---

### Ich bin schwach geworden: von 20 auf 100 USD

Die eine Stunde pro Woche ist viel zu schnell vorbei. Also **bin ich klarerweise schwach geworden**: Ich bin auf **Pro** umgestiegen – mit **5 Stunden pro Woche** – und damit von 20 USD auf 100 USD im Monat. Zumindest einen Monat probiere ich es aus und schaue, wie viel es bringt.

Die Idee ist, diesen Schwung für meine laufenden Projekte mitzunehmen und mich, wenn es zeitlich drin ist, endlich an ein altes Wunschthema zu wagen: **herausfinden, wie man so etwas per Reverse Engineering mit lokalen Modellen nachbauen kann**.

---

### Eine anstrengende (und wahnsinnig spaßige) Zeit

Ehrlich gesagt ist es eine **wahnsinnig spannende** Zeit in dieser Branche. Ständig erscheint etwas Neues – bei den IDEs, bei OpenAI und **Claude Code**, das gefühlt alle anderthalb Tage Updates raushaut. Es ist kaum noch möglich, überall auf dem Laufenden zu bleiben.

Ja, das Tempo strengt manchmal an. Aber es war noch nie so unterhaltsam, sich an den Rechner zu setzen und einfach auszuprobieren, was man bauen kann.
