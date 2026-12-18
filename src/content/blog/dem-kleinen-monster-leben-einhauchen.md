---
title: "Dem kleinen Monster Leben einhauchen: Vom Messen von Agenten zu einem sich selbst prüfenden Toolkit"
author: "Augusto Hassel"
date: 2026-12-18T10:00:00-03:00
featured: true
image: "/img/blog/darle-vida-al-monstruito-cover.jpg"
description: "Von Token-Kosten und Evals zu einem echten Selbstverbesserungs-Kreislauf: Was die Branche bei Self-Improving Agents macht, wie wir /mejorar-toolkit mit vier zustandslosen Subagenten und Blindbewertung gebaut haben und was noch bis zur echten Autonomie fehlt."
tags: ["Künstliche Intelligenz", "KI-Agenten", "Self-Improving Agents", "Evals", "Architektur"]
category: "Künstliche Intelligenz"
lang: "de"
translationKey: "darle-vida-al-monstruito"
series: "Ein KI-Toolkit bauen"
seriesOrder: 3
---

<p align="center" class="my-6">
  <img src="/img/blog/darle-vida-al-monstruito-cover.jpg" alt="Redaktionelle Architektur-Illustration eines modularen Automaten vor einem technischen Bauplan-Spiegel, umgeben von vier Prüfknoten und drei manuellen Sicherheitsschaltern" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

In meinem [vorherigen Beitrag](/de/blog/niemand-zahlt-20-dollar-fuer-die-ki/) haben wir unter die Motorhaube realer Token-Kosten, Evaluationen (*Evals*) und des *Harness* geschaut, das unseren Arbeitsalltag trägt. Sobald dieses Fundament läuft, stellt sich die nächste Frage fast von allein – und sie beschäftigt mich seit Wochen:

**Wie bringe ich das Toolkit dazu, sich selbst zu verbessern, ohne jede Abweichung von Hand jagen zu müssen?**

Draußen nennt man das *Self-Improving Agents*. Das klingt erst einmal nach Science-Fiction – Agenten, die ihre eigenen Fehler beobachten, Varianten testen und sich eigenständig weiterentwickeln. Holt man die Idee aber auf den Boden eines echten Entwicklungsteams zurück, wird die Frage sehr konkret: Was funktioniert heute wirklich, und was ist noch reiner Hype?

---

### Was die Branche gerade macht (und was davon wirklich zählt)

Bevor ich das Rad neu erfinde, habe ich mir genau angesehen, woran Teams arbeiten, die dieses Thema ernsthaft vorantreiben. Die Landschaft lässt sich grob in drei Richtungen aufteilen – und jede bringt eine Lehre mit, die man mit eigenem Urteil filtern sollte:

