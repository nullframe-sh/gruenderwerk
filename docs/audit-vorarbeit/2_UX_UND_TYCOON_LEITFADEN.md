# GründerWerk – UX- & Indie-Tycoon-Leitfaden

*Ein Praxis-Handbuch zum Selbermachen. Geschrieben von einem Umschulungs-Kollegen, der dein Spiel durch die Brille moderner Tycoon- und Management-Spiele (Game Dev Tycoon, Startup Company, Big Ambitions, Two Point) angeschaut hat.*

> **Stand:** Commit `f64fcf7` (v22.0.0). Alle Angaben wie `app.js:834` bedeuten *Datei:Zeile* in genau diesem Stand.
> **Grundhaltung:** Nichts davon ist Pflicht, und nichts davon ist ein Rewrite. Du hast ein riesiges, funktionierendes Spiel gebaut. Hier geht es darum, dass Neulinge das in den ersten Minuten auch *spüren* und dass das Repo bei Ausbildern und in Bewerbungen so gut aussieht, wie es ist.

## Inhalt

1. [Was an GründerWerk schon richtig stark ist](#1-was-an-gründerwerk-schon-richtig-stark-ist)
2. [Die Top-5-Hebel mit dem größten Vorher/Nachher-Effekt](#2-die-top-5-hebel-mit-dem-größten-vorhernachher-effekt)
3. [Anti-AI-Slop & Indie-Tycoon-Styleguide](#3-anti-ai-slop--indie-tycoon-styleguide)
4. [Drei Vorher/Nachher-Umbauten mit Beispiel-Code](#4-drei-vorhernachher-umbauten-mit-beispiel-code)
5. [Realistischer 3-Etappen-Fahrplan](#5-realistischer-3-etappen-fahrplan)
6. [Anhang: Befundliste mit Belegen](#anhang-befundliste-mit-belegen)
7. [Demo-Branch `ux-vorschlag-demo`](#demo-branch-ux-vorschlag-demo)

---

## 1. Was an GründerWerk schon richtig stark ist

### Aus Spielersicht

- **Eine echte Nische.** Einen Tycoon mit *deutschem* Gesellschafts- und Steuerrecht (13 Rechtsformen, AfA, IAB, Gewerbesteuer-Hebesätze, Bauträger-Phasen) gibt es so praktisch nicht. „Man lernt nebenbei echte Wirtschaft“ ist ein starkes Argument, auf itch.io genauso wie in Schulen und Umschulungen.
- **Branchen fühlen sich unterschiedlich an.** `sector_profiles.js` passt Werkstatt, Raumnamen, Rollen und Kennzahlen pro Branche an (`getSectorLabels`, `getSectorBusinessPlanSteps`). Das machen selbst viele kommerzielle Tycoons nicht.
- **Ein eigener, stimmiger Art-Stil.** Die Ton-/Diorama-Räume (`public/assets/room_*.jpg`, `hero_city.jpg`) sind warm, einheitlich und charmant. Das ist dein visuelles Kapital. Die Oberfläche drumherum sollte ihnen nur nicht die Show stehlen (mehr dazu in Abschnitt 3).
- **Entscheidungs-Vorschau.** `renderFxPreview` (`app.js:1491`) zeigt vor einer Wahl, was sie bewirkt, bei Wagnissen inklusive Erfolgschance. Genau so machen es gute Management-Spiele.
- **Du bist schon auf dem richtigen Weg.** v22 bringt einen Einsteiger-/Profi-Modus (`isBeginnerMode`, `v22_onboarding_rivals.js:381`), ein Klartext-Wörterbuch (`FINANCE_GLOSSARY`, Z. 4–65), `labelPlain()` (Z. 385) und den **Roten Faden** mit 10 Kapiteln und „Hinbringen“-Button (`STORY_CHAPTERS`, Z. 95). Das sind genau die Werkzeuge für *Progressive Disclosure*. Sie setzen im Moment nur zu spät an, nämlich erst im Spiel und nicht schon auf dem Startscreen und im Gründungs-Wizard.
- **Sofort spielbar.** Läuft direkt im Browser (GitHub Pages, ich habe den Link geprüft, er ist erreichbar), offline als PWA, dazu ein itch.io-Build-Skript (`bin/build-itch.mjs`).

### Aus Entwicklersicht

- **0 Runtime-Dependencies.** `package.json` hat keinen `dependencies`-Block. Vanilla-ES-Module plus schlanker Node-Server, das ist eine bewusste und starke Entscheidung.
- **Echte Tests.** `npm test` führt 31 Tests in `tests/engine.test.mjs` gegen die Engine aus (`createNewGame`, `computeMetrics`, `hireApplicant` …). Auf einem LF-Checkout sind **alle 31 grün**. (Zu einem Windows-Detail siehe Etappe 1.)
- **Deterministischer Zufall.** Mulberry32-PRNG (`prng.js:11`) und `nextRandom(state)` mit `seedBase#rngCalls` (`engine.js:173`) machen Gruppen-Challenges reproduzierbar. Der Kommentar in `engagement.js:112` („Deterministisch rotieren statt Zufall, damit Tests und Replays stabil bleiben“) zeigt, dass du das Prinzip verstanden hast.
- **Logik und Darstellung sind teilweise schon getrennt.** `engagement.js` ist laut Kopfkommentar „reine Logik ohne DOM“ (Z. 1–2), Engine-Funktionen geben `{ ok, message }`-Objekte zurück. Das macht sie testbar und ist die perfekte Grundlage, um `app.js` aufzuteilen.
- **Event-Delegation.** Ein einziger Click-Listener mit `data-action` (`app.js:5219`) statt hunderter Einzel-Listener. Sauberes Muster.
- **Robustheit und Barrierefreiheit mitgedacht.** Render-Error-Boundary (`app.js:5052`), CrashGuard, `aria-live`-Announcer (`public/index.html:20`), `prefers-reduced-motion` für fliegende Zahlen (`main.css:2505`).

---

## 2. Die Top-5-Hebel mit dem größten Vorher/Nachher-Effekt

| # | Hebel | Aufwand | Wirkung |
|---|---|---|---|
| 1 | Startscreen & Gründungs-Wizard: 15-Sekunden-Einstieg | mittel | sehr hoch |
| 2 | Ein HUD statt 4–5 Leisten, Navigation nur für Orte | mittel | sehr hoch |
| 3 | Farb-/Typo-System aus den eigenen Raumbildern + Emoji-Diät | klein bis mittel | hoch |
| 4 | Ruhige Feedback-Hierarchie beim Monatswechsel | klein | hoch |
| 5 | README & itch-Seite: „Spielen“ zuerst | klein | hoch (Tester, Ausbilder, Bewerbungen) |

### Hebel 1: Einfacher Einstieg & die ersten 3 Minuten

**Was ich im Code gesehen habe**

- `renderStartScreen` (`app.js:834–1022`) verspricht „Drei Schritte bis zum Start“ (Z. 929). Tatsächlich folgen Name, ein unnummeriertes „🎯 Spielziel“ (Z. 934), Persönlichkeits-Karussell, Spielmodus, zwei Toggles und der CTA. Links daneben stehen 7–8 weitere Buttons (Updates, Dynastie, Multiplayer, Feedback, Bestenliste, Changelog, 1-Klick-Schnellstart, ggf. PWA-Install; Z. 862–898), eine Wochen-Challenge-Karte (Z. 903) und unten nochmal „Wochen-Meisterschaft“ und „Gruppen-Code“ als Links (Z. 999–1006). Ich komme auf **rund 22 klickbare Elemente** plus Eingabefeld und **34 Emojis** allein im Template dieser Funktion.
- Doppelungen: Wochen-Challenge 2× (Z. 903–912 und Z. 1000), Bestenliste 2× (Button + Gruppen-Box). Dein eigener „1-Klick-Schnellstart“ (Z. 890) ist eigentlich der ideale Einstieg, aber er ist nur einer von acht gleich lauten Buttons.
- **„Weiterspielen“ steht ganz unten** (Z. 914–923, `resume-saved`), unter allen Utility-Buttons und der Wochen-Challenge. Für wiederkehrende Spieler ist das der wichtigste Button überhaupt.
- Schon auf Screen 1 stehen Fachbegriffe: „vvGmbH/Holding, Objekt-Ankauf, GEG/KfW & 5-Phasen-Bauträger“ (Z. 857), „Ehegattensplitting“ (Z. 859).
- Im Wizard geht es weiter: `renderIdeasScreen` zeigt 25 Branchen auf einmal, Badges wie „vvGmbH · Bestands-Portfolio & AfA“ und „5-Phasen-Bauträger · MaBV & KfW“ (Z. 1038–1039) und den Hinweis „Immobilien-Kalkulation (Faktor/DSCR) · Notar-Wahl (vvGmbH / Holding / Bauträger-GmbH)“ (Z. 1077). In der Werkstatt antwortet der Berater mit „DSCR > 1,2x“ (`sector_profiles.js:131`).
- Die **vorausgewählte Branche** ist `STARTUP_IDEAS[0]` (`app.js:385`), also „Bestands-Immobilien (vvGmbH)“, ausgerechnet die mit dem meisten Fachjargon.
- Kleiner Bug am Rand: Die Filter-Buttons haben feste Zahlen „(3)“, „(4)“, „(5)“ (`app.js:1063–1065`). Tatsächlich liefern die Filter 3 / 9 / 7 Branchen, und 6 Branchen (Logistik, Bitcoin-Mining, Frisör, Autohandel, Taxi, Landwirtschaft) tauchen nur unter „Alle (25)“ auf.

**Warum das bremst:** Spieler entscheiden in den ersten 30–60 Sekunden, ob sie bleiben. Jede Frage *vor* dem ersten Spielmoment ist eine, deren Bedeutung man noch gar nicht einschätzen kann („Welches Spielziel will ich? Welche Persönlichkeit passt?“). Game Dev Tycoon fragt zum Start nur Firmenname und Figur, Two Point Hospital wirft dich sofort ins erste Krankenhaus und schaltet Systeme Level für Level frei.

**Vorschlag: der 15-Sekunden-Einstieg**

| Zeit | Was der Spieler sieht | Klicks |
|---|---|---|
| 0–3 s | Startscreen: Logo, ein Satz Pitch, **[Weiterspielen: „Kiez-Kaffee GmbH · Monat 14“]** oder **[Neues Spiel]**. Alles andere als kleine Text-Links unten. | 1 |
| 3–10 s | „Was willst du gründen?“: **3 große Bild-Kacheln** (Software-Startup, Handwerk & Laden, Immobilien), vorausgefüllter Name, **[Firma gründen]**. Persönlichkeit, Spielziel, nebenberuflich, Vorstands-Werkstatt, Lebensweg ab 14 und alle 25 Branchen liegen eingeklappt unter „Weitere Optionen“, mit sinnvollen Defaults. | 1 |
| 10–15 s | Die Zentrale lädt. **Ein** Raum leuchtet (Kapitel 1 des Roten Fadens), Nora sagt *einen* Satz. Das HUD zeigt nur Konto, Monats-Plus, Aktionspunkte und **[Monat beenden]**. | – |
| danach | Erste Aktion → Vorschau (`renderFxPreview`) → Monat beenden → ruhiger Monatsbericht (siehe Hebel 4). | – |

**Progressive Disclosure, gekoppelt an deinen Roten Faden.** Die Kapitel hast du schon. Nutze sie als Freischalt-Tore, statt Features nur zwischen „Einsteiger“ und „Profi“ umzuschalten:

| Feature | Heute sichtbar | Vorschlag: freischalten, wenn … |
|---|---|---|
| Kosten-Cockpit | sofort (Sub-Nav) | Kapitel 2 erledigt ist oder der erste Minus-Monat kommt („Nora: Lass uns mal auf die Ausgaben schauen“) |
| Team | sofort | Kapitel 2 erledigt ist (Kapitel 3 heißt „Verstärkung fürs Team“) |
| Rivalen | sofort, sogar doppelt (Haupt-Nav `app.js:1295` + Sub-Nav `app.js:1251`) | Kapitel 4 „Im grünen Bereich“ erledigt ist |
| Gilden | im Rivalen-Modal | Kapitel 5 erledigt ist |
| Rechtsform, Holding, Steuern | Profi-Modus | der erste Jahresabschluss kommt bzw. sich eine GmbH lohnt (Nora schlägt es vor) |
| Weltkarte, M&A, Imperium | Profi-Modus | Kapitel 9 „Millionen-Firma“ erledigt ist |
| Vorspulen 1J/2J/5J/10J | ab Monat 1 (`lifecycle_views.js:58–64`) | das erste Spieljahr rum ist |
| Dynastie & Album | Startscreen + Haupt-Nav | das erste Spiel beendet ist bzw. das erste Kind kommt |
| Lebensweg ab 14 | Toggle auf Screen 1 (`app.js:970`) | als eigener Spielmodus unter „Neues Spiel → Weitere Optionen“ |
| Multiplayer & Gruppen-Code | Startscreen | über das Menü „Mit der Klasse spielen“; `?gruppe=CODE` in der URL funktioniert ja schon |
| Wochen-Challenge | Startscreen (2×) | als kleine Karte, nachdem man ein Spiel gespielt hat |

Technisch reicht dafür ein kleines Modul:

```js
// public/js/unlocks.js
const UNLOCKS = {
  costs:       (g) => hasChapter(g, 'ch2-customers') || (g.engagement?.lastCashDelta ?? 0) < 0,
  team:        (g) => hasChapter(g, 'ch2-customers'),
  rivals:      (g) => hasChapter(g, 'ch4-profit'),
  guild:       (g) => hasChapter(g, 'ch5-rival-action'),
  world:       (g) => hasChapter(g, 'ch9-million'),
  fastForward: (g) => (g.month || 1) > 12,
};

function hasChapter(g, id) {
  return Boolean(g.v22?.story?.claimedChapters?.includes(id));
}

export function isUnlocked(g, feature) {
  if (g.v22?.uiMode === 'pro') return true; // Profis sehen weiterhin alles
  return UNLOCKS[feature]?.(g) ?? true;
}
```

In `renderTopGameBar` wird dann aus `if (!beginner)` ein `if (isUnlocked(g, 'world'))`. Wenn etwas neu freigeschaltet wird, reicht ein einziger, ruhiger Hinweis („Neu: Kosten-Cockpit“) mit einem Punkt am Navigationseintrag. Dein `tab-dot` (`app.js:1296`) ist dafür schon da.

**Ein Game-Design-Gedanke zu Kapitel 5 und 6.** Rivalen-Angriffe mit Schutzschilden und Gilden-XP sind Mobile-Game-Mechaniken in einer sonst sehr realistischen Wirtschaftssimulation. Weil die Kapitel Pflicht sind, muss jeder Spieler da durch. Vielleicht passt eine geerdete Variante besser zu deiner Nische: aus „Gilde“ wird **„Netzwerk“ oder „Branchenverband“** (der „Hanse-Bund“ passt da schon perfekt), aus „Angriff“ wird „Preisaktion“ oder „Abwerbe-Kampagne“. Die Mechanik kann genau gleich bleiben, nur die Verpackung passt dann zum Rest.

**Klartext zuerst, Fachbegriff als Bonus.** `labelPlain()` und `lex()` (`app.js:761`) gibt es schon. Die Regel lautet: Im Wizard und auf Screen 1 steht immer die Klartext-Version, der Fachbegriff wird per `lex()` antippbar.

```js
// Vorher (app.js:1077)
'Immobilien-Kalkulation (Faktor/DSCR) · Notar-Wahl (vvGmbH / Holding / Bauträger-GmbH)'

// Nachher
`Du kaufst Häuser, vermietest sie und zeigst der Bank, dass die Mieten die Kreditrate decken
 (${lex('dscr', 'DSCR')}). Die passende Firmenform empfiehlt dir Nora später.`
```

### Hebel 2: Ein HUD statt fünf Leisten

**Was ich im Code gesehen habe.** Im Spiel stapeln sich oben:

1. `modern-topbar` (`app.js:1274–1315`) mit Avatar, Firmenname, Jahr/Alter/Monat, zwei KPIs, **5 Haupt-Tabs** (Z. 1292–1298) und **11 Utility-Buttons** (Z. 1300–1314). Auf Laptop-Breite bricht das per `flex-wrap` in zwei Zeilen um.
2. `sub-nav-bar` mit bis zu 8 Pills (`app.js:1243–1262`, ausgegeben in Z. 1316).
3. `focus-strip` mit Willkommens- bzw. Tutorial-Banner (`app.js:1325–1338`).
4. `focus-row` mit Kapitel-Ziel plus bis zu 7 Status-Pills: Flash-Deal, Konjunktur, Spielziel, Serie, Phase, Ruhm, Rückschau (`app.js:1342–1399`).
5. bei Bedarf der `crash-banner` (`app.js:5121`).

Dazu kommen links die KPI-Sidebar mit 9 Kennzahlen plus Navy-Karte (`app.js:1642–1755`), unten rechts das schwebende Dock (`lifecycle_views.js:39–70`) und rechts das GründerPhone.

Konkrete Doppelungen:

- **„Monat abschließen“ 2×**: `app.js:1752` und `lifecycle_views.js:65–67`.
- **Aktionspunkte 3×**: AP-Punkte links (`app.js:1731`), Dock-Pill (`lifecycle_views.js:55`), Hinweis im Monats-Button (Z. 67).
- **Rivalen 2×**: Haupt-Tab (`app.js:1295`) und Sub-Pill (`app.js:1251`).
- **Views und Modals gemischt:** In `topbar-segments` sind „Firma“ und „Leben“ echte Ansichten, „Rivalen“, „Strategie“ und „Dynastie“ öffnen Pop-ups (`app.js:1293–1297`). Die Tastenkürzel 1–4 (`app.js:7752–7760`) klicken einfach den n-ten Tab. Taste 3 öffnet also mal ein Modal und tut im Lebensweg-Modus ohne Firma gar nichts.

**Warum das bremst:** In einem Tycoon ist das HUD der Ort, auf den man tausendmal schaut. Es muss drei Fragen sofort beantworten: *Wo bin ich? Wie steht's ums Geld? Was ist mein nächster Schritt?* Alles andere ist einen Klick entfernt. Startup Company und Big Ambitions halten oben genau eine Leiste mit Ressourcen und Zeitsteuerung.

**Vorschlag, drei Regeln:**

1. **Navigation = Orte.** Haupt-Tabs bzw. Seitenleiste nur für Ansichten (Zentrale, Finanzen, Team, Leben …). Werkzeuge wie Rivalen, Strategie oder Dynastie öffnen sich *aus dem Kontext*, z. B. die Rivalen aus dem Marketing-Raum und die Dynastie aus dem Bereich „Leben“.
2. **Jede Info genau einmal.** Konto, Monats-Plus, AP und „Monat beenden“ leben in der HUD-Leiste und nirgends sonst.
3. **Utilities ins Menü.** Sichtbar bleiben Klartext/Hilfe, das Telefon (mit Badge) und ein „⋯“-Menü (Theme, Sound, Updates, Feedback, Bestenliste, Multiplayer, Startbildschirm). Das Umschalten zwischen Einsteiger und Profi wandert in die Einstellungen. Durch die Freischaltungen aus Hebel 1 braucht man es kaum noch.

Den Code dazu findest du in **Beispiel B** (Abschnitt 4).

### Hebel 3: Eigene Optik statt Baukasten-Look

Die Details und die neue Palette stehen in Abschnitt 3. Kurz die Belege:

- Pastell-Lila/Pink/Blau-Verlauf als Seitenhintergrund (`main.css:2–4`, `:32`), Indigo `#5546f2` als Markenfarbe (`main.css:8`) und als `theme-color` (`public/index.html:11`).
- Regenbogen-Textverlauf auf dem Titel (`.start-brand-title`, `main.css:142–152`).
- Glassmorphism-Pills mit `backdrop-filter` (`.glass-info-pill`, `main.css:173`; insgesamt 10× `backdrop-filter`), 41× `border-radius: 999px`.
- Auf dem Startscreen hat fast jeder Button seine eigene Inline-Farbkombination (grün, amber, indigo, sky, grün …; `app.js:862–898`).
- Insgesamt **135 verschiedene Hex-Farben** in `main.css`, **457 Hex-Werte in Inline-Styles von `app.js`**, **114 verschiedene Schriftgrößen** und **41 verschiedene Radien**. Nur rund 128 Stellen nutzen `var(--…)`.

### Hebel 4: Ruhige, befriedigende Rückmeldung beim Monatswechsel

**Was ich im Code gesehen habe.** Beim Klick auf „Monat abschließen“ (`app.js:6747–6766`) kann über `applyEngagementEffects` (`app.js:1428–1489`) alles gleichzeitig passieren:

- Eine fliegende Zahl an zufälliger Bildschirmposition (`spawnFloatText`, Z. 1413–1420, `left: 40–60vw` per `Math.random`).
- Pro erreichtem Ziel eine weitere fliegende Zahl, zeitversetzt um 500 + i · 700 ms, jeweils mit Sound.
- Konfetti (18 Emoji-Teilchen pro Aufruf) für Ziele, Serie, überwundene Angst, Rivalen-Überholung, Phasenaufstieg und Sieg, also **bis zu 6× Konfetti in einem Monat**.
- Screen-Shake bei einem Minus von mehr als 20.000 € (Z. 1434). Das ist ein **absoluter** Wert: Für ein Start-up mit 15.000 € ist das das Ende, für eine Firma mit 5 Mio. € ein normaler Monat.
- Am Ende **ein einziger Toast**, an den alle Ereignisse mit „ · “ angehängt werden („🗓️ Monat 7 gestartet · 🎂 … · 🎯 … · 🔥 Serie 3 · 💭 … · 👑 Rivale überholt …“) und der nach 3,4 s wieder verschwindet (`showToast`, Z. 729–738).
- Das Konfetti ignoriert `prefers-reduced-motion`: `.confetti-piece` (`main.css:1428`) fehlt in der Media-Query in Z. 2505. `spawnConfetti()` wird an rund 100 Stellen aufgerufen, `showToast()` an rund 190.

Dazu kommt die Zahl paralleler Werte und Ziel-Systeme:

- **Werte:** Firmenkonto, Erspartes, Aktionspunkte, Ruf, Strahlkraft (Hype), Ruhm 🏆, Legacy ✨, Wissen 🧠, Gemeinwohl-Faktor, Moral, Glück, Gilden-XP, Serien-Multiplikator.
- **Ziel-Systeme:** Onboarding-Schritte (`engagement.js:14`), Roter Faden (`v22_onboarding_rivals.js:95`), Monatsziele (`engagement.js:68`), Meilenstein-Button (`app.js:1736`), Wochen-Challenge, Spielziele (`expansions.js:54`), Wünsche und Ängste (`drama.js`), Marktrennen (`app.js:1745`), Album, Lebens-Ribbons (`bitlife_pack.js:8`).
- **Zwei Rivalen-Systeme:** `state.rival` mit Marktanteil (`drama.js:373`) und `g.v22.rivals.list` mit drei weiteren Rivalen (`v22_onboarding_rivals.js:307`).

**Warum das bremst:** Wenn jeder Monat feiert, feiert keiner. Belohnung braucht Kontrast, und der große Moment wirkt nur, wenn die normalen Momente ruhig sind. Und wer 13 Werte im Blick behalten soll, weiß nicht, welcher gerade zählt.

**Vorschlag: eine Feedback-Pyramide mit 4 Stufen**

| Stufe | Wann | Rückmeldung | Weglassen |
|---|---|---|---|
| 0 – Aktion | jeder Klick | Die betroffene Zahl im HUD zählt kurz hoch oder runter, dazu ein leiser Klick-Ton | Toast, wenn das Ergebnis eh sichtbar ist |
| 1 – Monat | jeder Monatswechsel | **Ein Monatsbericht** als „Kontoauszug“-Karte: Einnahmen, Ausgaben, Saldo und höchstens 3 Ereignisse. Die Saldo-Zahl fliegt *vom Bericht ins HUD-Konto*. | zufällig verteilte Float-Texte, Toast-Ketten |
| 2 – Erfolg | Kapitel oder Ziel erreicht | Eine Zeile im Monatsbericht mit „Belohnung abholen“ (dein `claim-story-chapter` gibt es schon) plus ein Sound | Konfetti |
| 3 – Meilenstein | Phasen-Aufstieg, Spielziel, Generationswechsel | Eigener Vollbild-Moment mit Illustration, **einmal** Konfetti | mehr als ein solcher Moment pro Monat |

Screen-Shake nur bei echter Gefahr und relativ zur Firmengröße:

```js
// Vorher (app.js:1434)
if (report.cashDelta < -20000) shakeScreen();

// Nachher
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cashBefore = (ui.game.cash ?? 0) - report.cashDelta;
const hardHit = report.cashDelta < 0 && Math.abs(report.cashDelta) > Math.max(5000, cashBefore * 0.25);
if (hardHit && !prefersReducedMotion()) shakeScreen();
```

```css
/* main.css:2505 erweitern */
@media (prefers-reduced-motion: reduce) {
  .float-text, .screen-shake, .eng-urgent, .confetti-piece { animation: none; }
  .confetti-piece { display: none; }
}
```

Bei den Werten reichen **3 Kernwerte im HUD** (Geld, Aktionspunkte, Ruf). Alles andere wird im Kontext gezeigt, also Moral im Team-Raum und Glück im Bereich „Leben“. Ruhm und Legacy könnten zu einem Wert verschmelzen. Bei den Zielen ist der Rote Faden *die* Hauptquest. Monatsziele, Wünsche und Wochen-Challenge werden zu „Nebenzielen“ in einem gemeinsamen Ziele-Panel.

### Hebel 5: README & itch.io – „Spielen“ zuerst

**Was ich gesehen habe**

- Das Erste, was man auf GitHub sieht, ist die „Vollautomatische 1-Zeilen-Installation“ mit `irm … | iex` bzw. `curl … | bash` (`README.md:9–21`). Der Browser-Link steht nur als Nebensatz in Z. 13.
- Die Installer installieren nebenbei Node.js und Git systemweit, über winget, choco oder MSI-Download (`README.md:24–28`).
- Einige Angaben sind veraltet: `.github/workflows/pages.yml` (Z. 101, 131), `.nojekyll` (Z. 139) und `gruenderwerk-github.zip` (Z. 96) gibt es im Repo nicht. „12 Geschäftsmodelle“ (Z. 54) steht gegen 25 in `data.js`, der Projektbaum (Z. 105–143) listet 12 von 31 JS-Modulen, und die Assistentin heißt hier „Nova“ (Z. 78, 81, 123).

**Warum das bremst**

- *Pipe-to-Shell* heißt: Ein Skript aus dem Internet läuft ungesehen mit den Rechten des Nutzers. Es ist dein eigenes, harmloses Skript, aber jeder mit IT-Sicherheits-Hintergrund (Ausbilder, Reviewer, technische Recruiter) zuckt bei `| iex` zusammen. Auf Schul-, Firmen- und Umschulungsrechnern ist es oft blockiert.
- Ein Spieler will nicht Node.js und Git installieren, um ein Browsergame zu testen. Er will einen Knopf.
- Für Bewerbungen ist die README deine Titelseite. Screenshot, „läuft im Browser“, Architektur und Tests sagen dort mehr als jede Installationsanleitung.

**Vorschlag: neue Reihenfolge der README**

1. Titel und ein Satz: „Gründungs- und Lebenssimulation mit echtem deutschen Steuer- und Gesellschaftsrecht, direkt im Browser.“
2. **[Jetzt im Browser spielen →]** (GitHub Pages bzw. itch.io) plus ein GIF oder 2–3 Screenshots (Zentrale, Monatsbericht, Weltkarte).
3. 5 Feature-Bullets.
4. „Für Entwickler: lokal starten“ mit `git clone …`, `npm start`, `npm test`.
5. Architektur in fünf Zeilen (Engine ↔ Views, PRNG, Tests). *Das* lesen Ausbilder.
6. Ganz unten, eingeklappt: die optionalen Desktop-Installer mit einem Satz dazu, was das Skript tut, und einem Link zum Quelltext.

```markdown
<details>
<summary>Optional: Desktop-Installation (installiert Node.js & Git)</summary>

Das Skript installiert bei Bedarf Node.js LTS und Git und legt eine Desktop-Verknüpfung an.
Bitte vorher kurz reinschauen: [install-windows.ps1](install-windows.ps1) · [install-unix.sh](install-unix.sh)

</details>
```

---

## 3. Anti-AI-Slop & Indie-Tycoon-Styleguide

### Worum es geht

„AI-Slop“ ist kein Vorwurf dazu, *wie* etwas entstanden ist. Gemeint ist ein Look, den man inzwischen sofort mit generierten Web-Apps verbindet: Lila-Pink-Verläufe, Indigo-Buttons, Glas-Pills, Regenbogen-Überschriften, ein Emoji vor jedem Wort, Ausrufezeichen am Satzende und Superlative („Ultimativ“, „Kugelsicher“, „100 % lesbar“). Hässlich ist das nicht, aber es ist **austauschbar**. Deine Diorama-Räume sind es nicht, deshalb sollte sich die Oberfläche an *ihnen* orientieren.

**Typische Merkmale im aktuellen Stand**

| Merkmal | Beleg |
|---|---|
| Pastell-Lila/Pink-Verlauf als Seitenhintergrund | `main.css:2–4`, `:32` |
| Indigo `#5546f2` als Marken- und Theme-Farbe | `main.css:8`, `public/index.html:11`, `index.html:18–33` |
| Regenbogen-Textverlauf auf dem Titel | `main.css:142–152` |
| Glassmorphism-Pills | `main.css:173` (`.glass-info-pill`), 10× `backdrop-filter` |
| Jeder Button in einer eigenen Farbe | `app.js:862–898` |
| Emoji-Teppich | 34 Emojis in `renderStartScreen`, 40 in `renderTopGameBar`, rund 950 in `app.js` gesamt |
| Ausrufezeichen-Dichte | Rund 100 UI-Texte in `app.js` und knapp 800 in ganz `public/js` enden auf „!“ |
| Superlative | „Ultimativer Lebens- & Startup-Weg … komplettes Leben!“ (`app.js:971`), CSS-Kommentar „100 % lesbare Handy-Texte“ (`main.css:2820`) |
| Versions-Wildwuchs | Module heißen nach Versionen (`v18_realism.js`, `v19_features.js`, `v22_onboarding_rivals.js`), CSS-Abschnitte ebenso (`main.css:2483–2892`: „v8.5“, „v10.0.1“, „v12.0 … Fix“, „v20.0“) |
| Namens-Drift | Die UI sagt „Nora“ (24× in `app.js`), die README „Nova“ (Z. 78, 81, 123), intern heißen Dinge `showNovaModal` (`app.js:410`), `open-nova`, `.dock-nova-btn` und das Bild `char_nova_ai.jpg` |
| Feste Zahlen im Text | Filter „(3)/(4)/(5)“ (`app.js:1063–1065`) statt echter 3/9/7, README „12“ statt 25 Branchen |

### Neue Farb- und Typo-Palette für `main.css`

Die Idee heißt **„Papier, Holz & Terrakotta“**: Die Farben stammen direkt aus deinen Raumbildern (Creme-Wände, Holzböden, Salbei-Pflanzen, Terrakotta-Dächer in `hero_city.jpg`). Das HUD bekommt ein dunkles Tannengrün, damit Zahlen ruhig und gut lesbar sind. Ich habe alle Text/Hintergrund-Paare nachgerechnet, sie erreichen WCAG-AA-Kontrast (mindestens 4,5 : 1).

```css
:root {
  /* Flächen: „Papier & Holz“ */
  --gw-bg:            #F3EBDD;  /* Seite: warmes Papier */
  --gw-surface:       #FBF6EE;  /* Karten, Panels */
  --gw-surface-sunk:  #EDE3D1;  /* Eingabefelder, abgesetzte Bereiche */
  --gw-line:          #E0D3BD;  /* Rahmen, Trenner */

  /* Text: „Tinte“ (Kontrast auf --gw-surface) */
  --gw-ink:           #2B2420;  /* Überschriften, Zahlen  14,2 : 1 */
  --gw-ink-2:         #5C4F46;  /* Fließtext               7,3 : 1 */
  --gw-ink-3:         #6F6155;  /* Hinweise, Labels        5,5 : 1 */

  /* Aktion: genau EINE Akzentfarbe */
  --gw-accent:        #B4532F;  /* Terrakotta, Primär-Button (weiße Schrift 5,0 : 1) */
  --gw-accent-hover:  #9C4626;
  --gw-accent-ink:    #FFFFFF;  /* Schrift AUF dem Akzent */
  --gw-accent-text:   #9C4626;  /* Akzentfarbige Schrift auf hellen Flächen (≥ 5 : 1) */
  --gw-accent-soft:   #F6E1D5;  /* aktive Tabs, Auswahl */

  /* HUD: „Tannengrün“ */
  --gw-hud:           #2F4A43;
  --gw-hud-ink:       #F3E9D8;  /* 8,0 : 1 */
  --gw-hud-muted:     #B9D4C3;  /* 6,1 : 1 */
  --gw-hud-good:      #9ED9B4;  /* 6,0 : 1 */
  --gw-hud-bad:       #F3A193;  /* 4,7 : 1 */
  --gw-gold:          #E8C77A;  /* AP, Highlights im HUD, 5,9 : 1 */

  /* Status: nur für Bedeutung, nie als Deko */
  --gw-good:          #2E7D57;
  --gw-bad:           #B23A2A;
  --gw-warn:          #8A5E0E;
  --gw-info:          #3F6B9A;
  --gw-life:          #6E5FA8;  /* Lavendel, nur im Bereich „Leben“ */

  /* Typografie */
  --gw-font-ui:       system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --gw-font-display:  ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif;
  --gw-text-xs:   0.75rem;   /* 12 px Labels */
  --gw-text-sm:   0.875rem;  /* 14 px UI-Standard */
  --gw-text-md:   1rem;      /* 16 px Fließtext */
  --gw-text-lg:   1.25rem;   /* 20 px Karten-Titel */
  --gw-text-xl:   1.75rem;   /* 28 px Seiten-Titel */
  --gw-text-2xl:  2.75rem;   /* 44 px Logo/Hero */
  --gw-weight-regular: 400;
  --gw-weight-semi:    600;
  --gw-weight-bold:    700;  /* 800 und 900 einfach streichen */

  /* Form & Abstände */
  --gw-radius-sm: 6px;
  --gw-radius-md: 10px;
  --gw-radius-lg: 16px;
  --gw-shadow-1: 0 1px 2px rgb(43 36 32 / .08), 0 2px 6px rgb(43 36 32 / .06);
  --gw-shadow-2: 0 10px 28px rgb(43 36 32 / .14);
  --gw-space-1: 4px;  --gw-space-2: 8px;  --gw-space-3: 12px;
  --gw-space-4: 16px; --gw-space-5: 24px; --gw-space-6: 32px;
}

/* Nachtschicht: ersetzt die !important-Overrides ab main.css:2667 */
body.dark-mode {
  --gw-bg: #1E1A17; --gw-surface: #26201C; --gw-surface-sunk: #2F2823; --gw-line: #3E352E;
  --gw-ink: #F1E6D3; --gw-ink-2: #D9CCBA; --gw-ink-3: #A39587;
  --gw-accent: #E7895F; --gw-accent-hover: #F0A17E; --gw-accent-ink: #1E1A17;
  --gw-accent-text: #E7895F; --gw-accent-soft: #3A2A21;
  --gw-hud: #14211D;
  --gw-good: #8FD1A8; --gw-bad: #F08A7A;
}

html, body {
  background: var(--gw-bg);            /* statt Pastell-Verlauf */
  color: var(--gw-ink);
  font-family: var(--gw-font-ui);
  line-height: 1.5;
}
h1, h2, h3 {
  font-family: var(--gw-font-display);
  font-weight: var(--gw-weight-bold);
  letter-spacing: -0.01em;
}
.gw-num { font-variant-numeric: tabular-nums; } /* Zahlen „springen“ beim Hochzählen nicht */
:focus-visible { outline: 2px solid var(--gw-accent); outline-offset: 2px; }
```

Zur Schrift: `ui-rounded` gibt es auf Apple-Geräten gratis und passt perfekt zum Ton-Look. Wer überall eine runde Überschrift möchte, legt **Nunito** (OFL-Lizenz) als eine `woff2`-Datei nach `public/assets/fonts/`. Das ist keine npm-Dependency und funktioniert auch offline.

**Sanfte Migration ohne Big Bang.** Lass die alten Variablen einfach auf die neuen zeigen:

```css
:root {
  --brand-indigo: var(--gw-accent);
  --bg-pastel-1: var(--gw-bg); --bg-pastel-2: var(--gw-bg); --bg-pastel-3: var(--gw-bg);
  --surface-white: var(--gw-surface); --surface-soft: var(--gw-surface-sunk);
  --text-dark: var(--gw-ink); --text-body: var(--gw-ink-2); --text-muted: var(--gw-ink-3);
  --border-light: var(--gw-line);
  --emerald: var(--gw-good); --coral: var(--gw-bad); --gold-accent: var(--gw-gold);
  --navy-dark: var(--gw-hud);
}
```

Damit färbt sich sofort alles um, was schon über Variablen läuft. Die rund 450 hart kodierten Hex-Werte in `app.js` ziehst du dann Schritt für Schritt nach (Etappe 3). Nicht vergessen: `theme-color` in `public/index.html:11` auf `#2F4A43` setzen.

### Do / Don't

**Emojis & Icons**

| Do | Don't |
|---|---|
| Ein einheitliches SVG-Icon-Set für die UI, z. B. die ~20 benötigten Icons aus Lucide (ISC-Lizenz) oder Phosphor (MIT) als `assets/icons.svg`-Sprite kopiert, ohne npm-Dependency | Emojis als Button- oder Nav-Icon (`🏢 Firma`, `⚔️ Rivalen`, `🔄`, `🏠`) |
| Emojis höchstens als Gewürz in Inhalten: Nora-Chat, News-Ticker, Album-Karten, maximal eins pro Nachricht | Emoji vor jedem Label, in Überschriften, als Konfetti |
| Icons nur dort, wo sie schneller lesbar sind als Text (Geld, AP, Telefon), sonst einfach Text | Icon + Emoji + Text + Badge in einem einzigen Button |

**Buttons & Hierarchie**

| Do | Don't |
|---|---|
| Pro Ansicht **ein** Primär-Button (Terrakotta, gefüllt) | Mehrere Call-to-Actions in verschiedenen Farben |
| Sekundär: Outline in `--gw-line`/`--gw-ink`; tertiär: Text-Link | Inline-`style` mit eigener Rahmen- und Textfarbe pro Button |
| Aktiven Zustand per Attribut oder Klasse (`aria-pressed="true"`, `.is-active`) | Aktiven Zustand per Inline-Background (`app.js:1062–1065`, `:1200–1205`) |
| Verb zuerst: „Monat beenden“, „Mitarbeiter einstellen“ | „🗓️ Monat abschließen“, „💾 Kanal-Mix & Monatsbudget aktivieren“ |

**Microcopy**

| Do | Don't |
|---|---|
| Ausrufezeichen nur für echte Erfolge, höchstens eins pro Bildschirm | „Update verfügbar — Jetzt aktualisieren!“, „Direkt gründen & starten!“ |
| Klartext zuerst, Fachbegriff antippbar via `lex()` | „vvGmbH · Bestands-Portfolio & AfA“ als Kartentitel |
| Zahlen berechnen statt hinschreiben: `` `Software & KI (${count('saas')})` `` | „(3)“, „(4)“, „(5)“ fest im Template |
| Ruhig formulieren: „Lebensweg ab 14“ | „Ultimativer Lebens- & Startup-Weg … komplettes Leben!“ |
| Eigene Begriffe: „Lebensweg & Lizenzen“ | Namen anderer Spiele in der UI („Auswandern, BitLife & Lizenzen“, `app.js:1877`, plus Changelog-Einträge). Gerade wenn du auf itch.io verkaufen willst, solltest du keine fremden Marken verwenden. |

**Altlasten aufräumen**

| Do | Don't |
|---|---|
| Ein Name für die Assistentin, vermutlich „Nora“, weil sie im Spiel schon so heißt: `showNovaModal` → `showNoraModal`, `open-nova` → `open-nora`, `.dock-nova-btn` → `.dock-nora-btn`, `char_nova_ai.jpg` → `char_nora.jpg`, README Z. 78/81/123 | Zwei Namen parallel |
| Module nach **Feature** benennen: `emigration.js`, `qualifications.js`, `onboarding.js`, `rivals.js`, `guilds.js` | `v18_realism.js`, `v19_features.js`, `v22_onboarding_rivals.js` |
| CSS-Abschnitte nach **Komponente**: `/* HUD */`, `/* Buttons */`, `/* Room Card */` | `/* v10.0.1: … */`, `/* v12.0: 100 % lesbare Handy-Texte (Light & Dark Mode Fix) */` |
| Versionsgeschichte in `CHANGELOG.md` und Git-Tags | Versionsnummern in Datei- und Abschnittsnamen |
| Rechnerunabhängige Pfade oder ein Einstellungsfeld | Der lokale Windows-Pfad deines Rechners als Default für die 3D-Modelle (`app.js:462`). Der landet so bei jedem Spieler im Code. |

---

## 4. Drei Vorher/Nachher-Umbauten mit Beispiel-Code

Alle Beispiele nutzen die Tokens aus Abschnitt 3, kommen **ohne Inline-Styles** aus und bleiben bei deinem Stil: Template-Strings, `data-action`, kein Framework.

### Beispiel A: Entschlackter Startscreen

**Vorher** (`app.js:834–1022`, stark gekürzt):

```html
<div class="rocket-app-icon">🏛️</div>
<h1 class="start-brand-title">GründerWerk</h1>              <!-- Regenbogen-Verlauf -->
<div class="info-pills-stack"> …3 Glas-Pills mit vvGmbH, GEG/KfW, Ehegattensplitting… </div>
<button class="btn-soft" style="border-color:#d97706;color:#92400e;background:#fffbeb;box-shadow:var(--shadow-soft);"
        data-action="open-modal" data-modal="dynasty">🏛️ Dynastie &amp; Album (3/40 · ✨ 120)</button>
<button class="btn-soft" style="border-color:#4f46e5;color:#3730a3;background:#eef2ff;…">🌐 Multiplayer &amp; Konto</button>
<!-- … 6 weitere bunte Buttons, Wochen-Challenge-Karte … -->
<!-- ganz unten: 💾 Aktives Spiel … [▶️ Weiter] -->

<p class="setup-sub">Drei Schritte bis zum Start in dein Unternehmerleben.</p>
<!-- 1 Name · 🎯 Spielziel (4 Chips) · 2 Persönlichkeit (Karussell) · 3 Modus (2 Karten)
     · Toggle „Ultimativer Lebensweg“ · Toggle „nebenberuflich“ · CTA · 2 Links -->
```

**Nachher: Template** (`public/js/views/start.js`)

```js
import { esc } from '../ui/dom.js';
import { formatEUR } from '../prng.js';

// Nur Branchen ohne Pflicht-Abschluss: der Frisör-Salon z. B. braucht laut
// v19_features.js:9 einen Meisterbrief und wäre als Einsteiger-Kachel eine Falle.
const STARTER_SECTORS = [
  { id: 'gaming-studio', title: 'Indie-Gaming-Studio', hint: 'Spiele entwickeln, Fans gewinnen', img: './assets/room_hype.jpg' },
  { id: 'ecom-marke',    title: 'Eigene Online-Marke', hint: 'Produkte direkt verkaufen',        img: './assets/room_studio.jpg' },
  { id: 'immo-bestand',  title: 'Immobilien',          hint: 'Häuser kaufen und vermieten',      img: './assets/scene_kiez_city.jpg' },
];

export function renderStartScreen({ saved, setup }) {
  return `
  <div class="start">
    <div class="start__art" aria-hidden="true"></div>

    <main class="start__panel">
      <header>
        <img src="./assets/app-icon.svg" alt="" class="start__logo" width="56" height="56" />
        <h1 class="start__title">GründerWerk</h1>
        <p class="start__claim">Gründe deine Firma. Bau dir ein Leben auf.</p>
      </header>

      ${saved ? `
      <button type="button" class="continue-card" data-action="resume-saved">
        <span class="continue-card__label">Weiterspielen</span>
        <strong class="continue-card__title">${esc(saved.companyName)}</strong>
        <span class="continue-card__meta gw-num">Monat ${saved.month} · ${formatEUR(saved.cash)}</span>
      </button>` : ''}

      <section class="new-game" aria-labelledby="new-game-title">
        <h2 id="new-game-title" class="new-game__title">${saved ? 'Oder neu gründen' : 'Was willst du gründen?'}</h2>

        <div class="sector-picker">
          ${STARTER_SECTORS.map((s) => `
            <button type="button" class="sector-tile" aria-pressed="${setup.ideaId === s.id}"
                    data-action="select-idea" data-id="${s.id}">
              <img src="${s.img}" alt="" class="sector-tile__img" loading="lazy" />
              <span class="sector-tile__title">${s.title}</span>
              <span class="sector-tile__hint">${s.hint}</span>
            </button>`).join('')}
        </div>

        <label class="field">
          <span class="field__label">Dein Name</span>
          <input id="inp-boss-name" class="field__input" value="${esc(setup.founderName)}" maxlength="26" />
        </label>

        <!-- Kein <details>: render() schreibt das DOM neu und würde es bei jedem Klick zuklappen.
             Deshalb ein Button mit neuer Aktion 'toggle-more-options' → ui.showMoreOptions. -->
        <button type="button" class="more-toggle" aria-expanded="${ui.showMoreOptions}"
                data-action="toggle-more-options">Weitere Optionen</button>
        ${ui.showMoreOptions ? `
        <div class="more-options">
          <!-- Persönlichkeit, Spielziel, Spielstil, nebenberuflich gründen,
               Lebensweg ab 14, Wochen-Meisterschaft, Gruppen-Code: alles mit Defaults vorbelegt -->
        </div>` : ''}

        <!-- nutzt deinen bestehenden Handler 'confirm-idea' (app.js:5314): mit mode 'casual' als Standard
             gründet er sofort (startGameFromSetup(true)). 'quick-start-now' (app.js:7120) gründet dagegen
             nicht und landet deshalb direkt im Rechtsform-/Notar-Dialog. -->
        <button type="button" class="btn btn--primary btn--lg" data-action="confirm-idea">Firma gründen</button>
      </section>

      <nav class="start__links" aria-label="Weiteres">
        <button type="button" class="link" data-action="open-leaderboard">Bestenliste</button>
        <button type="button" class="link" data-action="open-modal" data-modal="changelog">Neuigkeiten</button>
        <button type="button" class="link" data-action="open-modal" data-modal="feedback">Feedback</button>
        <button type="button" class="link" data-action="open-modal" data-modal="settings">Einstellungen</button>
      </nav>
    </main>
  </div>`;
}
```

Das neue Modal `settings` bündelt Theme, Sound, Updates, PWA-Install und Multiplayer. Die Dynastie taucht hier erst auf, wenn es eine gibt.

**Nachher: CSS** (`public/styles/components/start.css` oder als Abschnitt in `main.css`)

```css
.start {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 440px);
}
.start__art { background: url('../assets/hero_city.jpg') center / cover no-repeat; }
.start__panel {
  display: flex; flex-direction: column; gap: var(--gw-space-5);
  padding: var(--gw-space-6);
  background: var(--gw-surface);
  border-left: 1px solid var(--gw-line);
}
.start__logo  { border-radius: var(--gw-radius-md); }
.start__title {
  margin: var(--gw-space-2) 0 0;
  font-size: var(--gw-text-2xl); line-height: 1.05;
  color: var(--gw-ink);                      /* kein Textverlauf */
}
.start__claim { margin: var(--gw-space-1) 0 0; color: var(--gw-ink-2); }

.continue-card {
  display: grid; gap: 2px; text-align: left; cursor: pointer;
  padding: var(--gw-space-4);
  border: 2px solid var(--gw-accent); border-radius: var(--gw-radius-lg);
  background: var(--gw-accent-soft); color: var(--gw-ink);
  transition: box-shadow .15s;
}
.continue-card:hover        { box-shadow: var(--gw-shadow-2); }
.continue-card__label       { font-size: var(--gw-text-xs); font-weight: 700; letter-spacing: .06em;
                              text-transform: uppercase; color: var(--gw-accent-text); }
.continue-card__title       { font-size: var(--gw-text-lg); }
.continue-card__meta        { font-size: var(--gw-text-sm); color: var(--gw-ink-2); }

.new-game        { display: grid; gap: var(--gw-space-4); }
.new-game__title { margin: 0; font-size: var(--gw-text-lg); }

.sector-picker { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gw-space-2); }
.sector-tile {
  display: grid; gap: 2px; padding: 0 0 var(--gw-space-3); text-align: left; cursor: pointer;
  border: 1px solid var(--gw-line); border-radius: var(--gw-radius-md);
  background: var(--gw-surface); overflow: hidden;
  transition: border-color .15s, box-shadow .15s;
}
.sector-tile:hover               { box-shadow: var(--gw-shadow-1); }
.sector-tile[aria-pressed="true"] { border: 2px solid var(--gw-accent); box-shadow: var(--gw-shadow-1); }
.sector-tile__img   { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.sector-tile__title { padding: 0 var(--gw-space-3); font-size: var(--gw-text-sm); font-weight: 700; color: var(--gw-ink); }
.sector-tile__hint  { padding: 0 var(--gw-space-3); font-size: var(--gw-text-xs); color: var(--gw-ink-3); }

.field        { display: grid; gap: var(--gw-space-1); }
.field__label { font-size: var(--gw-text-xs); font-weight: 600; color: var(--gw-ink-2); }
.field__input {
  padding: 10px 12px; font-size: var(--gw-text-md); color: var(--gw-ink);
  border: 1px solid var(--gw-line); border-radius: var(--gw-radius-sm); background: var(--gw-surface-sunk);
}
.more-toggle { width: 100%; padding: 10px 0; border: 0; border-block: 1px solid var(--gw-line);
               background: none; text-align: left; font-size: var(--gw-text-sm); color: var(--gw-ink-2); cursor: pointer; }

/* Wiederverwendbare Buttons: ersetzen .btn-soft + Inline-Farben */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--gw-space-2);
  padding: 8px 14px; border: 1px solid transparent; border-radius: var(--gw-radius-sm);
  font-size: var(--gw-text-sm); font-weight: 600; cursor: pointer;
}
.btn--primary          { background: var(--gw-accent); color: var(--gw-accent-ink); }
.btn--primary:hover    { background: var(--gw-accent-hover); }
.btn--secondary        { background: transparent; color: var(--gw-ink); border-color: var(--gw-line); }
.btn--secondary:hover  { background: var(--gw-surface-sunk); }
.btn--lg               { padding: 12px 20px; font-size: var(--gw-text-md); }
.btn:disabled          { opacity: .5; cursor: not-allowed; }

.link {
  padding: 0; border: 0; background: none; cursor: pointer;
  font-size: var(--gw-text-sm); color: var(--gw-ink-2);
  text-decoration: underline; text-underline-offset: 3px;
}
.link:hover   { color: var(--gw-ink); }
.start__links { margin-top: auto; display: flex; flex-wrap: wrap; gap: var(--gw-space-4); }

@media (max-width: 860px) {
  .start        { grid-template-columns: 1fr; }
  .start__art   { min-height: 28vh; }
  .start__panel { border-left: 0; border-top: 1px solid var(--gw-line); }
}
```

**Ergebnis:** aus rund 22 werden **6–8 klickbare Elemente**, 0 Inline-Styles, 0 Emojis. „Weiterspielen“ steht ganz oben, und ein neues Spiel braucht **2 Klicks** (Branche, „Firma gründen“), weil der Name vorausgefüllt ist. Dein Diorama-Bild bekommt die halbe Bildschirmfläche, ohne Schleier davor.

> **Zum Anklicken:** Diesen Startscreen gibt es als lauffähige Demo im echten Code, siehe [Demo-Branch `ux-vorschlag-demo`](#demo-branch-ux-vorschlag-demo) am Ende.

### Beispiel B: Aufgeräumtes Tycoon-HUD

**Vorher**

```
┌ Avatar · Firma · 🏛️ 2026 · 🎂 28 J. · Mon. 7 │ 💶 Konto · 📈 Plus │ 🏢 Firma 🌱 Leben ⚔️ Rivalen 🃏 Strategie 🏛️ Dynastie │ 🌱 Einsteiger 📖 Klartext 🎓 🌐 🏆#3 💬 📱 🌙 🔊 🔄 🏠 ┐
├ 🏛️ Zentrale · 🏘️ Portfolio · 💸 Kosten · 👥 Team · ⚔️ Rivalen & Allianz · ⚖️ Rechtsform … · 🌍 Weltkarte · 🏙️ Imperium ┤
├ 👩‍💼 Nora: Neu bei GründerWerk? …  [🎓 Kurze Führung starten] [🚀 Direkt loslegen] ┤
├ 🧭 KAPITEL 2/10 · 📣 Die ersten 15 Kunden … (8/15) [👉 Hinbringen] │ 🌧️ Konjunktur · 🔥 3 · 🌱 Phase · 🏆 120 · 📊 +4 Tsd. ┤
links:        9 KPI-Karten + Monat + AP-Punkte + Meilenstein + Mitteilungen + Marktrennen + Ticker + [Monat abschließen]
unten rechts: [🤖 Nora] [⚡ 2/3 AP] [+3M ⏩1J 2J 5J 10J] [🗓️ Monat abschließen]
```

**Nachher**

```
┌ [Avatar] Kiez-Kaffee GmbH   │  Konto 48.200 €   Monats-Plus +3.100 €   Aktionen ●●○  │  [?] [Telefon 2] [⋯]  [Monat beenden ▾] ┐
│          Januar 2027 · M. 7 │                                                       │                                         │
└ KAPITEL 2 VON 10   Gewinne deine ersten 15 Kunden ······························· 8 / 15   Hinbringen ┘
┌──────────────┬───────────────────────────────────────────────────────────────┐
│ Zentrale  ◀  │                                                               │
│ Finanzen     │        Zentrale: Gebäude mit Diorama-Räumen                    │
│ Team         │                                                               │
│ ──────────── │                                                               │
│ Leben        │                                                               │
└──────────────┴───────────────────────────────────────────────────────────────┘
```

Vorspulen (1J/2J/5J/10J) steckt im kleinen Pfeil-Menü am Button „Monat beenden“ und erscheint erst nach dem ersten Spieljahr.

**HTML** (`public/js/views/hud.js`, hier mit Beispielwerten)

```html
<header class="hud">
  <div class="hud__company">
    <img class="hud__avatar" src="./assets/char_serial_pro.jpg" alt="" width="36" height="36" />
    <div>
      <div class="hud__name">Kiez-Kaffee GmbH</div>
      <div class="hud__date gw-num">Januar 2027 · Monat 7</div>
    </div>
  </div>

  <dl class="hud__stats">
    <div class="stat">
      <dt class="stat__label">Konto</dt>
      <dd class="stat__value gw-num">48.200 €</dd>
    </div>
    <div class="stat">
      <dt class="stat__label">Monats-Plus</dt>
      <dd class="stat__value stat__value--good gw-num">+3.100 €</dd>
    </div>
    <div class="stat">
      <dt class="stat__label">Aktionen</dt>
      <dd class="stat__value">
        <span class="ap" role="img" aria-label="2 von 3 Aktionspunkten frei">
          <i class="ap__dot is-full"></i><i class="ap__dot is-full"></i><i class="ap__dot"></i>
        </span>
      </dd>
    </div>
  </dl>

  <div class="hud__tools">
    <button type="button" class="icon-btn" data-action="open-modal" data-modal="glossary" aria-label="Klartext und Hilfe">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#help"></use></svg>
    </button>
    <button type="button" class="icon-btn" data-action="toggle-phone" aria-label="Telefon, 2 neue Nachrichten">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#phone"></use></svg>
      <span class="icon-btn__badge">2</span>
    </button>
    <button type="button" class="icon-btn" data-action="open-menu" aria-haspopup="menu" aria-label="Menü">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#more"></use></svg>
    </button>
    <button type="button" class="btn btn--primary" data-action="end-month">Monat beenden</button>
  </div>
</header>

<div class="quest-line" role="status">
  <span class="quest-line__tag">Kapitel 2 von 10</span>
  <span class="quest-line__text">Gewinne deine ersten 15 Kunden</span>
  <span class="quest-line__progress gw-num">8 / 15</span>
  <button type="button" class="link" data-action="story-jump" data-chapter="ch2-customers">Hinbringen</button>
</div>

<div class="play-layout">
  <nav class="side-nav" aria-label="Bereiche">
    <button type="button" class="side-nav__item" aria-current="page" data-action="open-view" data-view="tower">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#building"></use></svg> Zentrale
    </button>
    <button type="button" class="side-nav__item" data-action="open-view" data-view="costs">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#wallet"></use></svg> Finanzen
    </button>
    <button type="button" class="side-nav__item" data-action="quick-nav" data-room="people">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#users"></use></svg> Team
    </button>
    <hr class="side-nav__sep" />
    <button type="button" class="side-nav__item side-nav__item--life" data-action="open-view" data-view="privatelife">
      <svg class="icon" aria-hidden="true"><use href="./assets/icons.svg#home"></use></svg> Leben
    </button>
  </nav>
  <main class="play-main"><!-- renderTowerOverview(...) usw. --></main>
</div>
```

**Icon-Sprite** (`public/assets/icons.svg`, Auszug; die Pfade kannst du 1:1 aus Lucide kopieren)

```html
<svg xmlns="http://www.w3.org/2000/svg">
  <symbol id="help" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>
  </symbol>
  <!-- phone, more, building, wallet, users, home … -->
</svg>
```

**CSS**

```css
.hud {
  position: sticky; top: 0; z-index: 40;
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--gw-space-5);
  padding: var(--gw-space-2) var(--gw-space-4);
  background: var(--gw-hud); color: var(--gw-hud-ink);
}
.hud__company { display: flex; align-items: center; gap: var(--gw-space-3); }
.hud__avatar  { border-radius: 50%; object-fit: cover; }
.hud__name    { font-size: var(--gw-text-sm); font-weight: 700; }
.hud__date    { font-size: var(--gw-text-xs); color: var(--gw-hud-muted); }

.hud__stats         { display: flex; justify-content: center; gap: var(--gw-space-6); margin: 0; }
.stat               { display: grid; }
.stat__label        { font-size: var(--gw-text-xs); color: var(--gw-hud-muted); }
.stat__value        { margin: 0; font-size: var(--gw-text-lg); font-weight: 700; }
.stat__value--good  { color: var(--gw-hud-good); }
.stat__value--bad   { color: var(--gw-hud-bad); }

.ap               { display: inline-flex; gap: 4px; }
.ap__dot          { width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid var(--gw-gold); }
.ap__dot.is-full  { background: var(--gw-gold); }

.hud__tools { display: flex; align-items: center; gap: var(--gw-space-2); }
.icon       { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.75;
              stroke-linecap: round; stroke-linejoin: round; }
.icon-btn {
  position: relative; display: inline-grid; place-items: center; cursor: pointer;
  width: 36px; height: 36px; border-radius: var(--gw-radius-sm);
  border: 1px solid rgb(255 255 255 / .16); background: transparent; color: var(--gw-hud-ink);
}
.icon-btn:hover   { background: rgb(255 255 255 / .08); }
.icon-btn__badge {
  position: absolute; top: -4px; right: -4px; min-width: 16px; height: 16px; padding: 0 4px;
  border-radius: 8px; background: var(--gw-accent); color: var(--gw-accent-ink);
  font-size: 10px; font-weight: 700; line-height: 16px; text-align: center;
}

.quest-line {
  display: flex; align-items: center; gap: var(--gw-space-3);
  padding: 6px var(--gw-space-4);
  background: var(--gw-surface); border-bottom: 1px solid var(--gw-line);
  font-size: var(--gw-text-sm); color: var(--gw-ink-2);
}
.quest-line__tag      { font-size: var(--gw-text-xs); font-weight: 700; letter-spacing: .05em;
                        text-transform: uppercase; color: var(--gw-accent-text); }
.quest-line__text     { font-weight: 600; color: var(--gw-ink); }
.quest-line__progress { margin-left: auto; color: var(--gw-ink-3); }

.play-layout { display: grid; grid-template-columns: 200px 1fr; }
.side-nav {
  display: flex; flex-direction: column; gap: 2px; padding: var(--gw-space-3);
  background: var(--gw-surface); border-right: 1px solid var(--gw-line);
}
.side-nav__item {
  display: flex; align-items: center; gap: var(--gw-space-2); cursor: pointer;
  padding: 8px 10px; border: 0; border-radius: var(--gw-radius-sm); text-align: left;
  background: transparent; color: var(--gw-ink-2); font-size: var(--gw-text-sm); font-weight: 600;
}
.side-nav__item:hover                    { background: var(--gw-surface-sunk); color: var(--gw-ink); }
.side-nav__item[aria-current="page"]     { background: var(--gw-accent-soft); color: var(--gw-ink);
                                           box-shadow: inset 3px 0 0 var(--gw-accent); }
.side-nav__item--life[aria-current="page"] { box-shadow: inset 3px 0 0 var(--gw-life); }
.side-nav__sep { width: 100%; border: 0; border-top: 1px solid var(--gw-line); margin: var(--gw-space-2) 0; }

@media (max-width: 900px) {
  .hud          { grid-template-columns: 1fr auto; }
  .hud__stats   { grid-column: 1 / -1; order: 3; justify-content: space-between; }
  .play-layout  { grid-template-columns: 1fr; }
  .side-nav     { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--gw-line); }
  .side-nav__sep { display: none; }
}
```

**Tastenkürzel nur für Orte** (ersetzt `app.js:7752–7760`):

```js
const VIEW_SHORTCUTS = { 1: 'tower', 2: 'costs', 3: 'people', 4: 'privatelife' };

document.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  const view = VIEW_SHORTCUTS[e.key];
  if (view && ui.screen === 'play' && !ui.modal && isUnlocked(ui.game, view)) openView(view);
});
```

`openView` ist dabei der Code, der heute in `case 'open-view'` bzw. `case 'quick-nav'` steht, nur einmal als Funktion herausgezogen. Damit `isUnlocked` hier funktioniert, bekommt `UNLOCKS` aus Hebel 1 noch Einträge für `people` und `privatelife` (oder du gibst für unbekannte Ansichten einfach `true` zurück, wie oben schon eingebaut).

**Ergebnis:** aus 4–5 Leisten werden **eine HUD-Leiste plus eine Zielzeile**. Navigation enthält nur noch Orte, jede Information gibt es genau einmal, und aus 11 Utility-Buttons werden drei Icons plus Menü. Die KPI-Sidebar links (`app.js:1642–1727`) kann entfallen oder zu einer schmalen „Firmenakte“ im Finanz-Bereich werden.

### Beispiel C: Ruhige Raum- und Aktionskarte

**Vorher**: Raum-Kachel in der Zentrale (`app.js:1789–1803`) und Aktions-Panel im Marketing-Raum (`app.js:3555–3592`):

```html
<div role="button" tabindex="0" class="room-diorama-card quest-target" data-action="enter-room" data-room="studio">
  <img src="./assets/room_studio.jpg" class="room-card-img" style="object-position:50% 54%;" />
  <div class="room-card-sheen"></div>
  <span class="room-pill-tag" style="background:#e11d48;">🎤 Bühne &amp; Studio</span>
  <span class="quest-pin">🎯</span>
  <div class="room-card-footer">Live-Auftritt · <span class="gold">-3.000 €</span></div>
</div>

<h3>🎛️ Präzises Marketing-Steuerpult (0 AP · monatlich)</h3>
<div style="background:var(--surface-soft);padding:12px;border-radius:14px;margin-bottom:12px;"> …
  <button class="btn-soft" style="font-size:0.76rem;background:var(--brand-indigo);color:#fff;">🏷️ Preis-Leistung</button>
  <button class="btn-cta" style="margin-top:10px;padding:9px;">💾 Kanal-Mix &amp; Monatsbudget aktivieren</button>
```

Das Bild wird außerdem per `transform: scale(1.32)` (`main.css:947`) vergrößert, ein Drittel deiner schönen Dioramen ist also abgeschnitten.

**Nachher: Komponente** (`public/js/views/components/action-card.js`)

```js
import { esc } from '../../ui/dom.js';
import { formatEUR } from '../../prng.js';
import { describeFx } from '../../drama.js';

/**
 * Eine Aktion in einem Raum: Bild, Titel, kurze Beschreibung, Kosten, Wirkung, ein Button.
 * @param {{ id:string, roomId:string, title:string, text:string, cost:number, ap:number,
 *           fx:object, image:string, isGoal?:boolean }} action
 * @param {{ actionsLeft:number, cash:number }} g
 */
export function renderActionCard(action, g) {
  const noAp   = g.actionsLeft < action.ap;
  const noCash = g.cash < action.cost;
  const blocked = noAp || noCash;
  const reason  = noAp ? 'Keine Aktionspunkte mehr' : noCash ? 'Nicht genug Geld' : '';

  return `
  <article class="action-card ${action.isGoal ? 'action-card--goal' : ''}" aria-labelledby="act-${action.id}">
    <img class="action-card__img" src="${action.image}" alt="" loading="lazy" />
    <div class="action-card__body">
      <header class="action-card__head">
        <h3 id="act-${action.id}" class="action-card__title">${esc(action.title)}</h3>
        ${action.isGoal ? '<span class="tag tag--goal">Aktuelles Ziel</span>' : ''}
      </header>
      <p class="action-card__text">${esc(action.text)}</p>

      <ul class="effects" aria-label="Wirkung">
        ${describeFx(action.fx).map((f) => `<li class="effect effect--${f.good ? 'good' : 'bad'}">${esc(f.text)}</li>`).join('')}
      </ul>

      <footer class="action-card__foot">
        <span class="price gw-num">${formatEUR(-action.cost)}</span>
        <span class="price price--ap">${action.ap} AP</span>
        <button type="button" class="btn btn--primary" data-action="room-action"
                data-room="${action.roomId}" data-op="${action.id}" ${blocked ? 'disabled' : ''}>
          ${blocked ? reason : 'Ausführen'}
        </button>
      </footer>
    </div>
  </article>`;
}
```

Die Raum-Kachel in der Zentrale wird zum echten `<button>` mit derselben Optik (`.action-card` ohne Body-Text, nur Titel und eine Statuszeile). Damit entfällt auch das `role="button"` mit Extra-Tastatur-Handling.

**Nachher: CSS**

```css
.action-card {
  display: grid; grid-template-rows: auto 1fr; overflow: hidden;
  background: var(--gw-surface);
  border: 1px solid var(--gw-line); border-radius: var(--gw-radius-lg);
  box-shadow: var(--gw-shadow-1);
}
.action-card--goal { border: 2px solid var(--gw-gold); }
.action-card__img  { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }   /* kein scale(1.32) */
.action-card__body { display: grid; gap: var(--gw-space-3); padding: var(--gw-space-4); }
.action-card__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--gw-space-2); }
.action-card__title { margin: 0; font-size: var(--gw-text-lg); color: var(--gw-ink); }
.action-card__text  { margin: 0; font-size: var(--gw-text-sm); color: var(--gw-ink-2); }

.tag {
  padding: 2px 8px; border-radius: var(--gw-radius-sm);
  font-size: var(--gw-text-xs); font-weight: 700;
}
.tag--goal { background: #F7EBCB; color: var(--gw-warn); }

.effects       { display: flex; flex-wrap: wrap; gap: var(--gw-space-2); margin: 0; padding: 0; list-style: none; }
.effect        { font-size: var(--gw-text-xs); font-weight: 600; }
.effect--good  { color: var(--gw-good); }
.effect--bad   { color: var(--gw-bad); }
.effect + .effect::before { content: '·'; margin-right: var(--gw-space-2); color: var(--gw-ink-3); }

.action-card__foot {
  display: flex; align-items: center; gap: var(--gw-space-3);
  padding-top: var(--gw-space-3); border-top: 1px solid var(--gw-line);
}
.price      { font-size: var(--gw-text-sm); font-weight: 700; color: var(--gw-ink); }
.price--ap  { color: var(--gw-ink-3); font-weight: 600; }
.action-card__foot .btn { margin-left: auto; }
```

**Ergebnis:** Jede Aktion beantwortet in derselben Reihenfolge *Was ist das? → Was bringt es? → Was kostet es? → Machen.* Der Button erklärt selbst, warum er gesperrt ist, statt einen Fehler-Toast zu zeigen. Die Wirkung kommt aus deinem eigenen `describeFx` (`drama.js:555`), du musst also keine Logik neu schreiben.

---

## 5. Realistischer 3-Etappen-Fahrplan

### Etappe 1: Schnelle Wochenend-Wins (1–2 Tage)

| Aufgabe | Wo | Effekt |
|---|---|---|
| README umbauen: Play-Link und Screenshots nach oben, Installer eingeklappt nach unten, veraltete Hinweise raus (`pages.yml`, `.nojekyll`, ZIP, „12 Geschäftsmodelle“, Projektbaum) | `README.md` | Erster Eindruck auf GitHub |
| `--gw-*`-Tokens einfügen, alte Variablen als Aliase, Body-Verlauf und Titel-Verlauf raus, `theme-color` anpassen | `main.css:1–36, 142–152`, `public/index.html:11` | Sofort sichtbar anderer Look |
| „Weiterspielen“ im Startscreen ganz nach oben schieben | `app.js:914–923` | Rückkehrer finden sofort rein |
| Nova → Nora überall, „BitLife“ → „Lebensweg“ | siehe Abschnitt 3 | Konsistenz, keine fremde Marke |
| Filterzahlen berechnen statt hart kodieren | `app.js:1062–1065` | Kleiner Bug weg |
| `.gitattributes` mit LF-Zeilenenden (Datei unten) | Repo-Root | Tests auch unter Windows grün |
| Konfetti in die `prefers-reduced-motion`-Query aufnehmen | `main.css:2505` | Barrierefreiheit |

**Zum Windows-Detail bei den Tests:** Mit `core.autocrlf=true` (Standard bei Git für Windows) schlägt 1 von 31 Tests fehl, `tests/engine.test.mjs:1461`. Der Test sucht im Quelltext von `app.js` nach einem String mit `\n`, Git hat die Datei aber mit `\r\n` ausgecheckt. Auf einem LF-Checkout laufen alle 31 Tests durch. Die schnelle Lösung:

```gitattributes
# .gitattributes
* text=auto eol=lf
*.jpg binary
*.png binary
*.ico binary
```

Die nachhaltige Lösung steht in Etappe 3 (Verhalten testen statt Quelltext).

### Etappe 2: Onboarding & HUD (2–3 Wochenenden)

1. **Neuer Startscreen** nach Beispiel A. Default-Branche auf eine einsteigerfreundliche umstellen (statt `immo-bestand`), restliche Optionen in „Weitere Optionen“.
2. **Wizard in Klartext:** überall `labelPlain()` bzw. `lex()` für Fachbegriffe (`app.js:1038–1040`, `:1077`, `sector_profiles.js:131`).
3. **Freischaltungen** mit `unlocks.js` (Hebel 1), angebunden an die Kapitel des Roten Fadens.
4. **HUD** nach Beispiel B: eine Leiste, Navigation nur für Orte, Utilities ins Menü, AP und „Monat beenden“ jeweils nur einmal.
5. **Feedback-Pyramide** (Hebel 4): Monatsbericht-Karte statt Toast-Kette, Konfetti nur noch auf Stufe 3, relativer Screen-Shake.
6. **Emoji-Diät** und SVG-Sprite: zuerst HUD und Startscreen, der Rest folgt nebenbei.

Ein guter Test nach Etappe 2: Lass jemanden aus dem Kurs, der GründerWerk noch nie gesehen hat, ohne Erklärung spielen und schau 3 Minuten nur zu. Wo zögert die Person, wo klickt sie daneben? Das ist wertvoller als jede Checkliste.

### Etappe 3: `app.js` entspannt aufteilen (laufend, z. B. ein Modul pro Abend)

`app.js` hat 7.760 Zeilen. Davon sind rund **2.500 Zeilen ein einziger `switch`** mit 246 `case`s im Click-Listener (`app.js:5219–7727`) und rund **1.100 Zeilen `renderOverlays`** mit allen Modals (`app.js:3950–5050`). Dazu kommen **1.157 Inline-Styles** (1.434 in ganz `public/js`). Das ist kein Grund zur Panik, denn alles funktioniert. Es lässt sich aber gut schrittweise zerlegen, ohne dass das Spiel jemals kaputt ist.

**Zielstruktur** (kein Framework, nur Ordner):

```text
public/js/
├── app.js                 # nur noch: Imports, Start, globale Listener (~150 Zeilen)
├── ui/
│   ├── state.js           # das `ui`-Objekt (heute app.js:368–469)
│   ├── dom.js             # esc, showToast, spawnFloatText, celebrate (heute app.js:729–760, 1413–1426)
│   ├── render.js          # render/renderInner (heute app.js:5052–5128)
│   └── keyboard.js        # Tastenkürzel (heute app.js:7729–7760)
├── views/
│   ├── start.js  ideas.js  workshop.js  bank-result.js
│   ├── hud.js             # renderTopGameBar + renderEngagementStrip
│   ├── tower.js  costs.js  private-life.js  job.js  penthouse.js  realestate.js  room-detail.js
│   └── components/        # action-card.js, stat.js, …
├── modals/                # ein Modul pro Modal + modals/index.js als Registry
├── actions/               # registry.js + ein Modul pro Bereich (team.js, finance.js, …)
├── services/              # save.js, updates.js, multiplayer.js, leaderboard.js
└── (Engine-Module wie bisher, nach Feature benannt)
```

**Schritt 1: Action-Registry statt Riesen-`switch`.** Das Muster `const res = X(ui.game, …); playTone(res.ok ? 'win' : 'warn'); if (res.confetti) spawnConfetti(); if (res.message) showToast(res.message); saveGame(); render();` steht **49-mal** fast wortgleich in `app.js` (z. B. Z. 5397–5425). Das lässt sich in einen Helfer packen:

```js
// public/js/ui/run-engine-action.js
import { ui } from './state.js';
import { playTone } from '../audio.js';
import { showToast, celebrate } from './dom.js';
import { saveGame } from '../services/save.js';
import { render } from './render.js';

export function runEngineAction(fn, ...args) {
  if (!ui.game) return null;
  const res = fn(ui.game, ...args);
  playTone(res.ok ? 'win' : 'warn');
  if (res.confetti) celebrate(2);      // Stufe 2 der Feedback-Pyramide statt Konfetti
  if (res.message) showToast(res.message);
  saveGame();
  render();
  return res;
}
```

```js
// public/js/actions/registry.js
const handlers = new Map();
export const registerActions = (map) => Object.entries(map).forEach(([k, fn]) => handlers.set(k, fn));
export const getAction = (name) => handlers.get(name);
```

```js
// public/js/actions/growth.js – genau deine bestehenden Engine-Aufrufe
import { registerActions } from './registry.js';
import { runEngineAction } from '../ui/run-engine-action.js';
import { searchForInvestors, developApUpgrade, runAutomationApSprint, hireApplicant } from '../engine.js';

registerActions({
  'search-investor': ({ el }) => runEngineAction(searchForInvestors, el.dataset.profile),
  'dev-ap-tier':     () => runEngineAction(developApUpgrade),
  'dev-ap-sprint':   () => runEngineAction(runAutomationApSprint),
  'hire-applicant':  ({ el }) => runEngineAction(hireApplicant, el.dataset.id),
});
```

```js
// public/js/app.js – der Listener schrumpft auf wenige Zeilen
import './actions/growth.js';   // registriert sich selbst
import { getAction } from './actions/registry.js';

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const handler = getAction(el.dataset.action);
  if (!handler) return legacyClickSwitch(e, el);   // der alte switch, der Stück für Stück schrumpft
  try {
    await handler({ el, ui });
  } catch (err) {
    reportActionCrash(el.dataset.action, err);     // dein bestehender CrashGuard-Code aus dem catch-Block
  }
});
```

Der Trick ist der `legacyClickSwitch`-Fallback: Du kannst **einen `case` nach dem anderen** umziehen, und das Spiel läuft nach jedem einzelnen Commit weiter.

**Schritt 2: Views als reine Funktionen.** Jede View bekommt alles, was sie braucht, als Parameter (`renderStartScreen({ saved, setup })`) und gibt einen String zurück. Dadurch werden Views **ohne Browser testbar**, genau wie deine Engine:

```js
// tests/views.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderStartScreen } from '../public/js/views/start.js';

test('Startscreen zeigt „Weiterspielen“ nur mit Spielstand', () => {
  const setup = { founderName: 'Alex', ideaId: 'gaming-studio' };
  assert.ok(!renderStartScreen({ saved: null, setup }).includes('Weiterspielen'));
  assert.ok(renderStartScreen({ saved: { companyName: 'Test GmbH', month: 3, cash: 1000 }, setup }).includes('Weiterspielen'));
});
```

Damit kannst du auch die beiden Quelltext-Tests ersetzen (`tests/engine.test.mjs:1460–1461` und `:1547–1548`). Sie prüfen, ob ein bestimmter Code-Text existiert, und brechen schon bei Zeilenumbrüchen oder Umformatierungen. Besser ist es, das Verhalten zu prüfen, z. B. „der Privatleben-Tab rendert mit einem leeren Spielstand, ohne zu werfen“.

**Schritt 3: Modals per Registry.** Gleiches Prinzip für `renderOverlays`: `modals/index.js` exportiert `{ rivals: renderRivalsModal, dynasty: renderDynastyModal, … }`, und `renderOverlays` wird zu `MODALS[ui.modal]?.(ui.game, ui) ?? ''`.

**Schritt 4: Inline-Styles in Klassen überführen.** Die häufigsten Muster in `app.js` (gezählt):

| Inline-Style (Anzahl) | Ersatz |
|---|---|
| `style="color:var(--emerald);"` (28) | `.text-good` |
| `style="border-color:#059669;color:#047857;"` (21), `…#d97706;color:#92400e;` (10), `…var(--brand-indigo)…` (11) | einheitlich `.btn btn--secondary` statt sechs Farbvarianten |
| `style="margin:0;"` (20), `style="margin-top:0;"` (13) | Abstände macht die Komponente: `.card > :first-child { margin-top: 0 }` |
| `style="color:var(--coral);"` (16) | `.text-bad` |
| `style="color:var(--brand-indigo);"` (15) | `.text-accent` |
| `style="display:flex;justify-content:space-between;align-items:center;gap:8px;"` (10) | `.row-between` |
| `style="display:flex;flex-direction:column;gap:8px;"` (10) | `.stack` |
| `style="font-size:0.75rem;color:var(--text-muted);"` (9) + `0.74rem` (8) | `.text-hint` |
| `` style="${active ? 'background:var(--brand-indigo);color:#fff;' : ''}" `` (Filter, Tabs) | `aria-pressed="${active}"` + `.chip[aria-pressed="true"] { … }` |

Ganz nebenbei verschwinden dann auch die 66 `!important` im CSS, die vor allem nötig waren, um Inline-Farben im Dark Mode zu überstimmen (`main.css:2667–2691`).

Als Motivation hilft ein kleiner Zähler, den du nach jeder Session laufen lässt:

```js
// bin/count-inline-styles.mjs  →  "lint:styles": "node bin/count-inline-styles.mjs"
import { readdir, readFile } from 'node:fs/promises';

const dir = new URL('../public/js/', import.meta.url);
let total = 0;
for (const file of await readdir(dir)) {
  if (!file.endsWith('.js')) continue;
  const n = ((await readFile(new URL(file, dir), 'utf8')).match(/style="/g) || []).length;
  if (n) console.log(String(n).padStart(5), file);
  total += n;
}
console.log(String(total).padStart(5), 'gesamt');
```

**Schritt 5: Kleine Profi-Details**

- **Zufall in v22 deterministisch machen.** `v22_onboarding_rivals.js` nutzt `Math.random()` (Z. 456, 565, 566, 569), damit sind Rivalen-Kämpfe die einzige Stelle, an der Gruppen-Challenges mit gleichem Seed unterschiedlich ausgehen. Lösung: `nextRandom(g)` verwenden. Am saubersten verschiebst du `nextRandom` aus `engine.js:173` nach `prng.js`, es braucht ja nur `createRng`. Dann können alle Module es ohne Kreis-Import nutzen.
- **Cache-Buster vereinheitlichen.** Browser identifizieren ES-Module über die *komplette URL*. `app.js` importiert z. B. `./v22_onboarding_rivals.js?v=22.0.0`, `engine.js:59` aber `./v22_onboarding_rivals.js`. Das sind für den Browser **zwei verschiedene Module**, die doppelt geladen und doppelt ausgeführt werden. Dasselbe gilt für `avatars.js`, `bitlife_pack.js`, `legal_and_tax.js`, `v18_realism.js` und `v19_features.js`. Im Moment ist das harmlos, weil diese Module keinen veränderlichen Zustand halten. Sobald eins einen Cache oder Zähler bekommt, suchst du aber einen Geister-Bug. Lösung: entweder alle Imports mit `?v=` oder (einfacher) keiner und das Caching dem Service Worker überlassen, der für JS ohnehin schon `no-store` nutzt.
- **Typ-Hilfe ohne Build-Schritt.** `// @ts-check` oben in eine Datei plus JSDoc-Kommentare (wie in Beispiel C) bringt dir in VS Code Autovervollständigung und Fehlerhinweise, ganz ohne TypeScript-Compiler.
- **CI mit Badge.** Eine GitHub Action, die bei jedem Push `npm test` ausführt, kostet 15 Zeilen YAML und zeigt jedem Reviewer sofort: *Dieses Projekt wird getestet.* Gleichzeitig kannst du die in der README erwähnte `pages.yml` wirklich anlegen.

**Für die Bewerbungsmappe:** Ein Abschnitt „Architektur & was ich gelernt habe“ in der README (Engine ↔ Views ↔ Actions, deterministischer PRNG, Tests, Refactoring von 7.700 Zeilen in Module) ist für Ausbilder und Personaler Gold wert. Er zeigt genau das, was sie bei Fachinformatikern sehen wollen: dass du Code nicht nur schreiben, sondern auch strukturieren und verbessern kannst.

---

## Anhang: Befundliste mit Belegen

| # | Befund | Beleg |
|---|---|---|
| 1 | ~22 klickbare Elemente und 34 Emojis auf dem Startscreen | `app.js:834–1022` |
| 2 | „Drei Schritte“ angekündigt, tatsächlich 5 Abschnitte + 2 Toggles | `app.js:929–996` |
| 3 | „Weiterspielen“ ganz unten | `app.js:914–923` |
| 4 | Wochen-Challenge doppelt, Bestenliste doppelt | `app.js:903`, `:1000`, `:884`, `:1014` |
| 5 | Fachjargon auf Screen 1 und im Wizard | `app.js:857–859`, `:1038–1040`, `:1077`; `sector_profiles.js:131`; `data.js:114` |
| 6 | Default-Branche ist die jargonlastigste | `app.js:385` (`STARTUP_IDEAS[0]` = `immo-bestand`) |
| 7 | Filterzahlen hart kodiert (3/4/5 statt 3/9/7) | `app.js:1063–1065` |
| 8 | 4–5 gestapelte Leisten im Spiel | `app.js:1274–1317`, `:1321–1411`, `:5121` |
| 9 | 11 Utility-Buttons in der Topbar | `app.js:1300–1314` |
| 10 | Views und Modals in derselben Hauptnavigation | `app.js:1292–1298` |
| 11 | Tastenkürzel 1–4 klicken blind den n-ten Tab | `app.js:7752–7760` |
| 12 | „Monat abschließen“ 2×, AP 3×, Rivalen 2× | `app.js:1752`, `lifecycle_views.js:65–67`; `app.js:1731`, `lifecycle_views.js:55`; `app.js:1251`, `:1295` |
| 13 | Monatswechsel: Float-Texte, bis zu 6× Konfetti, Toast-Kette | `app.js:1428–1489`, `:6747–6766`, `:729–738` |
| 14 | Screen-Shake mit absolutem Schwellwert | `app.js:1434` |
| 15 | Konfetti ignoriert `prefers-reduced-motion` | `main.css:1428`, `:2505` |
| 16 | 13 parallele Werte, ~10 parallele Ziel-Systeme, 2 Rivalen-Systeme | `engagement.js:14, 68`; `v22_onboarding_rivals.js:95, 307`; `drama.js:373`; `expansions.js:54`; `app.js:1736, 1745` |
| 17 | Pastell-Verlauf, Indigo, Regenbogen-Titel, Glas-Pills | `main.css:1–18, 32, 142–152, 173` |
| 18 | 135 Hex-Farben im CSS, 457 Hex-Werte inline, 114 Schriftgrößen, 41 Radien | `main.css`, `app.js` |
| 19 | 1.157 Inline-Styles in `app.js` (1.434 in `public/js`) | `app.js` |
| 20 | Nova/Nora-Drift | `README.md:78, 81, 123`; `app.js:410`; `lifecycle_views.js:43–48`; `avatars.js:10` |
| 21 | Versionsnamen in Modulen und CSS-Abschnitten | `public/js/v18_realism.js`, `v19_features.js`, `v22_onboarding_rivals.js`; `main.css:2483–2892` |
| 22 | Fremder Spielname „BitLife“ in der UI | `app.js:1877`; `changelog.js:28, 59, 62` |
| 23 | Lokaler Rechnerpfad im Code | `app.js:462` |
| 24 | Pipe-to-Shell-Installer ganz oben in der README | `README.md:9–21` |
| 25 | README verweist auf nicht vorhandene Dateien, veraltete Zahlen | `README.md:54, 96, 101, 105–143` |
| 26 | Click-`switch` mit 246 `case`s (~2.500 Zeilen), 49× gleiches Boilerplate | `app.js:5219–7727` |
| 27 | `renderOverlays` ~1.100 Zeilen | `app.js:3950–5050` |
| 28 | `Math.random()` statt Seed-PRNG in v22 | `v22_onboarding_rivals.js:456, 565, 566, 569` |
| 29 | Module mit und ohne `?v=` importiert, dadurch doppelt geladen | `app.js:165` vs. `smartphone_views.js`; `app.js` vs. `engine.js:57–59`, `engagement.js:11–12` |
| 30 | Quelltext-Tests, unter Windows (CRLF) 1 Fehlschlag | `tests/engine.test.mjs:1460–1461`, `:1547–1548` |
| 31 | Erstbesucher sehen zuerst das Changelog-Modal statt des Spiels | `app.js:681–685`, `changelog.js:154–160` |
| 32 | „1-Klick-Schnellstart“ gründet nicht und führt deshalb direkt in den Rechtsform-/Notar-Dialog | `app.js:890`, `:7120–7124` |
| 33 | Wochen-Karte zeigt die Challenge aus `getWeeklyChallenge()`, der Klick startet aber die feste `WEEKLY_CHALLENGE`; der zweite `case` ist toter Code | `app.js:901–910`, `:5265–5274` vs. `:7011–7034`; `data.js:1528` |

---

## Demo-Branch `ux-vorschlag-demo`

Damit du nicht nur lesen musst: Startscreen (Beispiel A) und Farbpalette (Abschnitt 3) gibt es als lauffähigen Vorschlag auf einem lokalen Branch. Er ist nicht gepusht und als `audit/ux-vorschlag-demo.patch` beigelegt.

**Ausprobieren**

```bash
git checkout -b ux-vorschlag-demo
git am audit/ux-vorschlag-demo.patch
npm start
```

**Was drin ist** (ein Commit, 10 Dateien)

| Bereich | Änderung | Wo |
|---|---|---|
| Startscreen | „Weiterspielen“ oben, 3 Branchen-Kacheln, Name + Firmenname, „Weitere Optionen“, ein Hauptbutton, Links statt bunter Buttons; keine Inline-Styles, keine Emojis | `app.js` → `renderStartScreen()`, `renderStartMoreOptions()` |
| Neue Aktion | `toggle-more-options` mit `ui.showMoreOptions` | `app.js`, neben `toggle-group-box` |
| Standardwerte | `mode: 'casual'` und `ideaId: 'gaming-studio'`: neues Spiel in 2 Klicks, ohne Werkstatt und ohne Notar-Dialog | `app.js`, `ui.setup` |
| Changelog | nur noch für Wiederkehrende | `app.js` (Load-Handler), `changelog.js` → `isReturningVisitor()` |
| Palette | `--gw-*`-Tokens, alte Variablen als Aliase, Dark Mode über dieselben Tokens | `main.css` → `:root`, `body.dark-mode` |
| HUD | Spielleiste tannengrün, Kontostand in Gold, Plus/Minus in hellem Grün/Rot | `main.css` → `.modern-topbar`, `.seg-btn`, `.util-btn` |
| Inline-Farben | Indigo/Violett/Pink/Slate per Farbtabelle auf die Palette gemappt | `main.css`, `app.js`, `lifecycle_views.js`, `smartphone_views.js`, `dynasty.js`, `masterplan.js` |
| Theme-Farbe | `#2f4a43` statt `#5546f2` | `public/index.html`, `manifest.webmanifest`, `index.html` |

**Ehrlich dazu:** Das Farb-Mapping über eine Tabelle ist eine Demo-Abkürzung, damit das ganze Spiel sofort stimmig aussieht. Nachhaltig ist Schritt 4 aus Etappe 3: Inline-Styles in Klassen überführen, dann reicht künftig eine Änderung in `:root`. Figuren (`avatars.js`), Szenen (`scenes.js`) und die Raumfarben in `data.js` habe ich bewusst nicht angefasst, weil das Inhalt ist und keine Bedienoberfläche.

**Geprüft:** `npm test` mit 31/31 grün (auf einem Checkout mit LF-Zeilenenden, siehe Befund 30). Im Browser durchgeklickt: neues Spiel, Weiterspielen, alle 25 Branchen, Werkstatt-Modus, Lebensweg ab 14, Wochen-Meisterschaft, Dunkles Design und Handybreite, ohne Konsolenfehler.

**Vorher/Nachher-Bilder** liegen in `audit/screenshots/` (1440 × 900 bzw. 390 × 844, Schritte siehe Dateiname):

| Vorher | Nachher |
|---|---|
| `vorher-1-startscreen-erstbesuch.png` | `nachher-1-startscreen-erstbesuch.png` |
| `vorher-2-branchenauswahl.png` | `nachher-2-branchenauswahl.png` |
| `vorher-3-spiel-zentrale.png` | `nachher-3-spiel-zentrale.png` |
| `vorher-4-startscreen-mit-spielstand.png` | `nachher-4-startscreen-mit-spielstand.png` |
| `vorher-5-startscreen-mobil.png` | `nachher-5-startscreen-mobil.png` |
| – | `nachher-6-weitere-optionen.png` |

Zum Teilen im Chat gibt es zwei Bilder mit Vorher und Nachher nebeneinander: `vergleich-startscreen.png` und `vergleich-spiel-zentrale.png`.

---

*Viel Spaß beim Umbauen, und sag Bescheid, wenn du bei einem der Schritte einen zweiten Blick oder eine Pair-Session möchtest.*
