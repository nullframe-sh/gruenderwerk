# GründerWerk: Game-Design- und UX-Review

Stand: Commit `0a10b91` auf `indie-tycoon-overhaul`, 3. Dezember 2026.

## Grundlage

- **Anspielen im Browser:** Neustart ohne Spielstand, Monate 1 bis 3 als Indie-Gaming-Studio, bei 1366 × 768, 1280 × 800 und 390 × 844 px.
- **Simulation:** `node tools/balance-sim.mjs` spielt vier einfache Strategien über 36 Monate durch. Die Zahlen unten stammen aus mehreren Läufen mit den Seeds `BALANCE` und `SEED2`. Einzelwerte schwanken zwischen Läufen, weil 9 `Math.random`-Aufrufe am Seed vorbeilaufen (siehe B6). Die Schlussfolgerungen waren in allen Läufen gleich.
- **Code:** Struktur von `app.js`, `engine.js` (`computeMetrics`, `advanceMonth`, `hireApplicant`), `v22_onboarding_rivals.js` (Kapitel) und `README.md`.

Nicht geprüft: Lebensweg ab 14, Immobilien-Branchen, Mehrspieler, Dynastie, Weltkarte, Spielverlauf nach Monat 3 in der Oberfläche. Simuliert wurde nur das Indie-Gaming-Studio.

## 1. Was das Spiel sein will

Aus Startbildschirm, README und Datenmodell lassen sich vier Säulen ablesen. Jede Funktion sollte mindestens einer davon dienen.

| Säule | Beleg im Projekt |
| :--- | :--- |
| **S1 Gründer-Fantasie:** aus der Garage zum Imperium, mit eigenem Team und eigenem Gebäude | Seitentitel „Vom Startkapital zum Imperium“, Gebäude-Querschnitt, Personalakten |
| **S2 Deutsche Wirtschaft spielbar machen:** Rechtsformen, Steuern, Immobilien ohne Lehrbuch | 13 Gesellschaftsformen, Finanzamt, Klartext-Lexikon |
| **S3 Gemeinwohl als Maßstab:** Erfolg heißt Vermögen und gesellschaftlicher Beitrag | README: „Persönliches Gesamtvermögen × Gemeinwohl-Faktor = GründerWerk-Index“ |
| **S4 Ein Leben neben der Firma** | Privatleben, Lebensweg ab 14, Biografie |

S3 ist das, was GründerWerk von anderen Tycoon-Spielen unterscheidet. Im Spiel taucht sie bisher nur als Zahl „Gemeinwohl 1.08x“ im Hauptbuch auf.

## 2. Kurzfazit

Die Oberfläche ist mit dem neuen HUD deutlich ruhiger geworden. Die größeren Probleme liegen jetzt im Spiel selbst:

1. **Ein Team aufzubauen ist ein Fehler.** Wer in Monat 3 und 4 je eine Person einstellt, ist zwischen Monat 4 und 7 pleite. Wer allein bleibt und nur zwei Knöpfe drückt, hat nach 6 Monaten rund 1,4 Mio. € Firmenwert. Damit trägt der Kern von S1 nicht.
2. **Der Monat hat kein Ende.** Es gibt keinen Monatsbericht. Spielende sehen nicht, warum aus 0 Kunden 32 wurden, und die Zahlen widersprechen sich (Ticker, HUD, Hauptbuch).
3. **Die angezeigte Netto-Zahl stimmt nicht.** Ab Monat 13 wächst die Kasse in der Simulation im Median 1.300 bis 1.400 € pro Monat weniger, als das HUD anzeigt.
4. **Zu viele Ziele, die zu spät kommen.** Kapitel, Monatsziele, Meilensteine und Nora-Aufgaben laufen parallel. Kapitel 2 ist beim Erscheinen schon erfüllt.
5. **Alles ist ab Monat 1 offen.** 9 Räume mit abstrakten Namen, 10 Kennzahlen, Kampagnen bis 35.000 € bei 15.000 € Kasse.

## 3. Game Design

### G1: Ein Team aufzubauen lohnt sich nicht (hoch)

