---
title: "Weil ich es konnte. Oder wie ich eine Entwicklungsplattform baute, nur um einen Blog zu schreiben"
author: "Augusto Hassel"
date: 2026-12-22
featured: true
image: "/img/blog/porque-podia-cover.jpg"
description: "Über Overengineering, KI-Agenten und die Gefahr, dass das Umsetzen einer Idee billiger wird als das Innehalten, um sie zu hinterfragen."
tags: ["Künstliche Intelligenz", "KI-Agenten", "Dev Containers", "Architektur", "Software-Engineering"]
category: "Künstliche Intelligenz"
lang: "de"
translationKey: "porque-podia"
series: "Ein KI-Toolkit bauen"
seriesOrder: 4
syndicate: false
---

<p align="center" class="my-6">
  <img src="/img/blog/porque-podia-cover.jpg" alt="Architektonische Editorial-Illustration einer kleinen Blogseite links, verbunden mit einer übermäßig komplexen isometrischen Maschine aus gestapelten Containern, Zahnrädern, Schichten und Rohren, die im Bogen über einen einzigen simplen bernsteinfarbenen Stecker zurückführt" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Vor einiger Zeit habe ich einen Artikel mit dem Titel [Denken kann nicht delegiert werden](/de/blog/denken-kann-nicht-delegiert-werden/) geschrieben.

Nun ja. Offenbar hätte ich ihn selbst noch einmal lesen sollen.

Ich wollte einfach einen Artikel für meinen Blog schreiben. Dafür musste ich ein Astro-Projekt starten, und weil ich bei global installierten Abhängigkeiten auf meinem Rechner ziemlich pingelig bin, wollte ich Node nicht direkt unter Windows installieren.

Eins führte zum anderen, und plötzlich recherchierte ich, wie man ein GNOME Keyring über Neustarts einer virtualisierten Linux-Distribution hinweg persistent hält, während ich nebenbei ein Provisionierungssystem für Entwicklungsumgebungen entwarf.

Alles nur, um einen Blog zu schreiben.

Warum?

Weil ich es konnte.

---

### Das ursprüngliche Problem (das eigentlich ziemlich vernünftig war)

Fangen wir beim gesunden Teil an: Die Ausgangslage war überhaupt nicht abgehoben.

Ich wollte an diesem Blog – gebaut mit Astro – mit der **Antigravity IDE** unter Windows arbeiten und dabei ein paar einfache Grundregeln einhalten: kein Node, `npm` oder lose Tools direkt auf dem Host-System installieren, die Abhängigkeiten jedes Projekts sauber trennen, um Versionskonflikte zu vermeiden, Umgebungen problemlos neu aufbauen können, meine KI-Agenten integrieren und jedes Projekt mit einem Klick öffnen, um direkt loszulegen.

Auf gut Deutsch: Ich wollte Node in einem Projekt aktualisieren können, ohne mich zu fragen, welches andere Repository ich damit gerade zerschossen habe.

---

### Der logische erste Versuch, der einfach hängen blieb

Natürlich habe ich, bevor ich irgendetwas Exotisches erfand, erst einmal zur naheliegenden Lösung gegriffen: **Dev Containers**.

