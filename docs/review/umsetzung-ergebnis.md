# Umsetzungsergebnis zum Game-Design- und UX-Review

Stand: 4. Dezember 2026, Branch `indie-tycoon-overhaul`, Basis-Review `0a10b91` bis `3f39d93`.
Grundlage: [2026-12-03-game-design-ux-review.md](2026-12-03-game-design-ux-review.md) und [umsetzung-plan.md](umsetzung-plan.md).

## 1. Umgesetzte Backlog-Punkte

| Punkt | Status | Kern-Commits | Ergebnis |
| :--- | :--- | :--- | :--- |
| **B6** Reproduzierbarer Zufall | Erledigt | `0f0b665` | Spielzufall läuft über `nextRandom(state)`. Gleicher Seed erzeugt denselben Verlauf inkl. Rivalen. |
| **Gemeinsamer Monatsablauf** | Erledigt | `b59e605`, `46961e4` | `public/js/month_flow.js` (`endMonth`, `endMonths`) steuert Browser und Simulator über denselben Ablauf. |
| **B1** Monatsbericht | Erledigt | `b59e605`, `3f39d93` | Nativer Dialog nach jedem Monatswechsel mit Kasse vorher/nachher, Prognose-Abweichung, Kundschaft, Gemeinwohl-Änderung, größten Buchungen und Hinweisen. |
| **B2** Eine Zahlenquelle | Erledigt | `6b15a46`, `b59e605`, `0c57944`, `46961e4` | Privatentnahme, Steuerrücklage, automatische Forschungszulage und Nebensysteme laufen in Prognose und Buchung synchron. Median-Abweichung: **0 €/Monat**. |
| **B3** Personal lohnt sich | Erledigt | `84520ce` | Werkstudium als bezahlbarer Einstieg, sofort +1 AP ab erster Einstellung, Kundenzulauf an Betreuungskapazität gekoppelt, Firmenwert an Wachstum gebunden. |
| **B4** AP-Sprint begrenzt | Erledigt | `74609a2` | Automatisierungs-Sprint nur einmal alle 12 Monate mit steigendem Preis. |
| **B5** Kapitel-Rückgrat | Kern erledigt | `d7fe97f` | Kapitelziele relativ zum Stand beim Freischalten; überlappende Geldprämien bei Meilensteinen, Rennen und Monatszielen entfernt. |
| **B7** Räume schrittweise öffnen | Erledigt | `4278b20` | Start mit 4 aktiven Räumen (Produktentwicklung, Marketing, Team, Kasse); 5 weitere öffnen sich über Kapitel und bleiben im Gebäude als leer sichtbar. |
| **B8** Aktionsergebnisse im Raum | Erledigt | `74609a2` | Raum-Aktionen melden ihr Ergebnis direkt im Raum ohne blockierenden Dialog. |
| **B9** Hauptbuch kürzen | Erledigt | `4278b20` | 4 Kennzahlen sichtbar, Rest unter „Weitere Kennzahlen“. |
| **B10** Privatleben mit Einsatz | Erledigt | `6b15a46`, `0c57944` | Start-Geschäftsführergehalt, einmalige Haushaltsbuchung, Reichweite des Ersparten und Warnung bei unter 3 Monaten. |
| **B12** Gemeinwohl als Entscheidung | Erledigt | `3f39d93` | 4 Profit-gegen-Gemeinwohl-Dilemmas (Lieferkette, Datenverkauf, Ausbildungsplatz, Steuerkonstrukt), geschärfte Phasen-Weggabelungen, `impactAdd`-Vorschau-Abzeichen und Gemeinwohl-Zeile im Monatsbericht. |
| **B13** Erzähl-Tempo | Erledigt | `d7fe97f` | Phasenwechsel an echten Team-, Kunden- und Bestands-Schwellen statt nach Monat 1. |
| **B14** Einstieg | Erledigt | `4278b20` | Standardziel statt Sandbox, klare Startzusammenfassung, Nora-Hinweis nur in Monat 1. |
| **B15** Mobiles HUD (390 px) | Erledigt | `b59e605`, `7986362` | Hauptbereiche als feste untere Leiste, obere Steuerzeile einzeilig ohne Umbruch mit 44-px-Trefferflächen, Scroll-Reset bei Ansichtswechseln. |
| **B16** Anti-Slop-Umbau | Kern (`app.js`) abgeschlossen | `16dab0d`, `7986362`, `ab22310`, `6c8ddfe` | Alle 25 Dialoge, alle Raumansichten, Toasts und CrashGuard-Fallback in `public/js/app.js` vollständig auf Kontor-Tokens ohne Inline-Farben, Emojis oder Geviertstriche umgestellt. |
| **B17** README | Erledigt | `4278b20` | Spielen im Browser an erster Stelle, Branchenzahl korrigiert. |
| **B11** Mittleres Spiel | Zurückgestellt | - | Weiterhin eigener Ausbauschritt nach stabiler Früh- und Mittelphase. |

---

## 2. Balancing-Messung (Vorher gegen Nachher)

Gemessen mit `node tools/balance-sim.mjs <ideaId> 24 BALANCE`.

