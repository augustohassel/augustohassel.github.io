---
title: "Niemand zahlt 20 Dollar für die KI, die er nutzt: Tokens, Evals und die Rückkehr des Engineerings"
author: "Augusto Hassel"
date: 2026-12-07T10:00:00-03:00
featured: true
image: "/img/blog/nadie-paga-20-usd-cover.jpg"
description: "Hinter 20-Dollar-Abos sehen die wahren Kosten von KI-Agenten ganz anders aus. Ehrliche Erfahrungen zu Token-Ökonomie, Produktivitätsparadoxon, warum Prompt-Evals klassische Integrationstests sind und was ein Harness-Wechsel bedeutet."
tags: ["Künstliche Intelligenz", "KI-Agenten", "Architektur", "Evals", "Software-Engineering"]
category: "Künstliche Intelligenz"
lang: "de"
translationKey: "nadie-paga-20-usd-por-la-ia"
series: "Ein KI-Toolkit bauen"
seriesOrder: 2
---

<p align="center" class="my-6">
  <img src="/img/blog/nadie-paga-20-usd-cover.jpg" alt="Redaktionelle Illustration eines Architektur-Eisbergs: ein kleiner Block über der Wasseroberfläche und ein komplexer technischer Bauplan darunter" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

In meinem [vorherigen Beitrag](/de/blog/denken-kann-nicht-delegiert-werden/) habe ich versprochen, unter die Motorhaube unseres Agenten-Workflows zu schauen und zu zeigen, wie wir die realen Kosten messen.

Eine ehrliche Klarstellung vorweg: **Ich bin kein Spezialist für KI-Infrastruktur**. Ich lerne auf die harte Tour, teste direkt im Produktivbetrieb und korrigiere unterwegs. Ich habe das Glück, in einem Umfeld zu arbeiten, das mir den Freiraum für echte Experimente gibt – und genau das hat mich früh mit Realitäten konfrontiert, die in polierten Social-Media-Demos selten vorkommen.

---

### Die 20-Dollar-Illusion

Wer heute Claude Code, Codex, Cursor oder GitHub Copilot über ein 10- oder 20-Dollar-Abo nutzt, sollte einer unbequemen Wahrheit ins Auge sehen: **Du zahlst nicht die tatsächlichen Kosten der Tokens, die du verbrauchst**.

Diese Einstiegstarife basieren auf massiven Subventionen – oder darauf, dass Gelegenheitsnutzer Power-User mitfinanzieren –, eingedämmt durch Zeitfenster, Wochenkontingente oder stille Modell-Downgrades. Der Realitätscheck kommt an dem Tag, an dem man mit agentischen Schleifen *„ernsthaft Code schreibt“* (Repositories lesen, Tests ausführen, Fehler iterieren) und direkt per API zahlt oder den Verbrauch per Telemetrie misst: Ein Entwickler im intensiven Betrieb verbraucht zum Listenpreis locker **100 bis 250+ USD pro Monat**.

Dabei lernt man zwei Dinge gleichzeitig: **Ohne Kontrolle wird es richtig teuer** – denn in langen Chats wird bei jedem Zug die gesamte Historie erneut gesendet und die Kosten wachsen quadratisch – und trotzdem **bleibt es weitaus günstiger als ein Senior-Entwickler**. Das Problem ist nicht der Preis an sich, sondern der Blindflug.

---

### Die anderen Kosten: Allein schneller, im Team langsamer?

Sobald man ernsthaft misst, merkt man, dass die Token-Rechnung nicht die einzigen versteckten Kosten sind. Mehrere aktuelle Branchenstudien beschreiben das sogenannte *KI-Produktivitätsparadoxon*:

