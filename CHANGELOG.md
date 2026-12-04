# Changelog (Überarbeitung gegenüber Original v22.0.0)

Dieses Dokument beschreibt vollständig, **was neu hinzugefügt wurde**, **was gegenüber dem Originalstand (`f64fcf7`, Original v22.0.0) verändert wurde** und **wieso jede Entscheidung getroffen wurde**.

Grundlage der Analyse und Umsetzung: [Game-Design- und UX-Review](docs/review/2026-12-03-game-design-ux-review.md), [Umsetzungsplan](docs/review/umsetzung-plan.md), [Umsetzungsergebnis](docs/review/umsetzung-ergebnis.md) und [DESIGN.md](DESIGN.md).

---

## 1. Neu hinzugefügt

### Monatsbericht als klarer Abschluss-Rhythmus (`public/js/month_flow.js`, `public/js/app.js`)
- **Was:** Nach jedem Monatswechsel erscheint ein nativer Monatsbericht mit Kasse vorher/nachher, Prognose-Abweichung, Kundenentwicklung, Gemeinwohl-Änderung, den größten Buchungen und Hinweisen. Über das Hauptbuch bleibt der letzte Monatsbericht jederzeit erneut abrufbar.
- **Wieso:** Im Original lief der Monatswechsel still über die obere Leiste. Spieler sahen zwar eine geänderte Zahl, aber nicht auf einen Blick, *woher* Gewinn oder Verlust stammten.

### Grafische Kasse, Geldfluss-Balken & 3-Monats-Prognose (`public/js/charts.js`, `public/js/app.js`, `public/styles/hud.css`)
- **Was:**
  - **Hauptbuch-Kassenkarte:** Kontostand in Tabellenziffern, farbcodierte Änderungs-Kapsel, erwarteter Endstand am Monatsende, Puffer- bzw. Deckungsgrad-Anzeige, proportionale **Zuflüsse-gegen-Abflüsse-Balken** und eine **SVG-Sparkline mit gestrichelter Prognose-Verlängerung**.
  - **Anklickbarer HUD-Kassen-Chip & Schnell-Popover:** Oben links im HUD sitzt ein einzeiliger Kassen-Chip mit feiner 3-px-Liquiditätslinie; ein Klick öffnet sofort das Popover mit Monatsende-Ausblick, Geldfluss-Balken und den 4 größten kommenden Buchungen.
  - **3-Monats-Verlauf im Tab „Ausgaben“:** Zweispaltige Übersicht mit großem Verlaufs- und Prognose-Graph (inklusive Nulllinie bei Verlustkurs) sowie den Top-5-Buchungen.
- **Wieso:** Zwei bloße Euro-Werte zeigen weder, wie nah man am Break-even ist, noch wie viele Monate das Polster trägt oder ob der Kurs Richtung Nulllinie kippt.

### Live-Wirtschaftsticker im Broadcast-Stil & filterbare Mitteilungen (`public/js/engagement.js`, `public/js/app.js`, `public/styles/hud.css`)
- **Was:** Ein durchgehender, 36 px hoher **Live-Wirtschaftsticker** direkt unter dem HUD (sichtbar in Zentrale und jedem Raum) mit `LIVE · STABIL/BOOM`- bzw. rotem `EILMELDUNG`-Abzeichen, ruhig durchlaufenden anklickbaren Durchsagen (hält bei Hover/Fokus sofort an), Pause-Button und Direktzugang zu **Mitteilungen & Marktlage** (neu mit Live-Konjunktur-Kopf, Eilangebot-Button und Kategorie-Filtern `Alle`, `Markt`, `Betrieb`, `Finanzen`).
- **Wieso:** Der alte statische `+++ ... +++`-Kasten saß versteckt unter dem Hauptbuch und war weder aktuell noch interaktiv. Der neue Ticker vermittelt laufendes Marktgeschehen im Stil klassischer Strategiespiele und lässt jede Meldung direkt in eine Aktion münden.