### Referenzbranchen (Seed `BALANCE`)

| Branche | Kennzahl | Basis (`6b15a46`) | Aktuell (`3f39d93`) | Ziel (Review Abschn. 6) |
| :--- | :--- | :--- | :--- | :--- |
| **Gaming-Studio** | Nichts tun | Pleite Monat 7 | Pleite Monat 7 | Pleite <= Monat 12 (erfüllt) |
| **Gaming-Studio** | Solo + Kampagne (Monat 12) | 2,81 Mio. € | 114.000 € (Pleite Mon. 15) | < 500.000 € (erfüllt) |
| **Gaming-Studio** | Früh einstellen (Monat 24) | Pleite Monat 4 | **923.000 €** (2 Mitarb.) | Überlebt und schlägt Solo (erfüllt) |
| **Gaming-Studio** | Prognose-Abweichung (Median) | 1.300 bis 1.400 €/M. (Review) | **0 €/Monat** | < 50 €/Monat (erfüllt) |
| **KI-Suite** | Nichts tun | Pleite Monat 10 | Pleite Monat 10 | Pleite <= Monat 12 (erfüllt) |
| **KI-Suite** | Solo + Kampagne (Monat 12 / 24) | 6,74 Mio. € (M12) | 345.000 € / 319.000 € | < 500.000 € (erfüllt) |
| **KI-Suite** | Früh einstellen (Monat 24) | Pleite Monat 11 | **2,32 Mio. €** (2 Mitarb.) | Überlebt und schlägt Solo (erfüllt) |
| **KI-Suite** | Prognose-Abweichung (Median) | - | **0 €/Monat** | < 50 €/Monat (erfüllt) |
| **Immobilienbestand** | Nichts tun | Überlebt > Monat 24 | Überlebt > Monat 24 (208 Tsd. €) | Hohes Startpolster (offene Ausnahme) |
| **Immobilienbestand** | Solo + Kampagne (Monat 12 / 24) | 4,64 Mio. € (M12) | 424.000 € / 428.000 € | < 500.000 € (erfüllt) |
| **Immobilienbestand** | Früh einstellen (Monat 24) | Hinter Solo | **1,79 Mio. €** (2 Mitarb.) | Überlebt und schlägt Solo (erfüllt) |
| **Immobilienbestand** | Prognose-Abweichung (Median) | - | **0 €/Monat** | < 50 €/Monat (erfüllt) |

### Breiten- und Stresstests
- **30 Seeds × 3 Referenzbranchen (`S1` bis `S30`):** **90 / 90 Läufe** bestanden (Team erreicht Monat 24 und schlägt alle Solo-Strategien).
- **Alle 25 Branchen × 2 Seeds (`BALANCE`, `SEED2` = 50 Läufe):**
  - Prognose-Abweichung Median = 0 €/Monat: **50 / 50 (100 %)**.
  - Team schlägt Solo in Monat 24: **49 / 50 (98 %)**. Einzige Abweichung: `bitcoin-mining` mit Seed `BALANCE` (scheitert an einem frühen branchenspezifischen Halving-/Stromkosten-Schock; mit `SEED2` gewinnt Team).
  - Untätigkeit (`Nichts tun`) Pleite <= Monat 12: **34 / 50**. Die 8 Branchen mit eigenem Immobilien-Startpolster oder lokalem Handwerks-/Flottenbetrieb (`immo-bestand`, `immo-dev`, `proptech-living`, `logistik-spedition`, `frisoer-salon`, `autohandel`, `taxi-zentrale`, `landwirtschaft`) überleben wegen ihrer Startreserven bzw. Grundumsätze länger als 12 Monate.

---

## 3. Anti-Slop-Fortschritt (`public/js/app.js` und Restzählung)

| Messwert in `public/js/app.js` | Review-Basis (`0a10b91`) | Stand Codex (`16dab0d`) | Aktuell (`3f39d93`) |
| :--- | ---: | ---: | ---: |
| Statische Inline-Styles (`style="..."`) | 602 | 499 | **0** (18 rein dynamische Breiten/Koordinaten) |
| Hartcodierte Hex-Farben (`#...`) | 256 | 223 | **0** |
| OS-Emojis | 431 | 380 | **0** |
| Geviertstriche (`U+2014`) in Texten | 17 | 16 | **0** (nur 2 Regex-Zeilen zur Bereinigung) |
| Legacy-`.overlay-backdrop`-Modals | 26 | 21 | **0** |
| Native Kontor-`<dialog>`-Elemente | 0 | 4 | **25** |

### Dokumentierte Restbestände in Nebenmodulen
- `public/js/smartphone_views.js`: 4 statische Inline-Styles, 1 Hex-Farbe (GründerPhone-Drawer).
- `public/js/avatars.js`, `public/js/scenes.js`, `public/js/charts.js`: enthalten SVG-Illustrationsfarben (keine HTML-UI-Inline-Farben; bei `avatars.js` wurde der Standard-Hintergrund auf das Pergament-Token `#e6dac5` umgestellt und der leere Badge-Kreis ohne Symbol entfernt).
- Daten- und Ereignismodule (`data.js`, `dynasty.js`, `engine.js`, `bitlife_pack.js` u. a.): enthalten noch ältere Emojis und Geviertstriche in Rohdaten, die in der Oberfläche durch `decisionText()` und `cleanPlainText()` (inkl. Toasts und Ticker) bereinigt werden.