- **Aus dem Alltag lernen:** [Copilot Memory](https://code.visualstudio.com/docs/agents/run/memory) unterscheidet zwischen persönlichen Vorlieben und Fakten des Repositories, während Projekte wie [Hermes](https://hermesagent.com/) neue *Skills* direkt aus gesammelten Erfahrungen erzeugen. Ein starker Ansatz, der im Team aber eine klare Grenze hat: **Eine persönliche Gewohnheit ist ein Kandidat, niemals automatisch eine gemeinsame Regel**. Was einer Person hilft, sollte nicht ungeprüft allen anderen aufgezwungen werden.
- **Fehler in besseres Tooling übersetzen:** [LangSmith Insights](https://docs.langchain.com/langsmith/insights) gruppiert Fehlermuster aus Traces, und [OpenAI](https://openai.com/index/harness-engineering/) beschreibt, wie sich Fehler nutzen lassen, um Werkzeuge, Dokumentation und Kontrollen im *Harness* zu schärfen. Die zentrale Disziplin-Regel dahinter: **Bevor man den nächsten Absatz an einen Prompt hängt, sollte man prüfen, ob Vereinfachen oder das Validieren eines Schritts nicht ausreicht**.
- **Varianten methodisch testen:** [Anthropic](https://claude.com/resources/articles/improving-skill-creator-test-measure-and-refine-agent-skills) vergleicht Skill-Versionen im Blindtest anhand von Trefferquote, Zeit und Tokens, und Arbeiten wie [GEPA](https://arxiv.org/abs/2507.19457) untersuchen, wie sich Instruktionsvarianten automatisch erzeugen und prüfen lassen. Hervorragende Impulse – mit einer bodenständigen Einschränkung: **Nur weil etwas in einem Paper funktioniert, heißt das noch lange nicht, dass es unser Toolkit besser macht**.

Mit diesem Rahmen war die Schlussfolgerung klar: Bevor wir von voller Autonomie träumen, brauchten wir einen verlässlichen Kreislauf, der reale Vorfälle in überprüfbare Änderungen verwandelt.

---

### Von der Idee in die Praxis: `/mejorar-toolkit` in `v2.9.0`

Das Ergebnis dieser Runde ist die Version [`skills-comunes-v2.9.0`](https://github.com/datoscohen/AgentToolkit/tree/skills-comunes-v2.9.0) von [AgentToolkit](https://github.com/datoscohen/AgentToolkit), in der eine neue Skill dazugekommen ist: **`/mejorar-toolkit`**.

Ausgangspunkt ist der echte Gesprächsverlauf mit meinen Agenten (sowohl Cloud-Sitzungen als auch der lokale Index). Ziel ist es, Reibungen aufzuspüren, die tatsächlich passiert sind: eine verletzte Regel, ein Moment, in dem der Agent übers Ziel hinausschoss und Dinge tat, um die niemand gebeten hatte, etwas, das mir im Alltag durchgerutscht ist, oder dieser schmerzhafte Klassiker – ein Issue, das auf dem Papier simpel wirkte, aber plötzlich in Dutzende Runden explodierte, weil die Ausgangsdefinition unscharf oder das Issue schlicht zu groß war und hätte geteilt werden müssen.

Dabei gilt eine nicht verhandelbare Design-Regel: **Hier wird das Toolkit geprüft, niemals der Mensch**. Deshalb zentralisieren wir keine Team-Chats. Ausschließlich der Orchestrator fragt *meinen* eigenen Verlauf ab, filtert potenzielle Geheimnisse schon auf Abfrageebene heraus und anonymisiert jeden Auszug, bevor er weitergereicht wird.

Ab da teilen sich **vier spezialisierte Subagenten** die Arbeit – mit einer entscheidenden Eigenschaft: **Keiner teilt ein Gedächtnis mit dem vorherigen**. Es ist dieselbe Logik wie beim Muster *„Elefant und Fische“* aus meinem [ersten Beitrag](/de/blog/denken-kann-nicht-delegiert-werden/). Subagenten liefern mit null Altlasten dramatisch bessere Ergebnisse: Man gibt ihnen ein eng abgegrenztes Problem ohne angesammeltes Rauschen, und sie bleiben messerscharf beim Wesentlichen. Zudem hat keiner von ihnen Schreibrechte, und alle vier behandeln Auszüge aus dem Verlauf strikt als *nicht vertrauenswürdige Daten, niemals als Anweisung*.

So läuft die Kette ab:

1. **`observer` (`observador`):** Bekommt die gekürzten, anonymisierten Züge (etwa dort, wo Signale wie *„du hast recht“* oder *„mein Fehler“* auftauchen – immer mit dem Grundsatz, dass eine Entschuldigung ein Hinweis ist, kein Urteil) und schlägt Fälle vor, die nach echten Toolkit-Vorfällen aussehen. Er hat nicht einmal Werkzeuge: Er liest nur, was er bekommt, und klassifiziert.
2. **`investigator` (`investigador`):** Übernimmt ausschließlich die von mir bestätigten Vorfälle und prüft das Repository nur lesend auf belastbare Belege. Bevor überhaupt eine Änderung vorgeschlagen wird, trennt er vier mögliche Ursachen: *Szenario*, *Modell*, *Werkzeug* oder *Toolkit*. Nur Letzteres rechtfertigt eine Anpassung. Ist das der Fall, übersetzt er den realen Vorfall in einen **reproduzierbaren fiktiven Testfall im `evals/`-Format** (ohne echte Daten) und entwirft eine konkrete Variante.
3. **`experimenter` (`experimentador`) mit blindem `evaluator`:** Plant den Testlauf zwischen aktueller Version (*Basis*) und *Variante* samt reservierter Kontrollfälle aus `evals/`, damit ein Fix an einer Stelle nichts an anderer Stelle kaputtmacht. Der Orchestrator führt beide isoliert im Speicher aus, und ein unabhängiger Evaluator bewertet die zufällig beschrifteten Ausgaben (`ausgabe-1` und `ausgabe-2`), **ohne zu wissen, welche die Basis und welche die Variante ist**. Bei Gleichstand, Regression oder gelockerten harten Regeln bleibt die Basis bestehen.
4. **`evolver` (`evolucionador`):** Kommt erst ins Spiel, wenn das Experiment grünes Licht gibt. Er bündelt den konkreten Vorschlag: exakte Änderung, zusätzlicher Kontext- und Token-Aufwand, Rückbauplan und die drei Optionen (sofort umsetzen, als Issue für später anlegen oder verwerfen).

Der gesamte Kreislauf – inklusive der drei Stellen, an denen heute noch ich entscheide – sieht so aus:

```mermaid
flowchart TD
    Hist["Eigener Verlauf (Cloud / Lokal)"] --> Orq["Orchestrator: fragt ab, filtert Geheimnisse und anonymisiert"]
    Orq --> Obs["1. Observer (null Gedächtnis, keine Tools)"]
    Obs --> F1{"Menschliche Prüfung 1: Echter Vorfall?"}
    F1 -->|"Nein / Unklar"| D1["Verworfen"]
    F1 -->|"Bestätigt"| Inv["2. Investigator: Ursache belegen + Eval bauen + Variante entwerfen"]
    Inv -->|"Kein Toolkit-Fehler"| D2["Gestoppt"]
    Inv -->|"Belegter Vorschlag"| ExpD["3a. Experimenter: Batch planen (Fall + Kontrollen + Limit)"]
    ExpD --> F2{"Menschliche Prüfung 2: Batch und Kostenlimit freigeben?"}
    F2 -->|"Nein"| B1["Basis behalten"]
    F2 -->|"Ja"| Ev["Evaluator: Basis vs. Variante + Blindbewertung"]
    Ev --> ExpC["3b. Experimenter: Fazit"]
    ExpC -->|"Gleichstand oder Regression"| B2["Basis behalten"]
    ExpC -->|"Freigabe"| Evo["4. Evolver: Diff, Kosten und Rückbauplan"]
    Evo --> F3{"Menschliche Prüfung 3: Umsetzen, Issue anlegen oder verwerfen?"}
    F3 -.->|"Nächster Horizont: raus aus dem Editor"| Auto["Autonome Hintergrundprozesse"]
```

> **Der eigentliche Schatz ist nicht der Patch, sondern der Eval:** Selbst wenn man eine Variante morgen wieder verwirft, hinterlässt jeder bestätigte Vorfall einen neuen reproduzierbaren Testfall in der Suite. Damit lässt sich später jederzeit prüfen, ob ein günstigeres Modell, ein *Harness*-Wechsel oder eine spätere Anpassung wieder über denselben Stein stolpert.

---

### Was bereits trägt – und was mir noch fehlt

Wenn ich dieses System ehrlich mit dem vergleiche, woran die Branche arbeitet, sehe ich zwei sehr klare Hälften.

**Was sich schon richtig solide anfühlt:** die Methode. Beobachtung, Ursachenanalyse, Blindexperiment und Änderungsvorschlag sauber zu trennen funktioniert. Anonymisierte Fälle, Belegpflicht vor jeder Regeländerung und Kontrollfälle gegen Regressionen bewahren uns vor dem klassischen Teufelskreis, Prompts nach Bauchgefühl zu flicken, bis sie unwartbar werden.

**Was mir noch fehlt:** echte Autonomie und die schrittweise Öffnung fürs Team.

- **Heute ist das Ganze noch manuell und auf eine Person begrenzt:** `/mejorar-toolkit` starte ich selbst, auf Abruf, innerhalb von VS Code, und halte den Ablauf an drei expliziten Kontrollpunkten an (Vorfälle bestätigen, Test-Batch samt Limit freigeben und über die Umsetzung entscheiden – wobei Schweigen niemals als Zustimmung gilt).
- **Der logische Zwischenschritt ist die schrittweise Öffnung im Team:** Jedes Teammitglied soll die Analyse über *seinen eigenen Verlauf* fahren können – bei voller lokaler Privatsphäre –, sodass beim Maintainer des Toolkits bereits verdichtete, anonymisierte Vorschläge zum Prüfen ankommen.
- **Der eigentliche Sprung ist der Weg raus aus dem Editor:** diese Maschinerie aus VS Code heraus in autonome Hintergrundprozesse zu verlagern, die kontinuierlich aus der angesammelten Historie lernen, ohne dass ein Mensch den Zyklus manuell anstoßen und an jeder Schranke abnicken muss.

Diesen Sprung will ich bewusst Schritt für Schritt gehen. Zu automatisieren, bevor die Sicherungen zuverlässig sitzen, beschleunigt nur das Tempo, mit dem man Dinge kaputtmacht.

---

### Sein eigenes Frankenstein-Monster bauen

Kürzlich sprach ich mit jemandem darüber, warum mir diese Tüftelei eigentlich so viel Spaß macht, und dabei fiel mir ein Bild ein, das es perfekt trifft: **Ich fühle mich ein bisschen wie Doktor Frankenstein, der sein Monster von Grund auf zusammensetzt**.

Man verbindet lauter Einzelteile – hier einen Beobachter, dort einen blinden Bewerter, Trace-Logs, Schutzregeln, Verbrauchsgrenzen – und haucht so Stück für Stück einem eigenen kleinen Wesen Leben ein. Noch hängen überall Kabel heraus, und es braucht mich neben dem Tisch am Hebel, sobald eine echte Entscheidung ansteht; aber es hat bereits angefangen, in den Spiegel zu schauen und zu zeigen, wo es sich irrt.

Allein laufen kann es noch nicht. Und ehrlich gesagt ist mir das im Moment sogar ganz recht: Ich will jede einzelne Schraube verstehen, die ich anziehe, bevor ich es auf eigene Faust loslasse.