### Schwebender Nora-Begleiter unten rechts, automatische Einweisung & blauer Spotlight (`public/js/v22_onboarding_rivals.js`, `public/js/engagement.js`, `public/js/app.js`, `public/styles/hud.css`)
- **Was:**
  - Ein fest unten rechts mitlaufendes **Nora-Dock (`#nora-dock`)**, das beim Start eines neuen Spiels automatisch eine **5-Stationen-Einweisung** (`1. Nora`, `2. Kasse`, `3. Räume`, `4. Ticker`, `5. Startzug`) zeigt, ohne das Firmengebäude nach unten zu drücken.
  - Ein **hochkontrastiger Doppelring-Spotlight** in Preußisch-Blau (`#1d63b8`) bzw. Himmelblau (`#7cc0ff` im dunklen HUD/Dunkelmodus), der echte UI-Elemente live markiert.
  - Nach Abschluss der Einweisung wechselt das Dock in einen **kontextbezogenen Echtzeit-Wegweiser**, der sich in jedem Raum (`Zentrale`, `Produktentwicklung`, `Marketing`, `Team`, `Kasse`, `Ausgaben`, `Privat`) an die aktuelle Lage anpasst und per 1 Klick auf eine schmale Nora-Kapsel minimierbar bleibt.
  - In Schritt 5 der Einweisung erscheint direkt eine **3-Karten-Startzug-Auswahl** (Gratis-Kunden 0 AP, Kampagne 1 AP oder Produkt verbessern 1 AP).
- **Wieso:** Neue Spieler wussten nach „Firma gründen“ nicht, was Nora überhaupt leistet, wo welche Funktion liegt und was der sinnvollste erste Zug ist. Die schwebende Position unten rechts hält die Spielbühne frei; der blaue Doppelring vermeidet Kontrastkonflikte mit dem warmen Pergament und dem Terrakotta-Button „Monat beenden“.

### Gemeinwohl als echter Zielkonflikt (B12) (`public/js/drama.js`, `public/js/progression.js`, `public/js/month_flow.js`)
- **Was:** Vier neue Dilemma-Ereignisse ab Monat 6 (Lieferkette, Datenverkauf, Ausbildungsplatz, Steuerkonstrukt), Vorschau-Abzeichen (`Gemeinwohl +0,14×` / `-0,10×`), geschärfte Gemeinwohl-Abwägungen in Phasen-Weggabelungen sowie eine eigene Gemeinwohl-Zeile im Monatsbericht.
- **Wieso:** Der Gemeinwohl-Faktor multipliziert am Spielende das Gesamtvermögen im GründerWerk-Index, war im Original aber kaum durch spürbare Profit-gegen-Verantwortung-Entscheidungen erlebbar.

### 9 realistische Kontor-Raumbilder (`public/assets/room_*.jpg`)
- **Was:** Alle 9 Raum-Illustrationen (`Produktentwicklung`, `Marketing`, `Team und Bewerbungen`, `Kasse und Verträge`, `Preise und Strategie`, `Ausbau und neue Märkte`, `Presse und Medien`, `Kundenservice`, `Gemeinwohl und Klima`) wurden im einheitlichen realistischen Altbau-Kontor-Stil neu erstellt (`1376×768`, 209 bis 276 KB je JPEG; u. a. Entwickler vor horizontalen und vertikalen Monitoren, echte Kanzlei-Regale statt Gold-Tresor).
- **Wieso:** Die ursprünglichen Pastell-Knet-Dioramen (Roboter, Leuchtkugel, lila Tresor) wirkten zu verspielt und brachen die seriöse Wirtschaftssimulations-Atmosphäre. Durch die Vollbild-Szenen konnte außerdem der alte `scale(1.24)`-CSS-Beschnitt entfernt werden.

### Kontor-Designsystem, vollwertiger Dunkelmodus & eigenes SVG-Iconset (`DESIGN.md`, `public/styles/tokens.css`, `public/styles/hud.css`, `public/styles/components.css`, `public/js/ui/icons.js`)
- **Was:** Durchgängige Farb- und Kontrast-Tokens („Papier, Kiefer & Terrakotta“ als Tageslicht-Kontor plus abgestimmtes Abend-Kontor im Dunkelmodus) und ein handgefertigtes 20×20-SVG-Iconset.
- **Wieso:** Einheitliche Lesbarkeit (`WCAG AA/AAA`) in Hell- und Dunkelmodus ohne unruhige Betriebssystem-Emojis und ohne hartcodierte Hex-Farben in Templates.

### Deterministischer Zufall, Balancing-Simulator & Regressions-Tests (`public/js/prng.js`, `tools/balance-sim.mjs`, `tests/balance.test.mjs`)
- **Was:** Zentrale Seed-Zufallsquelle `nextRandom(state)` für alle Spielmechaniken inklusive Rivalen, ein 25-Branchen-Balancing-Simulator (`tools/balance-sim.mjs`) und 20 neue automatisierte Tests (insgesamt 51 Tests in `npm test`).
- **Wieso:** Ohne reproduzierbaren Zufall ließen sich Wirtschafts-Änderungen und Fehler nicht verlässlich gegen feste Seeds prüfen.