---

## 4. Verifikation und Click-Through-Nachweis (Anti-Slop R-35)

- **Automatisierte Tests (`npm test`):** **48 / 48 Tests grün** (davon 17 Balancing-, Monatsabschluss-, Risiko-, Raum-Freischalt- und B12-Tests in `tests/balance.test.mjs`).
- **Browser-Prüfung (Playwright, `playwright-gruenderwerk.cjs` + `gruenderwerk-spielprobe.cjs`):** Geprüft bei **1366 × 768**, **1280 × 800** und **390 × 844 px**, jeweils in **Tageslicht-Kontor (Hell)** und **Abend-Kontor (Dunkel)**, **0 `pageerror`**, **0 horizontaler Überlauf**:
  - Startscreen -> „Firma gründen“ startet Spiel, setzt `scrollY = 0`, 4 offene und 5 gesperrte Räume sichtbar, Hauptbuch zeigt 4 Kennzahlen.
  - HUD-Menü -> Theme-Umschalter aktiviert Dunkelmodus fehlerfrei; Steuerleiste bei 390 px bleibt einzeilig (`controlsHeight <= 50 px`), Phone-Badge bleibt innerhalb der Breite.
  - Nora-Dialog -> Schalter „Forschungszulage abrufen“ wechselt `aria-checked`, Escape schließt sauber.
  - Dialoge Rivalen, Gesellschaftsformen & Finanzamt, Mitteilungen, Marktrennen -> öffnen als native `<dialog>`, passen in alle Viewports (inkl. 390 px Dunkelmodus), Escape schließt jeden Dialog.
  - Hauptbuch -> „Weitere Kennzahlen“ klappt auf („Erwartete Zuflüsse“) und wieder zu.
  - Marketing-Raum -> „Kanäle und Positionierung“ klappt auf, Regler sichtbar, Positionierung setzt `aria-pressed="true"`, Aktionskarten stapeln Titel und Kosten sauber.
  - Kasse & Verträge -> Untertabs „Steuern und Rechtsform“ (inkl. `mode-choice` im Dunkelmodus) und „Bürostandorte“ wechseln sauber.
  - Produktentwicklung -> „Saubere Architektur“ meldet Ergebnis direkt im Raum ohne Dialog; „Automatisierungs-Sprint“ deaktiviert sich für 12 Monate.
  - Monatsabschluss -> „Monat beenden“ öffnet Monatsbericht mit exakt passender Prognose, Anfangsfokus auf „Weiter“, Escape schließt, „Letzter Monatsbericht“ öffnet erneut.
  - Kapitel 1 -> Prämie einlösen öffnet Kapitel 2 mit „0 / 15 neue Kunden“; Nora-Startbanner verschwindet.
  - Team-Raum -> Werkstudium-Vertrag einstellen erhöht AP auf 3, „Akte“ öffnet Personalakte als `<dialog>` mit farbcodierten Fortschrittsbalken, Escape schließt.
  - Privat- & Ausgaben-Ansichten -> zeigen „Reichweite des Ersparten“, Warnung unter 3 Monaten und konsistente Prognose.
  - Pflichtdialoge -> Rechtsform-Wahl (Escape blockiert), Kosten-Ereignis mit Fehlbetrags-Hinweis, B12-Gemeinwohl-Dilemma („Lieferkette“ mit `Gemeinwohl +0,14×` / `-0,10×` und Gemeinwohl-Zeile im nächsten Monatsbericht), Term-Sheet + Vertragsansicht, Insolvenz-Monatsbericht + Bilanzschirm + Generationenwechsel.
  - 6-Monats-Spielprobe + Offline-Check -> Studio stellt in Monat 3 ein, erreicht nach Monat 6 zwei Mitarbeitende und 219 Kunden bei 0 € Abweichung in jedem Monatsbericht; Service Worker (`gruenderwerk-app-v22.2`) lädt Spielstand und Monatsbericht offline neu.

---

## 5. Offene Punkte für die nächste Runde

1. **B11 (Mittleres Spiel nach Monat 12):** Neues Zielsystem bzw. zweite Entwicklungsstufe nach dem Kunden-Plateau (z. B. zweites Produkt, neue Märkte, Büro-Ausbau).
2. **`bitcoin-mining` (`BALANCE`) & Immobilien-/Lokalbetrieb-Leerlauf:** Optionales Feintuning für das Halving-Ereignis im Mining-Sektor sowie Entscheidung, ob Immobilien- und Lokalbetriebe bei „Nichts tun“ bewusst länger durchhalten sollen oder höhere laufende Pflichtkosten erhalten.
3. **Nebenmodule bereinigen:** Letzte 4 Inline-Styles in `public/js/smartphone_views.js` und verbleibende Rohdaten-Geviertstriche/Emojis in `data.js` / `engine.js` abbauen.