Simulation, Indie-Gaming-Studio, 36 Monate:

| Strategie | Ergebnis |
| :--- | :--- |
| Nichts tun | Pleite in Monat 19 bis 21 |
| Nur entwickeln (2 AP pro Monat) | Höchstwert rund 1,2 Mio. € um Monat 18, danach fallend auf rund 0,7 Mio. € |
| Entwickeln und günstigste Kampagne abwechselnd | rund 1,4 Mio. € in Monat 6, rund 3,3 Mio. € in Monat 36, **0 Mitarbeitende** |
| Wie oben, dazu ab Monat 3 zwei Einstellungen | **Pleite in Monat 4 bis 7** |

Eine Junior-Kraft kostet 3.750 bis 5.000 € im Monat, Zeitarbeit 7.800 bis 13.000 €. Das Studio nimmt in Monat 3 rund 2.000 € im Monat ein. Der Nutzen von Personal (mehr AP ab 4 Personen, Betreuungsdeckung) setzt erst bei Größen ein, die man sich nie leisten kann.

Folge: Die beste Strategie ist ein Ein-Personen-Betrieb. Personalakten, Weiterbildung, Beförderung, Kapitel 3 und 7 laufen ins Leere.

### G2: Die Kern-Schleife hat keine Spannung (hoch)

- Zwei Aktionen pro Monat reichen, um ab Monat 3 im Plus zu sein. Danach gibt es wenig zu entscheiden.
- „Nichts tun“ führt erst nach 19 bis 21 Monaten zur Pleite. Fehler sind folgenlos genug, dass man das Spiel auch laufen lassen kann.
- Ab Monat 12 bleiben Kunden und Firmenwert stehen (rund 310 Kunden in der besten Strategie). Die Kern-Schleife bietet danach kein neues Ziel. Diese Lücke füllen Nebensysteme (Rivalen, Gilden, Börse, Weltkarte).
- Vorspulen um 1 bis 10 Jahre („Tempo“) zeigt das Problem: Das Spiel kann sich selbst spielen.

### G3: Geld kauft Aktionspunkte (mittel)

Im Innovations-Labor gibt es „Automatisierungs-Sprint starten (-3.600 € · 0 AP → sofort +1 AP)“. AP sind die knappe Ressource, die Entscheidungen erzwingt. Wenn Geld sie ersetzt, verliert die Monatsplanung ihren Sinn.

### G4: Ziele überlagern sich und kommen zu spät (hoch)

- Parallel laufen: 10 Kapitel, Monatsziele („Steigere dein Guthaben um 2.000 €“), Meilensteine, Nora-Aufgaben und eine Wochen-Meisterschaft.
- Kapitel 2 („Die ersten 15 Kunden“) erscheint in Monat 3 mit „40 / 15 Kunden“. Die Prämie von 4.000 € ist geschenkt, das Ziel hat nichts gesteuert.
- Kapitel 5 verlangt ein Rivalen-Duell, Kapitel 6 eine Gilde. Wer die Hauptgeschichte spielen will, muss Nebensysteme betreten, die mit S1 bis S4 wenig zu tun haben.
- Die Bedingung von Kapitel 9 („Millionen-Firma“, Firmenwert ab 1 Mio. €) ist in der Simulation schon in Monat 6 erfüllt, während Kapitel 3 bis 8 noch ausstehen.

### G5: Erzählung läuft dem Spiel voraus (mittel)

Nach Monat 1, mit 8 Kunden, meldet das Spiel „Phase 2: Büro“ und „Deine Firma ist den Kinderschuhen entwachsen“. Die Weggabelung selbst ist gut (siehe Stärken), sie kommt nur zu früh.

### G6: Das Privatvermögen läuft still leer (mittel)

Das Geschäftsführer-Gehalt startet bei 0 €. Das Privatvermögen fällt in 12 Monaten von 15.000 € auf die Untergrenze von 500 €. Die Zufriedenheit bleibt dabei bei 78. Es gibt weder eine Warnung noch eine spürbare Folge. S4 hat damit keinen Einsatz.

### G7: Breite statt Tiefe (hoch, strategisch)

