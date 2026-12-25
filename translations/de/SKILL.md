---
name: usability-audit
description: Prüft eine bestehende Website darauf, ob sich Besucher ohne Nachdenken zurechtfinden. Menschzentriert, vom Besucher und seinem Anliegen über den ersten Klick bis zu belegten Befunden. Fester Kern sind die sieben Interaktionsprinzipien aus ISO 9241-110, dazu je nach Seite ein Aufsatz für Formulare und Programme, für Zahlen und Übersichten oder für Shops. Verwenden bei UX-Audit, heuristischer Evaluierung, Usability-Inspektion, "findet man sich zurecht", "warum meldet sich niemand" oder einem Menü, das niemand versteht. Ersetzt keinen Test mit echten Nutzern.
license: MIT
---

# Usability-Audit: Findet man sich zurecht?

Eine Inspektion ist eine Begutachtung durch Fachleute, kein Test mit Nutzern. Sie findet mögliche Probleme. Ob echte Menschen daran scheitern, zeigt erst ein Usability-Test. Schreib das in jeden Bericht.

Der häufigste Fehler dabei: Man prüft, ob das Vorhandene funktioniert, und übersieht, was Besucher suchen und nicht finden. Deshalb kommen erst Mensch und Aufgabe, dann die Seite.

## Regeln
- Jeder Befund braucht einen Beleg, den andere nachsehen können: Seite und Bildschirm, Beschriftung im Wortlaut oder Messwert.
- Nichts verändern, nichts abschicken, keine echten Daten eingeben.
- Was du nicht gesehen hast, ist „offen“, nicht „gut“.
- Nichts über Nutzer erfinden. Annahmen heißen Annahmen.
- Geschmack ist kein Befund. Sag, bei welcher Aufgabe es wen bremst.

## 1. Nutzungskontext: Wer kommt, womit, in welcher Lage?
Zwei bis drei Besuchergruppen in je einem Satz: wer, auf welchem Gerät, in welcher Situation, mit welchem Vorwissen. Beispiel: „Hausbesitzerin, abends am Handy, Wasserfleck an der Decke, kennt den Betrieb nicht.“ Quellen sind Angaben des Betriebs, Suchbegriffe und Besucherzahlen. Fehlen sie, triff Annahmen und kennzeichne sie.

## 2. Anliegen: Was wollen sie erledigen?
Die drei bis fünf häufigsten Aufgaben, als Aufgabe des Besuchers und nicht als Funktion der Website. „Herausfinden, ob die auch kleine Aufträge machen“, nicht „Leistungsseite ansehen“. **Kontakt aufnehmen gehört immer dazu**, oft auch Preis, Öffnungszeiten, Anfahrt und die Frage, wer dahintersteckt.

## 3. Erster Klick: Steht das gesuchte Wort da?
Lies nur die Beschriftungen in Menü und Fuß, ohne den Rest der Seite. Für jede Aufgabe:
1. Welches Wort würde diese Person suchen?
2. Steht genau dieses Wort da?
3. Wo würde sie zuerst tippen, und führt das zum Ziel?

Ein Knopf mit anderem Namen ersetzt das gesuchte Wort nicht. „Entwurf anfragen“ hilft niemandem, der „Kontakt“ sucht und nur eine Frage hat. Prüf auch Adressen, die Leute eintippen, etwa `/kontakt`.

Geh danach jede Aufgabe bis zum Ende durch, am Handy und am Computer. Jede Stelle, an der du raten musst, ist ein Befund.

## 4. Durchgang: Kern und Aufsatz
Lies [references/prinzipien.md](references/prinzipien.md) und beurteile **immer alle sieben** Prinzipien: gut, teilweise, fehlt oder offen, je mit Beleg.

Nimm dann den Aufsatz dazu, der zur Seite passt:

| Auf der Seite | Aufsatz |
|---|---|
| Buchung, längeres Formular, Kundenkonto, Programm | [references/aufsatz-formular.md](references/aufsatz-formular.md) |
| Übersicht, Bericht, Vergleich, Rechner | [references/aufsatz-zahlen.md](references/aufsatz-zahlen.md) |
| Warenkorb und Kasse | [references/aufsatz-shop.md](references/aufsatz-shop.md) |

Höchstens zwei, und nur für die Seiten, die es betrifft. Eine Firmenwebsite mit kurzem Kontaktformular braucht keinen. Nenn im Bericht, welchen du genommen hast und warum. Aus den Aufsätzen entstehen Befunde, keine zweite Liste mit Noten. Trifft eine Frage dasselbe wie ein Prinzip, zählt es einmal.

## 5. Befunde
Jeder Befund nennt:
- **Ort**: Seite, Bildschirm, Element
- **Beobachtung**: was da ist oder fehlt, in einem Satz
- **Folge**: welche Aufgabe wen bremst
- **Beleg**: gesehen oder gemessen
- **Ursache**, wenn erkennbar: warum die Person hier stockt, etwa ein fehlendes Wort oder eine fehlende Rückmeldung. „Falsch bedient“ ist nie die Ursache. Haben mehrere Befunde dieselbe, fass sie zusammen
- **Vorschlag**: die kleinste Änderung, die die Ursache behebt, und woran man merkt, dass es geholfen hat. Bei Beschriftungen die genauen Wörter. Es ist ein Vorschlag, nicht getestet
- **Prinzip**: Nummer, dazu der Aufsatz, falls er den Befund geliefert hat
- **Schwere**, geschätzt: 1 kosmetisch, 2 klein, 3 groß, 4 verhindert die Aufgabe

Derselbe Fehler auf allen Seiten ist ein Befund, nicht zehn. Nenn auch, was gut funktioniert, damit es beim Umbau nicht verloren geht. Und nenn, was auffällt, aber so bleiben kann, mit Grund.

## Bericht
Nimm den Aufbau aus [references/berichtsvorlage.md](references/berichtsvorlage.md): Fazit und Tabellen zuerst, Einzelheiten darunter. Ist ein anderes Format verlangt, gilt das, der Inhalt bleibt.

1. Annahmen zu Besuchern und Anliegen
2. Ergebnis je Anliegen: geschafft, mit Raten, nicht geschafft
3. Befunde nach Schwere
4. Die sieben Prinzipien mit Stand, dazu der gewählte Aufsatz
5. Was gut ist
6. Was offen blieb und nur ein Test mit echten Nutzern klären kann

Was zuerst dran ist, entscheidet, wer Betrieb und Ziele kennt.

## Quellen
Eigene Zusammenfassung und eigene Prüffragen auf Grundlage von:
- UXQB e.V., CPUX-F Curriculum, Version 4.01 DE, 9. Januar 2023, www.uxqb.org
- ISO 9241-110 (Interaktionsprinzipien) und ISO 9241-210 (Menschzentrierte Gestaltung)
- Ben Shneiderman, The Eight Golden Rules of Interface Design
- Jill Gerhardt-Powals, Cognitive engineering principles for enhancing human-computer performance, 1996
- Jakob Nielsen, 10 Usability Heuristics for User Interface Design, www.nngroup.com, nur als Querverweis

Kein Angebot der genannten Organisationen und Personen und nicht von ihnen geprüft.
