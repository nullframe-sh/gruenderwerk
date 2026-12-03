# Umsetzungsplan zum Game-Design- und UX-Review

Stand: 3. Dezember 2026, Branch `indie-tycoon-overhaul`, Basis Commit `1a6f775`.
Grundlage: [2026-12-03-game-design-ux-review.md](2026-12-03-game-design-ux-review.md).

## Was die Vorab-Analyse zusätzlich gezeigt hat

Bevor ich die Reihenfolge festgelegt habe, habe ich die Geldflüsse im Code nachverfolgt. Drei Befunde ändern die Planung:

1. **Die Simulation misst nicht den Monatsablauf des Browsers.** `tools/balance-sim.mjs` ruft nur `advanceMonth` auf. Die App ruft danach `processEngagementAfterMonth` auf, das zehn weitere Systeme durchläuft (Perks, Masterplan, Drama, Branchenbetrieb und andere). Im Testlauf mit dem Indie-Gaming-Studio kamen so in 24 Monaten rund 38.000 € zusätzlich in die Kasse, in einzelnen Monaten über 17.000 €. Die Balancing-Zahlen im Review zeigen also eine strengere Welt als die, die Spielende erleben.
2. **Fünf Belohnungssysteme zahlen für dieselben Ziele.** Kapitel, Meilensteine, Marktrennen, Monatsziele und Wünsche zahlen je eigene Geldprämien, oft für dasselbe Ereignis (zum Beispiel die erste Einstellung: Meilenstein 2.500 €, Kapitel 5.500 €). Zusammen mit dem „Zinsrabatt“, der auch ohne Kredit monatlich Geld auszahlt, überdecken sie die Kern-Schleife. Das ist der Kern von G4 und gehört zum Balancing, nicht nur zur Oberfläche.
3. **Die Netto-Lücke hat eine eindeutige Ursache.** Ab Monat 13 ist das Privatkonto leer. `advanceMonth` füllt es dann still aus der Firmenkasse auf (rund 1.300 € im Monat), ohne dass diese Zahlung in einer Anzeige auftaucht. Dazu kommen kleinere Posten (Nora-Steuer-Autopilot, Gilden-Bonus), die ebenfalls an der Prognose vorbeilaufen, und die Buchung mit dem Kundenstand nach dem Monatswechsel statt mit dem angezeigten.

## Gewählte Punkte und Reihenfolge

| Schritt | Punkt | Was konkret | Warum an dieser Stelle |
| :--- | :--- | :--- | :--- |
| 1 | **B6** | Alle Zufallsaufrufe der Spiel-Logik über `nextRandom(state)`. Test: gleicher Seed ergibt denselben Verlauf. | Ohne reproduzierbare Läufe lässt sich keine Balancing-Änderung prüfen. |
| 2 | **Neu: gemeinsamer Monatsablauf** | Eine Funktion `endMonth()` für App und Simulation (`advanceMonth`, Nebensysteme, Bericht). Die Simulation löst Weggabelungen und Ereignisse mit einer festen Wahl auf, statt sie zu verwerfen. | Befund 1: Sonst messen wir am Spiel vorbei. |
| 3 | **B2** | Prognose und Buchung aus derselben Rechnung: Privatentnahme, Nora-Autopilot, Gilde und wiederkehrende Posten der Nebensysteme gehören in die Monatsprognose. Gebucht wird mit dem Stand, der beim Klick auf „Monat beenden“ angezeigt war. Einmalige Posten (Prämien, Ereignisse) werden einzeln ausgewiesen. Einheitliches Geldformat in HUD und Hauptbuch. | Grundlage für jedes weitere Balancing und für den Monatsbericht. |
| 4 | **B10** (vorgezogen) | Start-Gehalt für die Gründerin oder den Gründer, Reichweite des Privatkontos sichtbar, Warnung bei unter 3 Monaten, spürbare Folge (Zufriedenheit sinkt), wenn die Firma das Privatkonto auffüllen muss. | Befund 3: Das leere Privatkonto ist die Ursache der Netto-Lücke. Ein Gehalt macht außerdem „Nichts tun“ teuer (Ziel aus Abschnitt 6). |
| 5 | **B3** | Betreuungskapazität begrenzt das Kundenwachstum, die erste Einstellung bringt sofort einen Aktionspunkt, günstige Werkstudierende als Einstieg, Gehälter nach Branchenpreis, Firmenwert nach echtem Wachstum statt nach Größe. | Kern von S1. Ziele aus Abschnitt 6 hängen daran. |
| 6 | **B4** | Automatisierungs-Sprint nur einmal in 12 Monaten, Preis steigt mit jeder Nutzung. | Klein, gehört zum Balancing der Aktionspunkte. |
| 7 | **B5** (Kern) | Kapitel als einziges Zielsystem mit Geldprämie: Ziele relativ zum Stand beim Freischalten, Rivalen-Duell und Gilde raus aus der Hauptgeschichte (dafür eigenes Büro und Gemeinwohl), doppelte Geldprämien bei Meilensteinen, Rennen und Monatszielen entfallen. | Befund 2: Die Prämien verzerren das Balancing, deshalb vor dem Feintuning. |
| 8 | **B13** | Phasenwechsel an echten Schwellen (Team und Kunden), nicht mehr nach Monat 1. | Hängt an B3 und B5. |
| 9 | **B1** | Monatsbericht als Dialog nach jedem Monatswechsel: Kasse vorher und nachher, laufender Betrieb, Sonderposten einzeln, Kunden (neu, abgewandert), Engpass, die drei größten Treiber, eine Empfehlung. Ersetzt die Toast-Kette. | Baut auf der einen Zahlenquelle aus Schritt 3 auf. |
| 10 | **B8** | Ergebnis einer Raum-Aktion erscheint im Raum, kein blockierender Dialog mehr. | Klein, gleiche Daten wie bisher. |
| 11 | **B9** | Hauptbuch zeigt 4 Kennzahlen, der Rest liegt unter „Mehr“. | Ziel „höchstens 5 Kennzahlen“ aus Abschnitt 6. |
| 12 | **B14** | Standardziel statt Sandbox, Startzusammenfassung in Klartext, Noras Hinweis nur in Monat 1. | Klein. |
| 13 | **B7** | Start mit 4 Räumen (Produkt, Marketing, Team, Kasse). Weitere Räume öffnen sich mit Kapiteln. Gesperrte Räume bleiben als „noch leer“ im Gebäude sichtbar, damit das Gebäude mitwächst. | Braucht die neuen Kapitel aus Schritt 7. |
| 14 | **B15** | HUD für schmale Bildschirme: Bereiche als untere Leiste, oben Kasse, Monats-Plus, „Monat beenden“ und Menü. | Sichtbarer Fehler bei 390 px. |
| 15 | **B17** | README: Spielen im Browser zuerst, Branchenzahl korrigieren. | Klein. |