Rund 25.800 Zeilen Spiellogik, 257 Aktionen, 15 benannte Dialoge plus Ereignis-, Ergebnis- und Berichtsdialoge, 25 Branchen, Lebensweg ab 14, Dynastie, Weltkarte, Mehrspieler, Gilden, Börse, ein Smartphone mit 8 Apps. Jedes System für sich ist liebevoll gebaut. Zusammen verdecken sie, dass die Kern-Schleife (G1, G2) nicht trägt.

### Stärken, die bleiben sollen

- **Die Weggabelung nach Monat 1:** drei Richtungen mit dauerhaftem Perk. Echte Entscheidung mit Folgen.
- **Entwicklungsmethoden mit Risiko:** Schnellschuss (25 % Fehlerrisiko), Saubere Architektur, Forschung (Chance auf +2 Stufen). Gut lesbare Abwägung.
- **Eigener Zufallsgenerator mit Seed (`prng.js`) und 31 Engine-Tests:** gute Basis für Balancing-Änderungen, sobald aller Zufall darüber läuft.
- **Klartext-Modus und Lexikon:** passen genau zu S2.
- **Ein Klick bis ins Spiel:** Der Startbildschirm ist nach dem Umbau schnell.

## 4. UX

### U1: Kein Monatsbericht, widersprüchliche Zahlen (hoch)

- Nach „Monat beenden“ kommt kein Bericht. Was sich geändert hat, steht verstreut im Ticker, in Toasts und im Hauptbuch.
- Monat 2: Ticker „24 Kunden“, Hauptbuch 32 Kunden (die +8 aus dem Perk kamen nach dem Ticker).
- HUD „Kasse: 17 Tsd. €“, Hauptbuch „16.500 €“. Gleiche Zahl, zwei Darstellungen.
- Netto-Zahl: In der Simulation zeigt das HUD ab Monat 12 rund +6.000 € pro Monat, die Kasse wächst real um rund +4.800 €.

### U2: Jede Aktion öffnet einen Dialog (mittel)

Jede Raum-Aktion zeigt ein blockierendes Ergebnisfenster mit „Weiter 👍“. Zwei Klicks pro Aktion, und der Raum ist währenddessen verdeckt. Ein Ergebnis gehört direkt an die Stelle, an der man geklickt hat.

### U3: Alle Räume ab Monat 1, Namen ohne Bedeutung (hoch)

- 9 Räume sind sofort offen: Vorstands-Atelier, Expansions-Leitstand, Medien-Deck, Innovations-Labor, Reichweiten-Studio, Talent- & Kultur-Lounge, Dialog-Rösterei, Gemeinwohl-Hof, Schatzkammer & Kanzlei.
- Für ein Indie-Gaming-Studio sagt „Dialog-Rösterei“ nicht, dass dort Kundenservice passiert. Die Namen sind für alle Branchen gleich.
- Im Marketing gibt es in Monat 1 vier Kanal-Regler, Positionierung, A/B-Tests und Kampagnen bis 35.000 €.

### U4: Das Hauptbuch zeigt zu viel Fachsprache (mittel)

10 Einträge in Monat 1, darunter „Strahlkraft & Wissen 7 · 2 W“ und „Gemeinwohl 1.08x“. Für die erste Stunde reichen Kasse, Monats-Plus, Kunden und Produktstufe.

### U5: Einstieg (mittel)

- Der Startbildschirm wählt als Standard „Ziel: Endlos-Sandbox“. Neue Spielende bekommen also kein Ziel.
- Die Zusammenfassung „Direkt loslegen · Der Nacht-Architekt · Ziel: Endlos-Sandbox“ setzt Wissen voraus.
- Noras „Neu hier?“ steht auch in Monat 3 noch da.
- Die Kapitelkarte zeigt „Monat 2 / 2“ ohne Erklärung, was das bedeutet.

### U6: HUD auf dem Handy (hoch)