Tatsächlich hatte der Blog seit [Issue #2](https://github.com/augustohassel/augustohassel.github.io/commit/6a74dead9f6d9f6d74952d1e3906941b16460163) bereits eine fertige Dev-Containers-Konfiguration. Ordner öffnen, in Antigravity auf *Reopen in Container* klicken und loslegen.

Nur dass es eben nicht losging.

Docker erstellte den Container problemlos, aber der Editor blieb endlos bei *Starting Dev Container...* hängen und verband sich nie.

Erst viel später – nachdem ich schon einen gewaltigen Umweg hinter mir hatte – schaute ich endlich genau nach, was eigentlich kaputt war. Und da kam die erste kalte Dusche: **Die Lösung für mein ursprüngliches Problem stand längst auf GitHub**.

Am 11. November 2025 hatte ein anderer Entwickler genau dasselbe Verhalten im [Dev Containers CLI Issue #1102](https://github.com/devcontainers/cli/issues/1102) gemeldet, begleitet von einem [Ticket bei Docker/Moby (#51524)](https://github.com/moby/moby/issues/51524), das später als Duplikat geschlossen wurde. Docker 29 hatte bestimmte veraltete Felder aus seinen Events entfernt, während ältere Versionen der CLI weiterhin auf genau diese Felder warteten, um den Start des Containers zu erkennen. Meine lokalen Tests reproduzierten in Antigravity exakt denselben Mechanismus: Docker Engine `29.10.1` sendete das Feld `Action`, während die in Antigravity IDE `2.10.0` mitgelieferte CLI `0.72.0` weiterhin auf `status` oder `Status` wartete.

Die Community hatte den Fix bereits am 14. November 2025 in Version `0.80.2` der CLI bestätigt. Der Patch existierte also schon, bevor ich einen Großteil der alternativen Infrastruktur baute, um die es gleich geht.

---

### Wenn eine gute Idee aus dem Ruder läuft

Spulen wir zurück zu dem Moment, als *Reopen in Container* hängen blieb und ich mir die Docker-Events noch nicht angesehen hatte.

Statt unter die Motorhaube dieses konkreten Fehlers zu schauen, tauchte eine technisch reizvolle Alternative auf: **Was wäre, wenn ich WSL nutze und für jedes Projekt eine eigene Linux-Distribution aufsetze?**

Auf dem Papier klang das sauber. Vollständige Linux-Systeme, getrennte Abhängigkeiten, unabhängige Konfigurationen und sogar getrennte IDE-Installationen. Und hier kam die Zutat ins Spiel, die alles veränderte: **Mit KI-Agenten an der Hand wirkte diese gesamte Architektur plötzlich völlig machbar**.

Also legte ich los. Und sobald du den ersten Schritt einer überdimensionierten Architektur löst, schenkt dir jede Lösung ein neues Problem, das – innerhalb des Universums, das du gerade erfunden hast – völlig vernünftig zu lösen scheint:

| Neuer Bedarf | Entwickelte oder untersuchte Lösung |
| :--- | :--- |
| Projekte trennen | Einzelne WSL-Distributionen |
| Wiederholte Setups vermeiden | Wiederverwendbare Basis-Images |
| Grundkonfigurationen teilen | Basis-Images `Dev-Base` und `Antigravity-Base` |
| Umgebungen neu aufbauen | Export- und Import-Workflows für Distributionen |
| Installationen automatisieren | PowerShell- und Bash-Skripte |
| Konfigurationen validieren | Profile und JSON-Schemas |
| Integrität sicherstellen | Manifeste und Hash-Prüfungen |
| Parallele Builds verhindern | Locks und Nebenläufigkeitssteuerung |
| Abgebrochene Setups retten | Sicherung von Teilzuständen |
| KI-Tools aktuell halten | Verteilung und Updates für `AgentToolkit` |
| Authentifizierung erhalten | D-Bus, `libsecret` und GNOME Keyring |
| Agenten-Berechtigungen begrenzen | Isolations-Experimente unter Linux |
| Zugriff vereinfachen | Eigene Launcher unter Windows |

Am Ende hatte ich ein eigenes Infrastruktur-Repository erstellt – mit eigenen Issues, automatisierten Tests, Dokumentation, Experimenten und einer Strategie zur Verwaltung von sieben Projekten. Ich baute und restaurierte Basis-Images, kämpfte mit der Persistenz von Zugangsdaten über Neustarts hinweg und untersuchte, welche effektiven Berechtigungen die Agenten unter Linux tatsächlich hatten.

Ich hatte ein Kompatibilitätsproblem zwischen zwei Tools und entwarf am Ende eine Provisionierungsplattform für Betriebssysteme.

**Jede einzelne Entscheidung ergab für sich genommen Sinn. Das Problem zeigte sich erst, als ich sie alle zusammen betrachtete.**

Im Rückblick liest sich der gesamte Weg fast wie eine Verwechslungskomödie:

```mermaid
flowchart TD
    A["Ich will an meinem Blog schreiben"] --> B["Ich will seine Abhängigkeiten isolieren"]
    B --> C["Dev Containers hängt in Antigravity"]
    C --> D["Eine WSL-Distribution pro Projekt"]
    D --> E["Erstellung von Distributionen automatisieren"]
    E --> F["Wiederverwendbare Basis-Images bauen"]
    F --> G["Installationen validieren und Fehler abfangen"]
    G --> H["Authentifizierung und Sicherheit lösen"]
    H --> I["Mehrere Umgebungen verwalten"]
    I --> J["Anhalten und das Grundproblem prüfen"]
    J --> K["Konkrete Inkompatibilität untersuchen"]
    K --> L["Aktuelle CLI verwenden"]
    L --> M["Antigravity mit dem Container verbinden"]
    M --> N["Zurück zum Blog"]
```

---

### Der Wendepunkt: Architektur mit Anforderung verwechselt

Irgendwann fiel bei mir der Groschen, dass ich viel zu tief im Maschinenraum steckte und dringend auf die Bremse treten musste.

Es gibt einen fast schon komischen Beleg dafür, wo genau die Falle lag – von mir selbst festgehalten im `README` des Infrastruktur-Repositories. Ganz am Anfang lautete das Ziel:

> *„Wir wollen, dass ein Klick auf Start → Antigravity → Blog öffnen den richtigen Klon in Antigravity öffnet. Jedes Projekt bekommt seine eigene Linux-Distribution und seine eigenen Abhängigkeiten.“*

Als ich das mit klarem Kopf noch einmal las und neu formulierte, stand dort:

> *„Antigravity IDE nutzen, wobei die Tools und Abhängigkeiten jedes Projekts innerhalb der eigenen Umgebung installiert sind.“*

Es sieht aus wie ein Unterschied von zwei Zeilen, aber er verändert alles. **Ich hatte eine Architekturentscheidung in eine Anforderung verwandelt.**

Eine eigene Linux-Distribution pro Projekt war nie zwingend nötig gewesen. Zwingend nötig war nur, die Abhängigkeiten sauber zu trennen. In dem Moment, in dem ich diese selbst auferlegte Einschränkung vom Tisch nahm, tauchten plötzlich wieder deutlich einfachere Wege auf.

---

### Der Dreh, den es wirklich gebraucht hat

Mit frischem Blick auf das eigentliche Problem war der Hinweis viel simpler als gedacht: Antigravity hakte beim *Vorbereiten* des Containers mit seiner veralteten CLI, konnte sich aber völlig problemlos mit einem bereits laufenden Container verbinden.

Damit stellte sich eine ganz andere Frage: **Was, wenn es reicht, das Vorbereiten der Umgebung vom Öffnen des Editors zu trennen?**

Die Lösung bestand darin, eine aktuelle Version der offiziellen Dev Containers CLI (`0.92.0`) zu verwenden und sie direkt über die mit Antigravity gelieferte *Runtime* auszuführen. Mit diesem Kniff musste unter Windows weder Node noch `npm` noch VS Code installiert werden.

Ich schrieb einen [PowerShell-Launcher](https://github.com/augustohassel/augustohassel.github.io/blob/72814c78272482ccd018fc15070a671e186c957e/scripts/windows/Open-DevContainer.ps1), der über diese aktuelle CLI den Projekt-Container erstellt, startet oder wiederverwendet, seine Container-ID ausliest, Antigravity direkt daran ankoppelt, die benötigten Extensions installiert und die Editor-Einstellungen anwendet. Sogar mein ursprünglicher Wunsch, den Blog mit einem Klick zu öffnen, blieb erhalten.

Das Ganze landete über [Issue #43](https://github.com/augustohassel/augustohassel.github.io/issues/43) und [PR #46](https://github.com/augustohassel/augustohassel.github.io/pull/46) direkt im [Blog-Repository](https://github.com/augustohassel/augustohassel.github.io): eine [Dev-Containers-Konfiguration](https://github.com/augustohassel/augustohassel.github.io/tree/72814c78272482ccd018fc15070a671e186c957e/.devcontainer) mit `Dockerfile` auf Basis von Node 22 und Debian Bookworm, `devcontainer.json`, `setup.sh`, Extensions für Astro, Tailwind CSS und Prettier, einem Docker-Volume für `AgentToolkit`, GitHub CLI mit optionalen Zugangsdaten, lokaler Vorschau auf Port `4321` sowie Rebuild-Optionen mit und ohne Cache.

Das komplette Rezept für die Umgebung liegt jetzt versioniert neben dem Code. Und es hat eine zusätzliche Eigenschaft, die ich heute viel höher schätze als noch vor einem Monat: **Wenn Antigravity seine integrierte CLI irgendwann aktualisiert und das Problem nativ löst, kann ein Großteil dieses Launchers einfach wieder gelöscht werden**. Auch das muss man lernen: Lösungen zu bauen, die wir irgendwann nicht mehr brauchen.

---

### Was aus dem Umweg trotzdem hängen geblieben ist

Es wäre unfair – und auch nicht ganz ehrlich –, den gesamten Umweg einfach als verlorene Zeit abzutun. Ein paar Erkenntnisse aus diesen Experimenten waren wirklich wertvoll:

- **Abhängigkeitsisolation ist keine Sicherheitsisolation:** In meinen WSL-Tests konnte ein Antigravity-Agent im Automatikmodus außerhalb des Projektverzeichnisses lesen und schreiben. Node-Pakete voneinander zu trennen ist ein Problem; zu begrenzen, was ein Agent anfassen darf, ist ein anderes – und verlangt eigene Prüfungen.
- **Zugangsdaten unter Linux haben ihre eigene Physik:** Authentifizierungen in virtualisierten Linux-Umgebungen über Neustarts hinweg persistent zu halten, bringt echte Komplexität mit sich, die man besser nicht unterschätzt.
- **Ein minimales Versionsdetail kann eine ganze Integration sprengen:** Zwischen `Action` und `status` lagen Wochen voller Umwege.
- **Ein versioniertes Rezept zahlt sich schnell aus:** Mit laufendem Dev Container bauten die lokalen Prüfungen alle **27 Seiten** des Blogs, validierten **1.058 Links und Ressourcen**, machten den Dev-Server unter Windows erreichbar, installierten die Remote-Extensions und sorgten dafür, dass Antigravity Astro-Dateien sauber erkannte.

Technisch habe ich dabei viel mitgenommen. Ich hätte dafür nur keine ganze Plattform bauen müssen.

---

### Wenn Umsetzen billiger wird als Anhalten

An diesem Punkt hört die Geschichte auf, eine Anekdote über Docker und WSL zu sein, und trifft den eigentlichen Kern.

Früher wirkte der Aufwand einer Umsetzung wie eine eingebaute Handbremse. Wenn eine Idee eine ganze Woche Programmieren, Recherche, Skripte, Dokumentation und Tests bedeutete, zwang dich allein diese Reibung dazu, kurz anzuhalten und zu fragen: *Brauche ich das alles wirklich?*

KI-Agenten haben diese Reibung fast auf null gedrückt.

Heute kannst du einen Agenten bitten, eine Alternative zu recherchieren, eine Architektur zu entwerfen, PowerShell- und Bash-Skripte zu schreiben, JSON-Schemas zu definieren, Tests zu ergänzen, Entscheidungen zu dokumentieren und jeden Bug unterwegs wegzuräumen. **Jeder Schritt ist technisch begründet. Jedes Issue bringt eine konkrete Verbesserung. Jeder Test läuft grün durch.** Und trotzdem kann das gesamte Projekt mit voller Geschwindigkeit in eine unnötig komplexe Richtung unterwegs sein.

> **KI erlaubt es uns auch, deutlich schneller falsch zu liegen.** Nur weil etwas technisch spannend – oder lächerlich einfach umzusetzen – ist, heißt das noch lange nicht, dass es nötig ist.

Wenn die reine Umsetzung nicht mehr der Engpass ist, wird das Urteilsvermögen darüber, *was* überhaupt umgesetzt werden soll, umso wertvoller. Code zu erzeugen mag bald fast nichts mehr kosten, aber ihn zu pflegen, in sechs Monaten noch zu verstehen, zu aktualisieren und für seine Folgen geradezustehen, kostet genauso viel wie immer.

Wenn ich auf die bisherigen Artikel dieser Serie zurückblicke, trifft mich die Ironie mit voller Wucht:

- In [Denken kann nicht delegiert werden](/de/blog/denken-kann-nicht-delegiert-werden/) schrieb ich, dass die intellektuelle Verantwortung beim Menschen bleibt.
- In [Niemand zahlt 20 Dollar für die KI, die er nutzt](/de/blog/niemand-zahlt-20-dollar-fuer-die-ki/) ging es um die echten Kosten automatisierter Wissensarbeit – und ich erwähnte sogar am Rande die Versuchung, Dinge überzubauen, nur weil es plötzlich so schnell geht.
- In [Dem kleinen Monster Leben einhauchen](/de/blog/dem-kleinen-monster-leben-einhauchen/) zeigte ich, wie wir Agenten gebaut haben, die immer eigenständiger arbeiten.

Ich hatte Werkzeuge gebaut, um mechanische Arbeit zu automatisieren und den Kopf für größere Fragen frei zu bekommen. Und genau diese Ausführungsgeschwindigkeit hat dafür gesorgt, dass ich mich so tief in eine alternative Architektur eingraben konnte, bevor ich sie überhaupt noch einmal hinterfragte.

**Das kleine Monster hat funktioniert. Derjenige, der hätte bremsen müssen, war ich.**

Wie oft verwechseln wir das Lösen von Problemen damit, unserem eigentlichen Ziel näherzukommen?

---

Vielleicht ist eine der wichtigsten Fähigkeiten, die wir als Software-Engineers in dieser neuen Phase entwickeln müssen, einen Agenten zu unterbrechen, der gerade technisch hervorragende Arbeit leistet.

Vor allem dann, wenn er genau das tut, worum wir ihn gebeten haben.

Denn es bleibt unsere Verantwortung, uns zu fragen, ob es überhaupt sinnvoll war, ihn darum zu bitten.

Wie auch immer.

Jetzt, wo meine Entwicklungsumgebung für den Blog endlich läuft, kann ich den Artikel schreiben, den ich eigentlich schreiben wollte.

Auch wenn ich zuerst diesen hier geschrieben habe.
