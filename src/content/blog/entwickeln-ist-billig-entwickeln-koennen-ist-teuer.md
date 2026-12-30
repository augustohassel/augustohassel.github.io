---
title: "Entwickeln ist billig geworden; entwickeln können ist teuer"
author: "Augusto Hassel"
date: 2026-12-30
featured: true
image: "/img/blog/desarrollar-es-barato-cover.jpg"
description: "Jahresrückblick auf den KI-Sprung: individuelles Tempo vs. Engpass im Team, die Falle des schnellen Nutzens, versteckte Sicherheitskosten und warum wir noch nicht bei dem Toolkit sind, das technisches Urteilsvermögen ersetzt."
tags: ["Künstliche Intelligenz", "Software-Engineering", "Sicherheit", "Architektur", "Engineering-Kultur"]
category: "Künstliche Intelligenz"
lang: "de"
translationKey: "desarrollar-es-barato-saber-desarrollar-es-caro"
series: "Ein KI-Toolkit bauen"
seriesOrder: 5
syndicate: false
---

<p align="center" class="my-6">
  <img src="/img/blog/desarrollar-es-barato-cover.jpg" alt="Isometrische architektonische Editorial-Illustration eines bernsteinfarben leuchtenden Würfels auf einer geteilten Plattform: links gebrochene Pfeiler, lose Kabel und ein offenes Tor; rechts verstärkte Fachwerkträger, geordnete Leitungen und ein mit Vorhängeschloss gesichertes Tor" class="rounded-2xl shadow-lg max-w-full h-auto border border-md-outline-variant/30" />
</p>

Ich habe ziemlich lange gezögert, ob ich diesen Artikel überhaupt schreiben oder ihn einfach in meinen Notizen lassen soll. Die früheren Beiträge dieser Serie hatten einen klareren technischen Anker: Architektur, Kosten, *Evals*, Container. Was ich heute auf den Boden holen will, ist anders. Es entsteht weniger aus Gewissheit als aus einem Unbehagen, das mich zum Jahresende begleitet.

Schaut man zurück, war 2026 verrückt. Anfang des Jahres waren wir nicht einmal ansatzweise an dem Punkt, an dem wir heute beim Einsatz von KI zum Programmieren und Arbeiten stehen.

