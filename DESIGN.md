# DESIGN.md: GründerWerk (Kontor & Indie-Tycoon Edition)

## Design Read (Anti-Slop Part 3)
Reading this as: **Browserbasierte Indie-Wirtschafts- und Aufbausimulation** für deutschsprachige Strategie- und Tycoon-Spieler, in einer **taktilen Kontor-, Hauptbuch- und Architektur-Sprache („Papier, Kiefer & Terrakotta“)**, Dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

## 1. Begründungen der Kernentscheidungen (Anti-Slop R-31)
- **Warum diese Farbpalette?** Warme Papier- und Pergamenttöne (`#efe6d5`, `#faf5eb`), tiefes Kiefern-Schiefergrün (`#1d312b`) für das Spiel-HUD und gebranntes Terrakotta (`#a3401d`) greifen die warmen Holz-, Ziegel- und Pflanzenfarben der vorhandenen Raum-Dioramen direkt auf statt fremder SaaS-Lila-Verläufe.
- **Warum dieses Layout?** Eine einzige 54px hohe HUD-Kopfzeile plus ein festes linkes Hauptbuch-Panel (`276px`) geben dem illustrierten Firmengebäude-Querschnitt rechts die volle Bildschirmhöhe als echte Tycoon-Spielbühne statt vier gestapelter Bannerleisten.
- **Warum diese Typografie?** Klare System-Serifenlose mit erzwungenen Tabellenziffern (`font-variant-numeric: tabular-nums`) hält Geldbeträge, Prozentwerte und Monatsbilanzen im Hauptbuch spaltengenau lesbar; leicht gerundete Display-Überschriften geben den Spielcharakter ohne verspielte Unschärfe.
- **Warum dieses Spacing?** Kompakte 4px/8px/12px-Schritte im HUD und Hauptbuch halten Kennzahlen dicht beisammen, während 20px/28px-Abstände auf Startscreen und Dialogen Ruhe schaffen.
- **Warum Karten und Plaketten?** Karten repräsentieren physische Akten, Verträge oder Gebäuderäume; jede Raum-Illustration erhält eine dunkle Schiefer-Plakette (`#192420`), damit Text niemals direkt auf unruhigen Bildbereichen schwimmt (`R-25`).
- **Warum ein eigenes SVG-Iconset?** Einheitliche geometrische Kontor-Icons (`1.8px` Strichstärke, `currentColor`) ersetzen bunte Betriebssystem-Emojis (`R-04`) und passen sich automatisch an Hellmodus, Dunkelmodus und HUD-Kontraste an.

## 2. Geprüfte Farb-Tokens & Kontrastwerte (WCAG AA / AAA via `contrast-check.py`)

### Tageslicht-Kontor (Standard / Hell)
| Token | Hex | Verwendung | Kontrast-Nachweis |
| :--- | :--- | :--- | :--- |
| `--gw-bg` | `#efe6d5` | Arbeitsfläche / Hintergrund | `13.60 : 1` mit `--gw-ink` |
| `--gw-surface` | `#faf5eb` | Karten, Dialoge, Hauptbuch | `15.50 : 1` mit `--gw-ink` |
| `--gw-surface-sunk` | `#e6dac5` | Eingabefelder, eingebettete Zellen | `7.40 : 1` mit `--gw-ink-2`, `5.62 : 1` mit `--gw-ink-3` |
| `--gw-ink` | `#221c17` | Primärtext & Zahlen | ≥ `13.6 : 1` |
| `--gw-ink-2` | `#4a3f35` | Fließtext & Beschreibungen | `9.41 : 1` auf `--gw-surface` |
| `--gw-ink-3` | `#5e5043` | Labels & Sekundärhinweise | `7.15 : 1` auf `--gw-surface`, `5.62 : 1` auf `--gw-surface-sunk` |
| `--gw-accent` | `#a3401d` | Primär-CTA (z. B. Monat abschließen) | `6.35 : 1` mit `#ffffff` |
| `--gw-accent-text` | `#963918` | Akzenttext auf hellem Grund | `6.67 : 1` auf `--gw-surface` |
| `--gw-good` / `-soft` | `#1c6642` / `#dff2e7` | Gewinn, Bonus, Freigabe | `6.38 : 1` / `7.64 : 1` (`#165436`) |
| `--gw-bad` / `-soft` | `#9e2a1c` / `#fae2de` | Verlust, Risiko, Mahnung | `6.90 : 1` / `7.85 : 1` (`#822014`) |
| `--gw-warn` / `-soft` | `#784d06` / `#faefd6` | Hinweis, Frist, Engpass | `6.75 : 1` / `8.19 : 1` (`#633f04`) |
| `--gw-info` / `-soft` | `#1f4e78` / `#dfecf7` | Sachhinweis, Förderprogramm | `7.99 : 1` / `8.94 : 1` (`#194063`) |

