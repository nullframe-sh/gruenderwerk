# GründerWerk

**[Im Browser spielen](https://nullframe-sh.github.io/gruenderwerk/)** öffnet die aktuelle Kontor-Version ohne Installation.

Gründe ein Unternehmen, finde erste Kunden und entscheide, wann du dir Verstärkung leisten kannst. Im Monatsbericht siehst du, was sich in der Kasse geändert hat. Zur Firma gehören auch Immobilien, Steuern und dein privater Haushalt.

Der GründerWerk-Index multipliziert dein persönliches Gesamtvermögen mit dem Gemeinwohl-Faktor.

Alle Neuerungen, Umbauten und Begründungen gegenüber Original v22.0.0 stehen im [CHANGELOG.md](CHANGELOG.md).

## Vorher gegen Nachher (Original v22.0.0 vs. Kontor-Überarbeitung)

| Bereich | Original v22.0.0 | Aktueller Kontor-Stand |
| :--- | :---: | :---: |
| **Startscreen** | ![Original Startscreen](docs/screenshots/vorher-start.jpg) | ![Kontor Startscreen](docs/screenshots/nachher-start.jpg) |
| **Zentrale & Einweisung** | ![Original Zentrale](docs/screenshots/vorher-zentrale.jpg) | ![Kontor Zentrale mit Nora-Wegweiser und Live-Ticker](docs/screenshots/nachher-zentrale.jpg) |
| **Produktentwicklung** | ![Original Produktentwicklung](docs/screenshots/vorher-produkt.jpg) | ![Kontor Produktentwicklung realistisch](docs/screenshots/nachher-produkt.jpg) |
| **Assistentin Nora** | ![Original Nora](docs/screenshots/vorher-nora.jpg) | ![Kontor Nora Auswahloberfläche](docs/screenshots/nachher-nora.jpg) |
| **Ausgaben & 3-M.-Prognose** | ![Original Ausgaben](docs/screenshots/vorher-ausgaben.jpg) | ![Kontor Ausgaben mit 3-Monats-Verlauf](docs/screenshots/nachher-ausgaben.jpg) |

**Abend-Kontor (Dunkelmodus) & HUD-Kassen-Popover:**

![Abend-Kontor Dunkelmodus mit HUD-Kassen-Popover](docs/screenshots/nachher-dunkelmodus.jpg)

## Lokalen Stand im Browser starten

Im Projektordner mit vorhandenem Node.js ab Version 18 ausführen.

```bash
node server.mjs
```

Öffne anschließend die im Terminal angezeigte Adresse. Standardmäßig ist das [localhost:4173](http://localhost:4173/).

## Desktop-Version installieren

Der Installer richtet Node.js, Git und die Desktop-Verknüpfung ein.

### ⚡ All-in-One-Befehl pro Betriebssystem (Empfohlen)

| System | 1-Zeilen-Befehl im Terminal / PowerShell (installiert Node.js, Git & GründerWerk) |
| :--- | :--- |
| **🪟 Windows (PowerShell)** | `irm https://raw.githubusercontent.com/nullframe-sh/gruenderwerk/main/install-windows.ps1 \| iex` |
| **🍎 macOS (Terminal)** | `curl -fsSL https://raw.githubusercontent.com/nullframe-sh/gruenderwerk/main/install-unix.sh \| bash` |
| **🐧 Linux (Terminal)** | `curl -fsSL https://raw.githubusercontent.com/nullframe-sh/gruenderwerk/main/install-unix.sh \| bash` |

**Was dabei automatisch passiert (alle Betriebssysteme):**
- 📦 **Node.js (18+ LTS) & Git automatisch mitinstalliert:**
  - **🪟 Windows (x64 & ARM64):** Installiert fehlendes/veraltetes Node.js LTS & Git automatisch über `winget` → Fallback `choco` → Fallback **direkter offizieller MSI-/EXE-Download** (funktioniert auch ohne `winget`!). Nutzt `npm.cmd` (keine PowerShell-ExecutionPolicy-Sperren) und erstellt das Desktop-Icon **`GründerWerk`**.
  - **🍎 macOS (Apple Silicon & Intel):** Installiert Node.js LTS & Git über `brew` oder **direkt ohne Homebrew/Root** nach `~/.local/nodejs` + Xcode Command Line Tools, richtet einen EACCES-freien `npm`-Pfad ein und erstellt die native **`GründerWerk.app`** auf dem Schreibtisch.
  - **🐧 Linux (Ubuntu/Debian/Fedora/Arch/openSUSE/Alpine):** Installiert aktuelles Node.js LTS (inkl. `npm`) direkt nach `~/.local/nodejs` (vermeidet veraltete `apt`-Versionen & `EACCES`-Fehler) sowie Git via Paketmanager und erstellt Desktop- & App-Menü-Icon (`~/Desktop` & `~/Schreibtisch`).
- 📂 **Bei ZIP-Download:** Einfach **`start-app.bat`** (Windows) bzw. **`start-app.sh`** (macOS/Linux) starten — falls Node.js & Git fehlen, werden sie automatisch nachinstalliert!

Danach einfach **Doppelklick auf das Desktop-App-Icon** oder im Terminal **`gruenderwerk`** (Windows PowerShell: **`gruenderwerk.cmd`**) eingeben!

### 📦 Alternativ: Direkt per `npm` (funktioniert auch ohne Git!)
Falls Node.js 18+ bereits installiert ist:
```powershell
# Windows PowerShell:
npm.cmd install -g https://github.com/nullframe-sh/gruenderwerk/archive/refs/heads/main.tar.gz --force

# macOS / Linux:
npm install -g https://github.com/nullframe-sh/gruenderwerk/archive/refs/heads/main.tar.gz --force
```

### 🔄 Updates installieren
- **Direkt im Spiel:** Klicke oben auf **„🔄 Updates prüfen“** → **„⚡ Jetzt automatisch aktualisieren“**.
- **Oder im Terminal:** `gruenderwerk update` (Windows PowerShell: `gruenderwerk.cmd update`) bzw. erneut den All-in-One-Befehl ausführen.
*(Deinstallieren jederzeit mit: `npm uninstall -g gruenderwerk-simulation`)*

### 📲 Im Browser als Offline-App installieren (PWA)
Öffne das Spiel (lokal oder über GitHub Pages) in **Chrome** oder **Edge** und klicke auf **„📲 GründerWerk als Desktop-App installieren“** auf dem Startbildschirm. Das Spiel erscheint danach im Startmenü/Dock und läuft dank Service Worker (`sw.js`) auch offline.

---

## ✨ Hauptfunktionen

### 25 Branchen

Das Spiel reicht vom Indie-Gaming-Studio und der KI-Prozess-Suite über Spedition und Landwirtschaft bis zur Bestands-Immobilienfirma. Räume, Fachrollen und Marktgeschehen richten sich nach der gewählten Branche.

### 🏗️ Realistischer Immobilien-Unternehmensbereich (`🏘️ Portfolio & Bau`)
- **Ankaufs-Exposés & Due Diligence:** Baugutachten (-2.800 €) zur Aufdeckung versteckter Mängel, Kaufpreis- & Makler-Verhandlung, Kaufnebenkosten (GrESt nach Bundesland, Notar, Makler bzw. 0 % Off-Market) und 3 Bank-Finanzierungsstrukturen (30 % / 20 % / 10 % EK, Zins & Tilgung).
- **Aktives Bestands-Management je Haus:** Kaltmiete im Rahmen des Mietspiegels, Leerstandsvermietung, energetische **GEG-/KfW-Sanierung** (`G` → `B`/`A+` inkl. KfW-Zuschuss), **Dachgeschoss-Nachverdichtung** (+neue Wohneinheiten), **4-%-Restnutzungsdauer-AfA-Gutachten** und steuerfreie **Nachbeleihung (72 % LTV)**.
- **5-Phasen-Bauträger-Projektentwicklung:** *1. Grundstück & Baugrundgutachten → 2. Bauantrag (§ 34 / Bürgerdialog) → 3. MaBV-Vorvertrieb (30 %-Hürde) → 4. Rohbau (GU-Festpreis vs. Einzelvergabe) → 5. Abnahme & Verwertung* (WEG-Einzelverkauf, Global-Exit oder Eigenbestand mit **5 % § 7b Neubau-AfA**).

### 🧾 Realistisches Steuer- & Gesellschaftsrecht
- Rechtsformen **UG**, **GmbH**, **vermögensverwaltende GmbH (vvGmbH · 0 % Gewerbesteuer nach § 9 Nr. 1 GewStG)** und **Holding + Objekt-GmbH (95 % steuerfreie Share-Deal-Exits nach § 8b KStG)** inklusive Überwachung der **3-Objekt-Grenze**.
- Gebäude- & Hardware-**AfA**, **Verlustvortrag**, verbrauchbarer **Investitionsabzugsbetrag (IAB § 7g)**, **25 % Forschungszulage**, lokale Gewerbesteuer-Hebesätze und wählbare Steuerkanzlei-Stufen.

### 💸 Interaktives Monatskosten-Cockpit & AP-Entwicklung
- **Centgenaue Aufschlüsselung** aller laufenden Ausgaben (Personal inkl. 20 % AG-Abgaben, Basis-Fixkosten, variable Stück-/Objektkosten, Büro & Betrieb, Marketing, Kapitaldienst, Steuern & ESG) mit direkter Anpassung im Cockpit (Stundenumfang, Entlassung, Energiespar-Upgrades, Untervermietung, Tilgung).
- **F&E-Entwicklungsbaum:** Dauerhafte Kostensenkung (*Overhead-Verschlankung*, *Stückkosten-Optimierung*) sowie **zusätzliche Aktionspunkte (AP)** durch Prozess-/KI-Automatisierung (bis zu +3 dauerhafte Zusatz-AP/Monat + Automatisierungs-Sprints).

### 🤝 Team, positionsabhängige Weiterbildungen & Mitarbeiter-Ideenschmiede
- Individuelle Personalakten (Name, Titel, Abteilung, Präsenz/Hybrid/Remote/4-Tage-Woche, 100 %/80 %/60 %, Zielvereinbarung, 1-on-1 Coaching, Prämien, ESOP-Beteiligung, Beförderung bis C-Level).
- **Rollen- & positionsabhängige Weiterbildungen** (z. B. HOAI/VOB-Bauleitung, § 26a WEG-Verwalter, dena-Energieberater, Cloud-Architektur, Junior-Bootcamp, Executive-MBA).
- **Eigene Mitarbeiter-Ideen:** Mitarbeitende entwickeln Produkt-Features, gründen **Tochterfirmen (Spin-offs mit 45 % Holding-Anteil & monatlicher Gewinnabführung)** aus oder liefern lizenzierbare Schwester-Firmenideen.

### Investoren, Marketing, Hauptberuf, Privatleben und Assistentin Nora
- **Investoren:** Unaufgeforderte Anfragen treffen maximal **1× pro Jahr** ein; zusätzlich aktive Suche nach Business Angel, Wachstums-VC, Family Office oder **Stiller Beteiligung / Mezzanine (0 % Anteilsabgabe)**.
- **Angestelltenverhältnis & Privatleben:** Start neben dem Hauptberuf (Chef-Genehmigung, Teilzeit-Brücke, Abfindung, Gründungszuschuss), Wohnen (Miete/Eigenheim), Beziehung & Hochzeit (**Ehegattensplitting**), Kinder & Kindergeld sowie **0,25-%-Elektro-Dienstwagen**.
- **Assistentin Nora:** Empfehlungen, ein kostenloser Direktauftrag pro Monat und fünf abschaltbare Automatiken.

---

## 🧪 Automatisierte Tests ausführen
```bash
npm test
```

---

## 🌐 Hosting auf GitHub Pages (sofort spielbar ohne Backend)

Alle Asset-Pfade im Ordner `public/` sind vollständig relativ (`./styles/main.css`, `./js/app.js`, `./assets/...`). Dank der Root-`index.html` und `.nojekyll` funktioniert das Spiel direkt mit der Standard-Einstellung von GitHub Pages (inkl. `localStorage`-Fallback für Spielstand & Bestenliste):

1. Entpacke `gruenderwerk-github.zip` und lade alle Dateien/Ordner in dein GitHub-Repository hoch (wichtig: den **Inhalt** des ZIPs ins Root deines Repos, nicht die `.zip`-Datei selbst!).
2. Gehe im Repository auf **Settings → Pages**.
3. Wähle unter **Build and deployment → Source**: **Deploy from a branch**, dann Branch **`main`** (bzw. `master`) und Ordner **`/ (root)`** → **Save**.
4. Nach ca. 1 bis 2 Minuten ist das Spiel direkt unter https://nullframe-sh.github.io/gruenderwerk/ (oder direkt unter https://nullframe-sh.github.io/gruenderwerk/public/) spielbar!

*(Alternativ kannst du unter **Settings → Pages → Source** auch **GitHub Actions** auswählen — der enthaltene Workflow `.github/workflows/pages.yml` veröffentlicht `public/` automatisch.)*

---

## 📁 Projektstruktur

```text
├── bin/
│   └── gruenderwerk.mjs            # Desktop-App-Launcher & globaler CLI-Befehl
├── public/
│   ├── index.html                  # Einstiegspunkt
│   ├── manifest.webmanifest        # PWA-App-Manifest (Installierbarkeit)
│   ├── sw.js                       # Offline-Service-Worker
│   ├── styles/main.css             # Responsive UI & 3D-Diorama-Styling
│   ├── assets/                     # 3D-Raum-, Charakter- & App-Icons
│   └── js/
│       ├── app.js                  # UI-Renderer, Views & Interaktion
│       ├── engine.js               # Zentrale Simulations- & Monats-Engine
│       ├── data.js                 # Geschäftsmodelle, Räume, Steuern, Glossar
│       ├── realestate_company.js   # Objektmarkt, Finanzierung & 5-Phasen-Bauträger
│       ├── sector_profiles.js      # Branchen-Werkstätten, Raum- & Rollenprofile
│       ├── operations_and_growth.js# Investorensuche, Weiterbildungen, Ideen & AP-F&E
│       ├── life_and_proptech.js    # Hauptberuf, Privatleben, Marketing und Nora
│       ├── scenes.js               # Dynamische SVG-Szenen (Hausbestand, Privat, Job)
│       ├── avatars.js              # Prozedurale 3D-SVG-Avatare
│       ├── charts.js               # Cap-Table-Kreisdiagramm & Verlaufskurve
│       ├── audio.js                # Web-Audio-Soundeffekte
│       └── prng.js                 # Deterministischer Zufallsgenerator & Formatierung
├── tests/
│   └── engine.test.mjs             # Automatisierte Unit- & Regressions-Tests
├── .github/workflows/pages.yml     # Automatisches GitHub-Pages-Deployment
├── index.html                      # Root-Weiterleitung für GitHub Pages
├── install-windows.ps1             # Windows-Installer inkl. Desktop-Verknüpfung
├── install-unix.sh                 # macOS- & Linux-Installer
├── start-app.bat                   # Windows 1-Klick-App-Starter
├── server.mjs                      # Minimaler Node.js HTTP- & Bestenlisten-Server
├── package.json
├── .gitignore
├── .nojekyll
└── LICENSE
```

---

## 📄 Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE).