Als ich vor einigen Monaten anfing, mein kleines *Frankenstein-Monster* parallel zusammenzubauen – ein Toolkit für den Arbeitsalltag und mein [persönliches AgentToolkit](https://github.com/augustohassel/AgentToolkit) für eigene Projekte –, war das Ziel recht klar: Arbeitsabläufe und Denkstrukturen zu überdenken, um Softwareentwicklung einfacher zu machen. Unterwegs bin ich ganz ungeplant auf deutlich unbequemere Fragen darüber gestoßen, wohin sich unsere Branche bewegt.

---

### Was den Einzelnen beschleunigt, bremst oft das Team

Es gibt eine Asymmetrie, die ich schon in [Niemand zahlt 20 Dollar für die KI, die er nutzt](/de/blog/niemand-zahlt-20-dollar-fuer-die-ki/) angesprochen habe und die mit jedem Monat offensichtlicher wird: **Auf individueller Ebene vervielfacht KI die Entwicklungsleistung enorm; im Team geht diese Rechnung längst nicht so schnell auf**.

Natürlich produziert jeder Einzelne deutlich mehr. Doch dieses reine Tempo verschiebt den Engpass meistens nur einen Schritt weiter und erzeugt einen gewaltigen Stau bei den *Pull Requests*. Wenn tausend Zeilen Code in wenigen Minuten entstehen, liegt das Limit nicht mehr beim Schreiben – sondern bei denen, die verstehen, prüfen, integrieren und verantworten müssen, was ins Repository wandert.

Genau in dieser Lücke – zwischen der Geschwindigkeit, mit der wir produzieren, und der Fähigkeit, das Ergebnis wirklich zu erfassen und abzusichern – tauchen die ersten Risse auf.

---

### „KI verstärkt Intelligenz und kaschiert Dummheit“

Ein Satz geht mir schon seit einer Weile nicht aus dem Kopf. Er ist hart, das weiß ich, und man spricht ihn nicht leichtfertig aus, ohne überheblich zu klingen – aber er beschreibt die aktuelle Lage ziemlich treffend:

> **KI verstärkt Intelligenz und kaschiert Dummheit.**

Bevor sich jemand angegriffen fühlt, lohnt sich eine Klarstellung: Es geht dabei nicht um kluge gegen dumme Menschen, sondern um **Urteilsvermögen gegen Tempo ohne Fundament**. Und in dieser zweiten Kategorie landen wir alle irgendwann.

In meinem [vorherigen Artikel](/de/blog/weil-ich-es-konnte/) habe ich offen erzählt, wie ich selbst am Ende eine komplette Plattform für virtualisierte Entwicklungsumgebungen entworfen habe, nur um einen Blogpost zu schreiben. Jeder einzelne Schritt war technisch sauber, jedes Skript bestand seine Prüfungen, und die KI zog mühelos mit. Der Fehler lag nicht in der Syntax, sondern im Urteilsvermögen. Das Werkzeug ließ einen unnötigen Umweg wie seriöses Engineering aussehen.

Wenn du Urteilsvermögen mitbringst, wirkt KI wie ein Multiplikator: Sie nimmt Reibung weg, lässt dich Hypothesen an einem Nachmittag testen und gibt dir Luft, eine Ebene höher zu denken. Fehlt dieses Urteilsvermögen – oder hörst du auf, kurz innezuhalten und es einzusetzen –, warnt dich die KI nicht: **Sie liefert dir etwas Ordentliches, Überzeugendes und Funktionierendes, das die Leere darunter sauber verdeckt**.

---

### Die Falle des sofortigen Nutzens

Man sieht es inzwischen überall – es ist längst im Meme-Alltag angekommen –, wie Menschen ohne technischen Hintergrund oder mit sehr wenig Erfahrung plötzlich mithilfe von KI technische Probleme lösen.

Und hier lohnt sich Ehrlichkeit ohne Fassade, sonst hinkt die gesamte Betrachtung: **Für diejenigen von uns, die aus dem klassischen Software-Engineering kommen, kann dieses Phänomen ziemlich überwältigend wirken**.

Es passiert überall in der Branche. Es gibt interne Anfragen, Automatisierungen oder kleinere Tools, die technische Teams mangels Zeit oder Ressourcen nicht priorisieren können. Plötzlich setzt sich jemand mit einer KI hin, baut in ein paar Stunden eine Lösung und übergibt sie an die Anwender. **Für die Person, die es nutzt, funktioniert es – Punkt.**

Vor diesem sofortigen Nutzen aufzustehen und zu sagen *„Moment, das hat keine Tests, folgt keinen Best Practices und niemand hat geprüft, wie die Daten gespeichert werden“*, verpufft meistens wirkungslos. Es klingt nach Bürokratie, nach Widerstand gegen Veränderung oder nach Besitzstandswahrung.

Das eigentliche Problem ist nicht, wer den Code geschrieben hat oder ob das Tool heute hilft. Das Problem ist die **fehlende Dimensionierung**: der Glaube, Softwareentwicklung sei in dem Moment erledigt, in dem der Button tut, was man bestellt hat.

```mermaid
flowchart TD
    P["Konkreter Geschäftsbedarf"] --> G["Schnelle Generierung mit KI"]
    G --> D1["Tag 1 – Was alle sehen"]

    subgraph Visible ["Sofortiger Nutzen"]
        D1 --> U["Funktioniert und löst das Problem heute"]
    end

    U -.-> D2["Ab Tag 2 – Was nicht mitgedacht wird"]

    subgraph Invisible ["Die wahren Kosten laufender Software"]
        D2 --> M["Alten Code und Abhängigkeiten pflegen"]
        D2 --> T["Änderungen testen, ohne Bestehendes zu brechen"]
        D2 --> PL["Weiterentwicklung planen und steuern"]
        D2 --> S["Zugriffe, Secrets und Sicherheit kontrollieren"]
        D2 --> R["Reagieren, wenn es in Produktion knallt"]
    end
```

Entwickeln bestand nie nur darin, Neues zu erschaffen. Es bedeutet, **Altes zu warten**, vorauszuplanen, was passiert, wenn sich eine Geschäftsregel ändert, Integrationen zu managen, zu testen, dass ein Fix nicht die andere Ecke des Systems zerschießt, und sechs Monate später geradezustehen, wenn niemand mehr weiß, wie die im Eiltempo gebaute Version überhaupt funktioniert.

Wenn das Erstellen fast nichts mehr kostet, die Wartung aber genauso teuer bleibt – oder sogar teurer wird, weil niemand den generierten Code wirklich gelesen hat –, kann der schnelle Nutzen von Tag 1 am Ende extrem kostspielig werden.

---

### Wenn das Unsichtbare in Produktion die Rechnung schickt

Diese fehlende Dimensionierung hat noch eine schärfere Kehrseite: **KI hat nicht nur das Bauen ohne Sicherheitsnetz billiger gemacht, sondern auch das Angreifen**.

Man muss dafür gar nicht abstrakt spekulieren. Ein Blick auf das, was 2026 hinterlassen hat – bis in die Nachrichten der letzten Wochen hinein –, reicht völlig:

- **Code, der „lief“, aber die Tür offen ließ:** Anfang des Jahres wurde **Moltbook** – ein soziales Netzwerk für KI-Agenten, komplett per *Vibe Coding* gebaut – zum Lehrbuchbeispiel. Forscher von [Wiz](https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) fanden die Supabase-Produktionsdatenbank völlig ungeschützt im Netz: Der öffentliche Schlüssel steckte im Client-Code, ohne aktivierte *Row-Level-Security*-Regeln. Rund 1,5 Millionen API-Tokens, E-Mail-Adressen und private Nachrichten lagen offen. Die App erfüllte ihren Zweck; gefehlt hat alles, was der Nutzer nicht sieht.
- **Der Entwicklungs-Workflow als Angriffsvektor:** Im Dezember dokumentierte [AIR Security](https://www.air.security/blog-posts/ai-hulud) die Kampagne **AI-Hulud**, die gestohlene GitHub-Tokens nutzte, um bösartige Konfigurationsdateien und *Hooks* für Claude Code, Cursor, Gemini CLI und VS Code in fast 400 Repositories einzuschleusen. Es reichte, ein infiziertes Projekt zu öffnen, um den Diebstahl von Zugangsdaten auszulösen. Blindes Vertrauen in agentische Werkzeuge ist längst eine eigene Angriffsfläche.
- **Sicherheit ist selbst in der obersten Liga schwer:** In genau dieser letzten Woche des Jahres bestätigte [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) einen Vorfall über Weihnachten, bei dem über kompromittierte Zugangsdaten in eine isolierte Cloud-Testumgebung eingedrungen und Code aus Versionen von Gemini 4 Hydrogen und Carbon abgezogen wurde. Natürlich hat das nichts mit *Vibe Coding* zu tun – das war ein gezielter Angriff auf ein Unternehmen mit erstklassigen Sicherheitsteams. Und genau darin liegt der Punkt: **Wenn selbst die Großen um jede Grenze bei Zugangsdaten und isolierten Umgebungen kämpfen müssen, ist es keine Agilität, blind generierten Code ohne Grundschutz in Produktion zu schieben – es ist einfach Warten, bis man selbst an der Reihe ist**.

---

### Das Toolkit, das es noch nicht gibt (aber wohl kommen wird)

Bei all dem glaube ich trotzdem nicht, dass die Antwort darin liegt, sich einzugraben und zu behaupten, Nicht-Techniker würden niemals ernsthafte Software bauen können.

Im Gegenteil: Mein Gefühl sagt mir, dass wir **irgendwann an einen Punkt kommen, an dem jedes Unternehmen sein eigenes Toolkit hat** – eine interne Plattform mit eingebauten Regeln, Validierungen, Sandboxes und automatisierten Kontrollen –, die auch eine nicht-technische Person an die Hand nimmt, sodass das Ergebnis per Design alle Vorgaben zu Sicherheit, Compliance und guten Praktiken erfüllt. Im Kern zielt das, womit ich in [Dem kleinen Monster Leben einhauchen](/de/blog/dem-kleinen-monster-leben-einhauchen/) experimentiere, genau in diese Richtung – wenn auch noch in deutlich kleinerem Maßstab.

Was mir die echte Praxis im Alltag allerdings zeigt, ist genauso klar: **Heute sind wir noch nicht da**.

Bis dieses Fundament wirklich steht – und vermutlich auch danach noch –, bleiben technische Profile, in Anführungszeichen, notwendig. Ich setze das bewusst in Anführungszeichen: nicht, weil irgendjemand beim Tippen von Syntax unersetzbar wäre, sondern weil **immer jemand das abstrakte Denken über dem System tragen muss**, Grenzen zieht, diese Sicherheitsnetze entwirft und Verantwortung übernimmt, wenn die Teile aneinandergeraten.

---

Irgendwann sagte mir einmal jemand einen Satz, der heute viel stärker nachhallt als damals: **Entwickeln werde sehr billig werden – aber entwickeln zu können werde sehr teuer**.

Die Person hatte recht.

Heute ist es spottbillig, etwas Einfaches zu bauen, und fast jeder kann es. Entwickeln zu können – all das mitzudenken, damit etwas überlebt, skaliert und dir nicht um die Ohren fliegt – bleibt teuer.

Die Frage, mit der ich dieses Jahr abschließe, ist keine technische. Sie lautet, ob Unternehmen bereit sind, für dieses Urteilsvermögen zu bezahlen, bevor die Dinge passieren, die eben passieren.