### HUD & Raum-Plaketten (konstant hochkontrastig)
| Token | Hex | Verwendung | Kontrast-Nachweis |
| :--- | :--- | :--- | :--- |
| `--gw-hud` | `#1d312b` | Obere 54px Spiel-HUD-Leiste | Basisfläche |
| `--gw-hud-surface` | `#28423a` | Segmente & HUD-Buttons | `9.53 : 1` mit `--gw-hud-ink`, `7.57 : 1` mit `--gw-hud-muted` |
| `--gw-hud-ink` | `#f7efe2` | Primärtext & Kasse im HUD | `12.05 : 1` auf `--gw-hud` |
| `--gw-hud-muted` | `#c8dcd2` | Sekundärinfos & inaktive Tabs | `9.58 : 1` auf `--gw-hud` |
| `--gw-plaque` | `#192420` | Solide Lese-Plakette auf Raum-Bildern | `14.00 : 1` mit `#f7efe2` |

### Abend-Kontor (`body.dark-mode` / Vollwertiger Dunkelmodus gem. R-34)
| Token | Hex | Verwendung | Kontrast-Nachweis |
| :--- | :--- | :--- | :--- |
| `--gw-bg` | `#161412` | Dunkle Arbeitsfläche | `15.71 : 1` mit `--gw-ink` |
| `--gw-surface` | `#211d1a` | Dunkle Karten & Dialoge | `14.30 : 1` mit `--gw-ink` |
| `--gw-surface-sunk` | `#191614` | Dunkle Eingabefelder & Zellen | `7.34 : 1` mit `--gw-ink-3` |
| `--gw-ink` / `-2` / `-3` | `#f5ece0` / `#d6c8b6` / `#b3a390` | Text-Abstufungen dunkel | `14.30 : 1` / `10.19 : 1` / `6.82 : 1` |
| `--gw-accent` | `#e88358` | Primär-CTA dunkel (Text `#1a120e`) | `6.88 : 1` |

## 3. Verbindliche Anti-Slop-Regeln im Projekt
1. **Keine Betriebssystem-Emojis im UI (`R-04`):** Weder in Topbar, Tabs, Buttons, Badges noch in Überschriften. Symbole kommen ausschließlich über `icon('...')` aus `public/js/ui/icons.js`.
2. **Keine Inline-Farben (`R-01`, `R-34`):** Keine hartcodierten `#hex`-Werte für Hintergründe, Rahmen oder Schriftfarben in JS-Templates, damit Hell- und Dunkelmodus überall fehlerfrei greifen.
3. **Keine Gedankenstrich-Flut (`R-02`):** Kein Geviertstrich (`—`) in Spiel- und UI-Texten; stattdessen Doppelpunkt, Punkt, Komma oder Klammern.
4. **Einheitliche Figurennamen:** Die Stabschefin und Assistentin heißt im gesamten Spiel und allen Hilfetexten einheitlich **Nora**.
5. **Gezieltes Feedback (`R-19`, MOTION 1):** Konfetti und Bildschirm-Effekte nur bei echten Meilensteinen (Kapitelabschluss, Rechtsform-Aufstieg, Spielsieg), niemals als Dauerfeuer bei Standardklicks.