---

## 2. Verändert gegenüber dem Original (und wieso)

### Eine gemeinsame Zahlenquelle für Prognose und Buchung (`public/js/month_flow.js`, `public/js/engine.js`)
- **Veränderung:** Browser und Simulator nutzen denselben Monatsablauf (`endMonth`, `endMonths`, `getMonthForecast`). Privatentnahme, Steuerrücklage, automatische Forschungszulage, Verbands-Boni und Nebensysteme werden in Prognose und Buchung deckungsgleich berechnet; der private Haushalt bucht laufende Ausgaben und ETF-Sparrate exakt einmal; Insolvenz wird erst nach allen laufenden Buchungen geprüft.
- **Wieso:** Im Original wich die Kassenprognose im Median um **1.300 bis 1.400 €/Monat** vom echten Monatsabschluss ab. Mit der gemeinsamen Quelle liegt die Abweichung über alle 25 Branchen bei **0 €/Monat**.

### Wirtschafts- und Team-Balancing (`public/js/engine.js`, `public/js/data.js`, `public/js/drama.js`)
- **Veränderung:**
  - Bezahlbares **Werkstudium** als Team-Einstieg; bereits die erste Einstellung gewährt sofort **+1 AP** pro Monat.
  - Kundenzulauf an echte Betreuungskapazität und Firmenbewertung an nachhaltiges Wachstum gekoppelt.
  - **Automatisierungs-Sprint** auf einmal alle 12 Monate mit steigendem Preis begrenzt.
  - Reale Monatsabschluss-Konsequenzen für riskante Code-Abkürzungen (`pendingHackRisk`, `pendingVibeRisk`).
  - Bezahlbare Notlösung beim Rohrbruch-Ereignis (`water-damage`), damit junge profitable Studios nicht unausweichlich im 5. Monat scheitern.
  - Phasenwechsel an echte Team-, Kunden- und Bestands-Schwellen statt nach Monat 1 gekoppelt; Kapitelziele relativ zum Stand beim Freischalten ohne doppelte Geldprämien.
- **Wieso:** Im Original brachte eine reine Solo-Strategie bis Monat 12 teils **2,8 bis 6,7 Mio. €**, während frühe Einstellungen zwischen Monat 4 und 11 pleitegingen. Jetzt schlägt Teamaufbau die Solo-Strategie bis Monat 24 in **49 von 50** gemessenen Branchenläufen.

### Einstieg, Startscreen & Raum-Freischaltung (`public/js/app.js`, `public/js/v22_onboarding_rivals.js`)
- **Veränderung:** Entschlackter Startscreen mit 2-Klick-Start (alle 25 Branchen weiter erreichbar), festes Standardziel statt Sandbox, Start mit **4 aktiven Räumen** (5 weitere bleiben sichtbar im Gebäude und öffnen sich schrittweise über Kapitel). Hauptbuch fokussiert die Kernzahlen und verlagert Zusatzwerte unter „Weitere Kennzahlen“.
- **Wieso:** Im Original erschlugen 9 gleichzeitig offene Räume, mehrere gestapelte Banner und übervolle Kennzahlen-Listen neue Spieler schon in der ersten Minute.

### Auswahloberfläche im Nora-Büro (`#nora-dialog`) (`public/js/app.js`, `public/js/engine.js`)
- **Veränderung:** Strukturierte Empfehlungs-Karten mit Priorität (`Wichtig`, `Empfohlen`, `Hinweis`) und Direkt-Sprung, 4 visuelle Auftragskarten mit exakt berechneter 0-AP-Wirkung (`+5 Kunden & +10 Interessenten`, `+1.050 € & +1 Wissen`, `+20 Skill Bewerbung`, Team-Entlastung mit ehrlichem Hinweis bei 0 Mitarbeitenden), zugängliche Autopilot-Schalter und ein 6-Karten-**Spiel-Kompass („Wo finde ich was?“)**.
- **Wieso:** Die alten vier unbeschrifteten Buttons ließen nicht erkennen, dass Noras Monatsauftrag 0 AP kostet und wie stark der konkrete Nutzen ist.

### Native `<dialog>`-Architektur & direktes Raum-Feedback (`public/js/app.js`, `public/styles/components.css`)
- **Veränderung:** Alle 26 alten `.overlay-backdrop`-Modals sowie der CrashGuard-Fehlerbildschirm wurden auf **25 native `<dialog>`-Elemente** mit sauberer Fokusführung, `Escape`-Taste und Außenklick-Erkennung umgestellt. Raum-Aktionen melden ihr Ergebnis direkt im Raum ohne blockierendes Popup.
- **Wieso:** Weniger Klick-Reibung im Spielalltag, verlässliche Tastaturbedienung und konsistente Darstellung in Hell, Dunkel und Mobil.