Bei 390 px schrumpft der Firmenblock auf 0 px, „Tsd. €“ bricht unter den Avatar, das Menü und der Reiter „Privat“ sind abgeschnitten. Gilt seit vor dem Umbau. Das HUD braucht für schmale Bildschirme ein eigenes Muster (zum Beispiel Reiter als untere Leiste, Steuerung oben).

### U7: Anti-Slop-Reste (bekannt, geplant)

- `app.js`: 649 Inline-Styles, 259 Hex-Farben, 483 Emoji-Zeichen, fast alle in `renderOverlays`, den Raum-Ansichten und `renderGameOverScreen`.
- Datenmodule (`engine.js`, `data.js`, `sector_profiles.js` und weitere) liefern Texte mit Emojis, Gedankenstrichen und Ausrufezeichen in Toasts und Ereignisse.
- Der Rivalen-Dialog steht für alle noch nicht umgebauten Dialoge: ein Emoji pro Zeile, alte Pastell-Abzeichen.

### U8: Verstreute Einstiege (niedrig)

Rivalen, Steuern, Mitteilungen und Marktvergleich gibt es als Knöpfe unter dem Hauptbuch, teilweise zusätzlich im Menü und in Räumen. Jede Funktion sollte einen festen Ort haben.

### U9: README (niedrig)

Die README beginnt mit `irm … | iex` und `curl … | bash`, das Spielen im Browser steht in der Mitte. Sie nennt 12 Geschäftsmodelle, das Spiel 25 Branchen.

## 5. Empfehlungen

### Zielbild

Die erste Stunde erzählt S1: allein in der Garage, erste Kunden, erste Einstellung, die sich lohnt, erstes Büro. Jede Entscheidung hat sichtbare Folgen im Monatsbericht. Nebensysteme öffnen sich, wenn die Kern-Schleife sie braucht. S3 (Gemeinwohl) wird als Entscheidung spürbar, nicht nur als Faktor.

### Backlog

Aufwand: S bis 1 Tag, M bis 3 Tage, L mehr. Abhängigkeiten in der letzten Spalte.

| ID | Änderung | Befund | Säule | Aufwand | Abhängig von |
| :--- | :--- | :--- | :--- | :--- | :--- |
| B1 | **Monatsbericht:** ein Dialog nach „Monat beenden“ mit Kasse vorher/nachher, den 3 größten Treibern und einer Empfehlung. Ersetzt Ticker-Zeile und Toast-Kette. | U1 | S1, S2 | M | |
| B2 | **Eine Quelle für Zahlen:** HUD, Hauptbuch und Bericht nutzen dieselbe Formatierung; die Netto-Zahl entspricht der echten Kassenveränderung (Ursache der Lücke von rund 1.400 € finden). | U1 | S2 | S–M | |
| B3 | **Personal lohnt sich:** Kundenwachstum an Betreuungs- und Entwicklungskapazität koppeln, frühe günstige Rollen (Werkstudent, Freelancer), Gehälter am Branchenumsatz ausrichten. Ziel siehe Abschnitt 6. | G1 | S1 | L | B6 |
| B4 | **Kein Geld gegen AP:** Automatisierungs-Sprint entfernen oder auf einmal pro Jahr mit steigendem Preis begrenzen. | G3 | S1 | S | B6 |
| B5 | **Ein Zielsystem:** Kapitel sind das Rückgrat; Monatsziele und Meilensteine werden Teil des aktiven Kapitels. Kapitelziele relativ zum Stand beim Freischalten. Rivalen und Gilde werden optionale Nebenaufträge. | G4 | S1 | M | |
| B6 | **Balancing-Tests:** Zufall vollständig über den Seed führen (`Math.random` in `v22_onboarding_rivals.js` 4×, `masterplan.js` 3×, `v18_realism.js` 1×, `youth_and_lifecycle.js` 1×), dann `tools/balance-sim.mjs` als Grundlage für Engine-Tests mit festen Zielwerten (Abschnitt 6). | G1, G2 | | S | |
| B7 | **Räume freischalten:** Start mit Produkt, Marketing, Team und Kasse; weitere Räume mit Kapiteln. Raumnamen je Branche in Klartext. | U3 | S1 | M | B5 |
| B8 | **Ergebnisse direkt anzeigen:** Aktionsergebnis im Raum statt blockierendem Dialog; Dialog nur bei Ereignissen mit Wahl. | U2 | | S–M | |
| B9 | **Hauptbuch kürzen:** 4 Kennzahlen sichtbar, Rest unter „Mehr“. | U4 | | S | |
| B10 | **Privatleben mit Einsatz:** sinnvolles Start-Gehalt, Warnung bei niedrigem Privatvermögen, spürbare Folgen (Zufriedenheit, Energie). | G6 | S4 | S–M | |
| B11 | **Mittleres Spiel:** nach dem Plateau neue Stufe der Kern-Schleife (zweites Produkt, neuer Markt, Büro-Umzug) als Kapitelinhalt. | G2 | S1 | L | B3, B5 |
| B12 | **Gemeinwohl als Entscheidung:** Weggabelungen und Ereignisse mit Zielkonflikt zwischen Gewinn und Gemeinwohl. | S3 | S3 | M | B1 |
| B13 | **Erzähl-Tempo:** Phasenwechsel an echten Schwellen (Kunden, Team, Büro), nicht an Monat 1. | G5 | S1 | S | B5 |
| B14 | **Einstieg:** Standardziel statt Sandbox, Startzusammenfassung in Klartext, Noras Hinweis verschwindet nach Monat 1. | U5 | | S | |
| B15 | **HUD für schmale Bildschirme.** | U6 | | M | |
| B16 | **Anti-Slop fertigstellen:** restliche Dialoge, Raum-Ansichten, Texte der Datenmodule, Dunkelmodus der Dialoge. | U7 | | L | |
| B17 | **README:** Spielen im Browser zuerst, Branchenzahl korrigieren. | U9 | | S | |