- Das kontrollierte Experiment von [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) zeigte, dass erfahrene Entwickler in komplexen Repositories mit KI **19 % länger** brauchten – obwohl sie überzeugt waren, 20 % schneller gewesen zu sein.
- Die Auswertung von [Faros AI](https://www.faros.ai/blog/ai-software-engineering) ergab, dass die individuelle Aktivität zwar explodiert (+98 % mehr Pull Requests), die Review-Zeiten jedoch um **91 %** ansteigen und die echte Liefergeschwindigkeit des Teams praktisch stagniert.
- Und der [DORA-Bericht 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) bringt es auf den Punkt: KI repariert keine kaputten Prozesse – **sie ist ein Verstärker**.

Hinzu kommt eine sehr menschliche Falle: Wenn das Bauen plötzlich so schnell geht, **fangen wir an, Dinge umzusetzen, die wir früher gar nicht erst angefasst hätten**. Die Versuchung, neue Baustellen zu eröffnen oder zu überarchitekturieren, schnellt in die Höhe und verzögert konkrete Ergebnisse.

Sowohl ausufernde Token-Kosten als auch Reibungsverluste im Team haben dieselbe Ursache – und dieselbe Lösung: **Architektur**.

---

### Kostenkontrolle ist ein Architekturproblem

Als wir lokale Telemetrie (OpenTelemetry im Devcontainer) einführten, um den Verbrauch jedes einzelnen Issues in [AgentToolkit](https://github.com/datoscohen/AgentToolkit) zu messen, wurde schnell klar: Optimierung heißt nicht „kürzere Prompts schreiben“, sondern das System sauber schneiden:

- **Kontext isolieren:** Schwere Lesevorgänge (Datenbankschemata, Logs, `git diff`) laufen in spezialisierten Subagenten mit eigenem Kontextfenster und liefern nur ein kompaktes Fazit an den Hauptchat zurück.
- **Explizite Bremsen einbauen:** Obergrenzen für Tool-Aufrufe pro Subagent, saubere Sitzungsübergaben (*Session Handoff*), bevor der Verlauf aufbläht, und Git-Abkürzungen (*Fast-Path*), um unveränderte Dateien nicht erneut zu analysieren.
- **Denken vom Tippen trennen:** Ein teures Frontier-Modell für zwei bereits abgestimmte Codezeilen zu bezahlen ergibt keinen Sinn – genauso wenig wie ein günstiges Schnellmodell für Architektur-Audits.

So sieht ein Issue von Anfang bis Ende mit dieser Aufteilung von Rollen und Kontextbudgets aus:

```mermaid
sequenceDiagram
    autonumber
    actor P as Person
    participant O as Orchestrator<br/>(Chat-Modell)
    participant AN as analyst
    participant RF as fresh-reviewer
    participant DV as developer
    participant ED as data-explorer
    participant QA as qa-verifier
    participant SU as supervisor
    participant GI as issue-manager
    participant GH as GitHub

    P->>O: /work-issue und Issue-Nummer
    O->>O: Startzeile: Skill, Stufe und Modell
    O->>GH: Liest Issue und Board (nur lesend)
    alt Standard oder Tief
        O->>AN: Auftrag und Issue-Kontext
        AN-->>O: Bericht: Umfang, Daten, Annahmen
        O->>RF: Nur Text von Umfang und Plan
        RF-->>O: Lücken und Widersprüche
    end
    O->>GI: vorbereiten: Board-IDs auflösen
    GI-->>O: Dry-Run-Tabellen
    O->>P: Umfang, Fragen und Dry-Run
    P->>O: Bestätigt
    O->>GI: anwenden: In Progress, Sprint und Plan
    GI->>GH: Schreibt und liest zurück
    alt Leicht
        O->>DV: Scope-Dateien und abgestimmte Änderung
        DV-->>O: Bearbeitete Dateien (unvalidiert)
        O->>O: Prüft Umfang, validiert, prüft Kriterien
    else Standard oder Tief
        O->>O: Bearbeitet und validiert
        O->>QA: Akzeptanzkriterien
        QA-->>O: PASS / GAP / FAIL-Matrix
        O->>SU: git diff, Plan und Entscheidungen
        SU-->>O: Befunde und Vereinfachungen
    end
    opt Datenprüfung nötig
        O->>ED: Eingegrenzte Abfrage
        ED-->>O: Zusammenfassung, keine Rohtabellen
    end
    O->>O: Commit
    O->>P: Dry-Run für Push und PR
    P->>O: Bestätigt
    O->>GH: git push (Terminal)
    O->>GI: anwenden: PR und KI-Verbrauch
    GI->>GH: Öffnet PR und liest zurück
```

Doch sobald man das System in Bausteine zerlegt und anfängt, günstigere Modelle zu testen oder Skills anzupassen, steht man vor der ältesten Frage der Softwareentwicklung: **Woher weiß man, dass eine Änderung nichts Bestehendes kaputtgemacht hat?**

---

### Evals: Integrationstests unter neuem Namen (und die Rückkehr von TDD)

Heute ist **jeder, der mit KI Lösungen baut, ein potenzieller Entwickler**. Das Risiko: Wer ohne bewährte Praktiken und klassisches Architekturdenken startet, übersieht extrem leicht die Grundlagen.

Prompts, Skills und die Modellwahl pro Subagent zu testen ist keine mystische neue Disziplin – **es sind schlicht Integrations- und Regressionstests**. Wer eine Anweisung ändert oder ein günstigeres Modell einsetzt, braucht Rückwärtskompatibilität: den Nachweis, dass harte Regeln weiterhin gelten (Bestätigung vor dem Schreiben, das Issue wirklich lesen, Validierungen nicht überspringen).

Unsere eigene Testsuite (*Evals*) hat uns schnell vom Hype öffentlicher Benchmarks auf den Boden geholt: Populäre Modelle winkten Änderungen mit Floskeln durch, ohne das Issue gelesen zu haben; andere stießen bei MCP-Servern an Tool-Limits; und deutlich günstigere Modelle bestanden bei klar abgegrenzten Aufgaben exakt dieselben Tests.

> **Die unerwartete Rückkehr von TDD:** Jahrzehntelang predigte die Theorie, Tests *vor* dem Code zu schreiben – und seien wir ehrlich: Kaum jemand tat es wirklich, meist entstanden sie danach. Mit KI dreht sich das Blatt. Heute fühlt es sich völlig natürlich an zu sagen: *„Das System muss A, B und C erfüllen; schreib erst die Tests und dann die Implementierung.“* Für Agenten und ihre Evals gilt exakt dasselbe.

---

### Wenn sich der *Harness* ändert – und wie es weitergeht

Diese Tests schützen nicht nur vor eigenen Änderungen; sie sind auch die Lebensversicherung, wenn Plattformen den Boden unter deinen Füßen verschieben.

In letzter Zeit ist viel vom ***Harness*** der Modelle die Rede. Einfach gesagt ist der *Harness* (das „Geschirr“) nicht das Sprachmodell im Auswahlmenü, sondern **die Runtime, die es koordiniert**: Sie verwaltet den Kontext, startet Tools, steuert Berechtigungen und lädt deine Skills. Mit GitHub Copilot haben wir das hautnah erlebt, als wir vom lokalen Editor-Harness auf den neuen *Copilot Harness* migrieren mussten – inklusive Anpassungen bei Authentifizierung, MCP und Telemetrie.

Spannend dabei: Funktional **konvergieren** alle KI-Plattformen immer stärker auf dieselben Grundbausteine. Die echten Unterschiede bleiben bei Frontier-Modellen für wirklich harte Probleme, beim persönlichen Geschmack im Antwortstil und vor allem beim **Kosten-Nutzen-Verhältnis im eigenen Workflow**. Wir hängen stark von diesen Plattformen ab und müssen gleichzeitig so unabhängig wie möglich von einer einzelnen bleiben.

Genau in dieser Richtung liegen meine nächsten offenen Baustellen – und Stoff für kommende Beiträge:

- **Günstigere lokale Modelle:** Diesen Schritt habe ich noch nicht gemacht, er steht aber für klar abgegrenzte, kostengünstige Aufgaben fest auf meiner Liste.
- **Raus aus dem Editor:** Heute leben unsere Agenten in VS Code mit GitHub Copilot. Das große Ziel für die Zukunft ist jedoch, sie auf eine eigene, geteilte Infrastruktur mit dem **Google ADK (Agent Development Kit) in Gemini Enterprise** zu bringen – unabhängig vom einzelnen Entwickler-Arbeitsplatz.

---

### Wir haben nie aufgehört zu programmieren

Auch wenn wir nicht mehr jede Zeile wie früher von Hand eintippen: **Wir haben nie aufgehört zu programmieren**.

Kosten messen, Kontext isolieren, Tests vor dem Code schreiben, Rückwärtskompatibilität über Harness-Wechsel hinweg absichern und Systeme portierbar denken – das sind durch und durch klassische Probleme des Software-Engineerings. Wir sind lediglich eine Abstraktionsebene höher gestiegen. Und auf dieser Ebene ist die Rückkehr zu den Grundlagen keine Nostalgie, sondern der einzige Unterschied zwischen einem skalierbaren System und einer sehr teuren Lärmfabrik.