### Mobiles HUD (`390 px`) & Navigation (`public/styles/hud.css`, `public/js/app.js`)
- **Veränderung:** Feste untere Navigationsleiste auf schmalen Bildschirmen, einzeilige Steuerleiste mit 44-px-Trefferflächen ohne Zeilenumbruch, sauber eingepasstes Phone-Badge, gestapelte Aktionskarten (`.method-card`) und automatischer Scroll-Reset (`window.scrollTo(0, 0)`) bei Ansichts- und Raumwechseln.
- **Wieso:** Auf 390-px-Displays brachen Buttons zuvor um, Badges ragten aus dem Bildschirm und neue Räume öffneten halb unter dem klebrigen HUD.

### Terminologie: „Gilde“ auf „Verband / Wirtschaftsverband“ umgestellt (`public/js/app.js`, `public/js/v22_onboarding_rivals.js`, `public/js/changelog.js`, `public/js/engine.js`, `public/js/month_flow.js`)
- **Veränderung:** Alle sichtbaren Bezeichnungen wurden auf **Rivalen & Verband**, **Rivalen und Verbände**, **Wirtschaftsverband**, **Mittelstands-Verband**, **Verbandsstufe** und **Verbandsprojekt fördern** umbenannt (interne Speicher-IDs bleiben abwärtskompatibel).
- **Wieso:** „Gilde“ klingt nach Mittelalter-Rollenspiel und passte nicht zu einer modernen deutschen Wirtschaftssimulation.

### Code-Hygiene & Offline-Caching (`public/js/app.js`, `public/sw.js`)
- **Veränderung:** In `public/js/app.js` wurden statische Inline-Styles von **602 auf 0**, hartcodierte Hex-Farben von **256 auf 0**, OS-Emojis von **431 auf 0** und Geviertstriche in Texten von **17 auf 0** abgebaut. Service-Worker-Cache auf `gruenderwerk-app-v22.7` aktualisiert.
- **Wieso:** Nur ohne Inline-Farben greifen Tageslicht- und Abend-Kontor überall fehlerfrei; der neue Cache-Stand stellt sicher, dass bestehende Browser sofort die aktuellen Assets und Raumbilder laden.

---

## 3. Messbare Vorher/Nachher-Bilanz

| Kennzahl | Original (`f64fcf7` / Review) | Aktuell (`indie-tycoon-overhaul`) |
| :--- | :--- | :--- |
| Prognose-Abweichung (Median) | 1.300 bis 1.400 €/Monat | **0 €/Monat** (50 / 50 Branchenläufe) |
| Gaming-Studio: Solo vs. Früh einstellen (M24) | Solo 2,81 Mio. € (M12) / Team Pleite M4 | Solo 114 Tsd. € (Pleite M15) / **Team 923 Tsd. €** |
| KI-Suite: Solo vs. Früh einstellen (M24) | Solo 6,74 Mio. € (M12) / Team Pleite M11 | Solo 319 Tsd. € / **Team 2,32 Mio. €** |
| Team schlägt Solo in Monat 24 (alle 25 Branchen) | Nein | **49 / 50 Läufe** (90 / 90 im 30-Seed-Stresstest) |
| Statische Inline-Styles / Hex / Emojis in `app.js` | 602 / 256 / 431 | **0 / 0 / 0** |
| Legacy-`.overlay-backdrop` / Native `<dialog>` | 26 / 0 | **0 / 25** |
| Automatisierte Tests (`npm test`) | 31 | **51 / 51 grün** |

---

## 4. Bewusst noch offen

- **Mittleres Spiel nach Monat 12 (B11):** Eigenes Zielsystem bzw. zweite Ausbaustufe nach dem frühen Kunden-Plateau.
- **Einzelfall-Feintuning:** Halving-Schock bei `bitcoin-mining` (Seed `BALANCE`) sowie optionale Anpassung der Leerlauf-Kosten in 8 Immobilien- und Lokalbetrieb-Branchen.
- **Kleine Restposten außerhalb von `app.js`:** 4 statische Inline-Styles in `public/js/smartphone_views.js` und ältere Rohdaten-Emojis in Datenmodulen (zur Laufzeit bereits über `decisionText()` und `cleanPlainText()` bereinigt).