### Reihenfolge

1. **Messbar machen:** B6, B2. Ohne verlässliche Zahlen lässt sich kein Balancing prüfen.
2. **Kern-Schleife:** B1, B3, B4, B8. Danach muss die Simulation die Ziele aus Abschnitt 6 erreichen.
3. **Struktur:** B5, B7, B9, B13, B14.
4. **Tiefe:** B10, B11, B12.
5. **Oberfläche abschließen:** B15, B16, B17.

## 6. Prüfbare Ziele

Diese Werte sollte eine Umsetzung mit `node tools/balance-sim.mjs` und im Browser nachweisen:

- **Team zahlt sich aus:** Eine Strategie mit Einstellungen ab Monat 3 bis 6 geht nicht pleite und liegt in Monat 24 beim Firmenwert vor jeder Strategie ohne Personal.
- **Allein stößt an eine Grenze:** Ohne Personal bleibt der Firmenwert in Monat 12 unter 500.000 €.
- **Untätigkeit kostet:** „Nichts tun“ endet spätestens in Monat 12 in der Pleite.
- **Zahlen stimmen:** Abweichung zwischen angezeigter Netto-Zahl und echter Kassenveränderung im Median unter 50 € pro Monat.
- **Einstieg:** In Monat 1 höchstens 4 Räume und 5 Kennzahlen sichtbar; jedes Kapitelziel ist beim Erscheinen noch offen.
- **Rückmeldung:** Jeder Monatswechsel zeigt einen Bericht; Ticker, HUD und Bericht nennen dieselben Werte.
- **Qualität:** `npm test` grün, neue Balancing-Tests grün, Anti-Slop-Zählung (Inline-Farben, Hex, Emojis, Gedankenstriche in sichtbaren Texten) bei 0, HUD ohne Überlappung bei 390, 1280 und 1366 px.

## 7. Offene Fragen an die Umsetzung

- Gilt der Balancing-Befund auch für die anderen 24 Branchen? `tools/balance-sim.mjs <ideaId>` vor und nach jeder Änderung für mindestens eine Immobilien- und eine Software-Branche laufen lassen.
- Welche Nebensysteme (Gilden, Börse, Weltkarte, Mehrspieler, Dynastie) tragen zu S1 bis S4 bei? Was nicht beiträgt, sollte hinter späte Kapitel oder den Profi-Modus.