Jeder Schritt wird einzeln geprüft (Tests, Simulation, bei Oberfläche im Browser in beiden Themes bei 1366, 1280 und 390 px) und einzeln committet.

## Zurückgestellt

| Punkt | Grund |
| :--- | :--- |
| **B11** Mittleres Spiel | Aufwand L. Sinnvoll erst, wenn die frühe Kern-Schleife mit den neuen Zahlen trägt. Die neuen Kapitel 5 bis 8 (Büro, Team, Gemeinwohl, Polster) geben dem mittleren Spiel bis dahin eine Richtung. |
| **B12** Gemeinwohl als Entscheidung | Nur teilweise: Ein Kapitel macht den Gemeinwohl-Faktor zum Ziel. Echte Zielkonflikte in Weggabelungen und Ereignissen brauchen neue Inhalte und Texte; das ist ein eigener Arbeitsschritt. |
| **B16** Anti-Slop fertigstellen | Aufwand L (über 600 Inline-Styles in `app.js`). Ich baue nur die Dialoge und Räume um, die ich ohnehin anfasse (Monatsbericht, Aktionsergebnis, Team-Raum, Kapitelkarte), und dokumentiere die Restzählung. Das Ziel „Anti-Slop-Zählung bei 0“ wird in dieser Runde deshalb nicht erreicht. |
| **B5** Rest | Meilensteine und Monatsziele werden nicht vollständig in die Kapitelkarte integriert. Sie zahlen nur kein Geld mehr und treten in der Einsteiger-Ansicht hinter das Kapitel zurück. |

## Abweichungen von der Review-Reihenfolge

- **B10 vor B3:** Das leere Privatkonto erzeugt die Netto-Lücke (B2) und hält „Nichts tun“ künstlich am Leben. Ohne B10 lässt sich weder B2 noch das Ziel „Untätigkeit kostet“ erreichen.
- **B5 vor B1:** Die Doppelprämien verzerren jede Balancing-Messung. Sie müssen weg, bevor B3 feinjustiert wird. Der Monatsbericht kommt danach, damit er die endgültigen Posten zeigt.
- **Neuer Schritt 2:** Der gemeinsame Monatsablauf steht nicht im Review, ist aber Voraussetzung dafür, dass die Zielwerte aus Abschnitt 6 im Browser gelten und nicht nur in der Simulation.
- **`masterplan.js` (3 `Math.random`):** Diese Aufrufe erzeugen Sitzungs-Token und Beitrittscodes für Mehrspieler und Koop, keinen Spielzufall. Über den Seed würden alle Mitglieder einer Gruppen-Challenge (gleicher Seed) identische Codes bekommen. Sie bleiben deshalb unverändert. Dasselbe gilt für die optischen Zufallswerte in `app.js` (Konfetti, schwebende Zahlen) und den Vorschlag für einen Gruppencode.

## Messung

- `node tools/balance-sim.mjs <ideaId> <Monate> <Seed>` vor und nach jedem Balancing-Schritt, für `gaming-studio`, `ki-suite` (Software) und `immo-bestand` (Immobilien).
- Neue Engine-Tests für die Ziele aus Abschnitt 6 des Reviews.
- Die Ausgangswerte vor jeder Änderung stehen in `umsetzung-ergebnis.md`.
