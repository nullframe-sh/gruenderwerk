// v22.0: Einsteiger-/Fokus-Modus, Klartext ohne Finanzchinesisch, Roter Faden (10 Kapitel),
// Optionales interaktives Tutorial, Nora-Steuer-Autopilot & ⚔️ Rivalen (Attack & Defend) + Gilden-Allianz
import { formatEUR, formatNumber, nextRandom } from './prng.js';

export const FINANCE_GLOSSARY = [
  {
    term: 'Cashflow',
    plain: 'Monats-Plus / Minus',
    desc: 'So viel Geld bleibt am Monatsende nach allen Ausgaben wirklich auf deinem Firmenkonto übrig (oder geht weg).'
  },
  {
    term: 'Umsatz',
    plain: 'Einnahmen',
    desc: 'Alles Geld, das deine Kunden im Monat bei dir bezahlen, bevor Miete, Gehälter und Steuern abgezogen werden.'
  },
  {
    term: 'Fixkosten',
    plain: 'Feste Monats-Ausgaben',
    desc: 'Kosten, die jeden Monat anfallen (z. B. Miete, Gehälter, Software), egal ob viele oder wenige Kunden kaufen.'
  },
  {
    term: 'Bewertung / Valuation',
    plain: 'Firmenwert',
    desc: 'Geschätzter Verkaufswert deiner gesamten Firma. Je mehr Kunden, Gewinn und Ruf du hast, desto höher steigt er.'
  },
  {
    term: 'Liquidität',
    plain: 'Verfügbares Geld',
    desc: 'Dein echtes Geld auf dem Konto, das du sofort ausgeben kannst. Fällt es tief ins Minus, droht die Pleite.'
  },
  {
    term: 'UG / GmbH',
    plain: 'Geschützte Firmen-Art',
    desc: 'Trennt Firma und Privatvermögen: Geht die Firma pleite, verlierst du nicht automatisch dein privates Erspartes.'
  },
  {
    term: 'Holding',
    plain: 'Dach-Firma für Profis',
    desc: 'Eine übergeordnete Mutterfirma, mit der große Unternehmer beim Firmenverkauf massiv Steuern sparen können.'
  },
  {
    term: 'IAB (Investitionsabzugsbetrag)',
    plain: 'Steuer-Voraus-Rabatt',
    desc: 'Ein legaler Steuer-Trick: Du sparst heute schon Steuern für große Geräte oder Anlagen, die du erst später kaufst.'
  },
  {
    term: 'AfA (Abschreibung)',
    plain: 'Abnutzungs-Steuerrabatt',
    desc: 'Teure Anschaffungen (Laptops, Autos, Maschinen) drücken jedes Jahr deine Steuerlast, weil sie sich abnutzen.'
  },
  {
    term: 'Gewerbesteuer',
    plain: 'Stadt-Steuer auf Gewinn',
    desc: 'Eine Steuer, die deine Stadt oder Gemeinde auf deinen Firmengewinn erhebt, je nach Ort unterschiedlich hoch.'
  },
  {
    term: 'Wegzugssteuer',
    plain: 'Auswanderungs-Steuer',
    desc: 'Wenn du mit einer sehr wertvollen GmbH ins Ausland ziehst, will das deutsche Finanzamt vorher noch eine Gebühr.'
  },
  {
    term: 'Ruf / Strahlkraft',
    plain: 'Bekanntheit & Vertrauen',
    desc: 'Je bekannter und beliebter deine Firma ist, desto leichter kommen neue Kunden und starke Mitarbeiter zu dir.'
  }
];

export const TUTORIAL_STEPS = [
  {
    id: 'nora',
    shortLabel: '1. Nora',
    title: 'Willkommen! Das kann Nora für dich tun',
    icon: 'nora',
    targetSelector: '[data-action="open-nova"]',
    text: 'Ich bin Nora, deine Stabschefin. Jeden Monat übernehme ich einen kostenlosen Direktauftrag ohne Aktionspunkt (z. B. erste Kunden gewinnen oder +1.050 € Vorsteuer erstatten lassen) und steuere auf Wunsch deine Automatik-Aufgaben beim Monatsabschluss.',
    whereHint: 'Klicke oben rechts auf „Nora“, um meine Empfehlungen, deinen Gratis-Auftrag (0 AP) und die Autopiloten zu öffnen.',
    tryAction: { kind: 'open-nova', label: 'Noras Büro ansehen' }
  },
  {
    id: 'treasury',
    shortLabel: '2. Kasse',
    title: 'Kasse, Geldfluss und Prognose im Blick',
    icon: 'cash',
    targetSelector: '.ledger-treasury, .hud-treasury-btn',
    text: 'Im Hauptbuch und oben links in der Leiste siehst du deinen Kontostand, den Vergleich aus Zuflüssen und Abflüssen sowie die erwartete Entwicklung der nächsten Monate.',
    whereHint: 'Klicke oben links auf die Kasse für das Schnell-Popover mit den größten kommenden Buchungen oder auf „Ausgaben“ für den 3-Monats-Verlauf.',
    tryAction: { kind: 'toggle-treasury-menu', label: 'Kassen-Popover testen' }
  },
  {
    id: 'rooms',
    shortLabel: '3. Räume',
    title: 'Deine 4 Start-Räume und Aktionspunkte',
    icon: 'hq',
    targetSelector: '.building-exterior',
    text: 'Pro Monat hast du Aktionspunkte (AP). In Produktentwicklung verbesserst du dein Angebot, im Marketing gewinnst du Kunden, im Team stellst du Verstärkung ein (+1 AP ab der ersten Einstellung) und in Kasse & Verträge regelst du Steuern, Kredite und Büros.',
    whereHint: 'Klicke auf einen der vier aktiven Räume im Firmengebäude. Die fünf grauen Räume öffnen sich automatisch mit deinen Kapiteln.',
    tryAction: { kind: 'enter-room', room: 'lab', floor: 2, label: 'In Produktentwicklung schauen' }
  },
  {
    id: 'wire',
    shortLabel: '4. Ticker',
    title: 'Live-Wirtschaftsticker und Eilmeldungen',
    icon: 'trendUp',
    targetSelector: '#kontor-live-wire',
    text: 'Direkt unter der oberen Leiste läuft dein Live-Wirtschaftsticker durch: Konjunktur-Lage, Konkurrenz, Kassen-Hinweise und zeitlich begrenzte Eilangebote erscheinen hier wie Durchsagen.',
    whereHint: 'Bewege die Maus über eine Durchsage, um sie anzuhalten, und klicke direkt darauf für den Sprung in den passenden Bereich. „Alle“ öffnet das komplette Lagebild.',
    tryAction: { kind: 'open-modal', modal: 'news', label: 'Mitteilungen öffnen' }
  },
  {
    id: 'start-move',
    shortLabel: '5. Startzug',
    title: 'Empfohlener Start für deinen ersten Monat',
    icon: 'target',
    targetSelector: '[data-action="end-month"]',
    text: 'Nutze zuerst Noras kostenlosen Monatsauftrag (0 AP) und setze deine 2 AP für Produkt oder Marketing ein. Sind alle AP verbraucht, schließt „Monat beenden“ den Monat ab und öffnet den Monatsbericht (+2.500 € Kapitelprämie).',
    whereHint: 'Wähle unten direkt deinen ersten Zug aus oder klicke oben auf „Monat beenden“, sobald du bereit bist.',
    tryAction: null
  }
];

export const STORY_CHAPTERS = [
  {
    id: 'ch1-first-month',
    chapter: 1,
    title: 'Der erste Monat',
    icon: '🚀',
    noraTip: 'Schließe deinen ersten Monat ab und sieh dir den Monatsbericht an.',
    jump: { view: 'tower' },
    reward: { cash: 2500, rep: 4 },
    value: (g) => (g.month || 1) - 1,
    target: () => 1,
    unit: 'Abschluss'
  },
  {
    id: 'ch2-customers',
    chapter: 2,
    title: '15 neue Kunden',
    icon: '📣',
    noraTip: 'Gewinne ab jetzt 15 Kunden hinzu. Eine kleine Kampagne bringt die ersten Abschlüsse.',
    jump: { view: 'hype' },
    reward: { cash: 3000, rep: 5 },
    value: (g) => g.customers || 0,
    target: (start) => start + 15,
    delta: true,
    unit: 'neue Kunden'
  },
  {
    id: 'ch3-first-hire',
    chapter: 3,
    title: 'Verstärkung fürs Team',
    icon: '👥',
    noraTip: 'Verstärke dein Team um eine Person. Im Team-Bereich siehst du Gehalt und Aufgaben der Bewerbenden.',
    jump: { view: 'people' },
    reward: { cash: 4000, rep: 6 },
    value: (g) => g.employees?.length || 0,
    target: (start) => start + 1,
    delta: true,
    unit: 'Verstärkung'
  },
  {
    id: 'ch4-profit',
    chapter: 4,
    title: 'Im grünen Bereich',
    icon: '📈',
    noraTip: 'Schließe zwei weitere Monate mit positiven laufenden Zahlungen ab. Prämien zählen hier nicht.',
    jump: { view: 'costs' },
    reward: { cash: 4500, rep: 8 },
    value: (g) => g.engagement?.monthsWithSurplus || 0,
    target: (start) => start + 2,
    delta: true,
    unit: 'Monate im Plus'
  },
  {
    id: 'ch5-rival-action',
    chapter: 5,
    title: 'Platz fürs Wachstum',
    icon: '🏢',
    noraTip: 'Ziehe in ein größeres Büro, kaufe einen Standort oder rüste das Gebäude auf.',
    jump: { view: 'bank' },
    reward: { cash: 5000, rep: 10 },
    value: (g, m) => (m?.hq?.maxDesks || 0) + (g.realEstate?.hqOwned ? 5 : 0) + (g.realEstate?.upgrades?.length || 0),
    target: (start) => start + 1,
    delta: true,
    unit: 'Standortfortschritt'
  },
  {
    id: 'ch6-guild',
    chapter: 6,
    title: 'Ein echtes Team',
    icon: '🌟',
    noraTip: 'Baue ein Team auf, das Entwicklung und Kundschaft dauerhaft betreuen kann.',
    jump: { view: 'people' },
    reward: { cash: 6500, rep: 12 },
    value: (g) => g.employees?.length || 0,
    target: (start) => Math.max(4, start + 2),
    unit: 'Mitarbeitende'
  },
  {
    id: 'ch7-team4',
    chapter: 7,
    title: 'Ein Beitrag zum Gemeinwohl',
    icon: '🌿',
    noraTip: 'Verbessere den Gemeinwohl-Faktor. Ein nachhaltiger Standort oder eine Maßnahme im Gemeinwohl-Raum helfen.',
    jump: { view: 'impact' },
    reward: { cash: 7000, rep: 12 },
    value: (_g, m) => Math.round((m?.impactMultiplier || 0) * 100),
    target: (start) => start + 30,
    format: (value) => `${(value / 100).toLocaleString('de-DE', { minimumFractionDigits: 2 })}×`
  },
  {
    id: 'ch8-cash100k',
    chapter: 8,
    title: 'Eine Reserve aufbauen',
    icon: '💰',
    noraTip: 'Baue eine Reserve auf deinem Firmenkonto auf. Sie gibt dir Spielraum für schwache Monate.',
    jump: { view: 'tower' },
    reward: { cash: 8000, rep: 15 },
    value: (g) => g.cash || 0,
    target: (start) => Math.max(50000, start + 20000),
    format: formatEUR
  },
  {
    id: 'ch9-million',
    chapter: 9,
    title: 'Millionen-Firma',
    icon: '🏆',
    noraTip: 'Steigere den Firmenwert durch ein tragfähiges Geschäft und Vermögen im Unternehmen.',
    jump: { view: 'penthouse' },
    reward: { cash: 12000, rep: 18 },
    value: (_g, m) => m?.valuation || 0,
    target: (start) => Math.max(1000000, start + 200000),
    format: formatEUR
  },
  {
    id: 'ch10-empire',
    chapter: 10,
    title: 'Wirtschafts-Legende',
    icon: '👑',
    noraTip: 'Entwickle das Unternehmen weiter und erreiche die nächste Stufe beim Firmenwert.',
    jump: { view: 'penthouse' },
    reward: { cash: 20000, rep: 25 },
    value: (_g, m) => m?.valuation || 0,
    target: (start) => Math.max(5000000, start + 500000),
    format: formatEUR
  }
];

export const RIVAL_ATTACKS = [
  {
    id: 'poach-customers',
    icon: '🎯',
    name: 'Kunden abwerben',
    cost: 2500,
    ap: 1,
    baseChance: 0.72,
    desc: 'Starte ein unwiderstehliches Wechsel-Angebot und schnappe dem Rivalen Kunden weg.'
  },
  {
    id: 'price-raid',
    icon: '⚡',
    name: 'Preis-Offensive',
    cost: 4000,
    ap: 1,
    baseChance: 0.64,
    desc: 'Unterbiete den Rivalen gezielt: Hohe Cash-Beute & starker Schaden an seiner Markt-Stärke.'
  },
  {
    id: 'viral-strike',
    icon: '📣',
    name: 'Viral-Kampagne',
    cost: 3000,
    ap: 1,
    baseChance: 0.78,
    desc: 'Stiehl dem Rivalen das Rampenlicht: +Ruf für dich und neue begeisterte Fans.'
  }
];

export const RIVAL_DEFENSES = [
  {
    id: 'loyalty-shield',
    icon: '🛡️',
    name: 'Kundenbindungs-Schild',
    cost: 3000,
    months: 4,
    strength: 40,
    desc: 'Stammkunden-Bonus: Wehrt 40 % stärker gegen Rivalen-Angriffe ab (4 Monate).'
  },
  {
    id: 'legal-wall',
    icon: '⚖️',
    name: 'Marken- & Rechtsschutz',
    cost: 5500,
    months: 6,
    strength: 65,
    desc: 'Anwalts-Abwehr gegen unfaire Konkurrenz: +65 % Schutzschild (6 Monate).'
  },
  {
    id: 'pr-bunker',
    icon: '🏰',
    name: 'PR-Schutzwall',
    cost: 9000,
    months: 6,
    strength: 90,
    desc: 'Fast undurchdringlicher Ruf-Schild (+90 % Abwehr für 6 Monate & sofort +5 Ruf).'
  }
];

export const GUILD_CATALOG = [
  {
    id: 'hanse-bund',
    icon: '⚓',
    name: 'Hanse-Bund',
    tagline: 'Starker Handelsverband für stabile Einnahmen',
    perkLabel: '+8 % Monats-Einnahmen & +15 % Abwehr (steigt mit Verbandsstufe)',
    incomeBonus: 0.08,
    costReduction: 0,
    attackBonus: 0.05,
    defenseBonus: 15
  },
  {
    id: 'innovations-pakt',
    icon: '🚀',
    name: 'Innovations-Pakt',
    tagline: 'Offensiver Wirtschaftsverband für schnelles Wachstum',
    perkLabel: '+18 % Angriffs-Erfolg & +5 % Einnahmen (steigt mit Verbandsstufe)',
    incomeBonus: 0.05,
    costReduction: 0,
    attackBonus: 0.18,
    defenseBonus: 5
  },
  {
    id: 'mittelstands-gilde',
    icon: '🏛️',
    name: 'Mittelstands-Verband',
    tagline: 'Starker Rückhalt gegen Krisen und Konkurrenz',
    perkLabel: '+25 % Schutzschild & -8 % feste Ausgaben (steigt mit Verbandsstufe)',
    incomeBonus: 0.03,
    costReduction: 0.08,
    attackBonus: 0.06,
    defenseBonus: 25
  }
];

function createDefaultRivals() {
  return [
    { id: 'rival-local', name: 'Kiez-Konkurrenz GmbH', icon: '🏪', power: 25, maxPower: 100, marketShare: 14, tier: 'Leicht' },
    { id: 'rival-region', name: 'RegioPro AG', icon: '🏢', power: 55, maxPower: 100, marketShare: 26, tier: 'Mittel' },
    { id: 'rival-giant', name: 'Apex Markt-Gigant', icon: '🦁', power: 85, maxPower: 100, marketShare: 42, tier: 'Stark' }
  ];
}

export function ensureV22State(g) {
  if (!g) return null;
  if (!g.v22) {
    g.v22 = {
      uiMode: 'beginner',
      plainLanguage: true,
      noraTaxAutopilot: true,
      tutorial: {
        active: false,
        completed: false,
        dismissed: false,
        step: 0
      },
      story: {
        claimedChapters: [],
        collapsed: false
      },
      rivals: {
        list: createDefaultRivals(),
        defenseShield: 0,
        defenseMonths: 0,
        defenseName: '',
        wins: 0,
        losses: 0,
        attacksDone: 0,
        defensesBuilt: 0,
        lastActionMonth: 0,
        log: []
      },
      guild: {
        id: null,
        level: 1,
        xp: 0,
        contributions: 0
      }
    };
  }
  if (!g.v22.tutorial) g.v22.tutorial = { active: false, completed: false, dismissed: false, step: 0 };
  if (!g.v22.story) g.v22.story = { claimedChapters: [], collapsed: false };
  if (!Array.isArray(g.v22.story.claimedChapters)) g.v22.story.claimedChapters = [];
  if (!g.v22.rivals) {
    g.v22.rivals = {
      list: createDefaultRivals(),
      defenseShield: 0,
      defenseMonths: 0,
      defenseName: '',
      wins: 0,
      losses: 0,
      attacksDone: 0,
      defensesBuilt: 0,
      lastActionMonth: 0,
      log: []
    };
  }
  if (!Array.isArray(g.v22.rivals.list) || g.v22.rivals.list.length === 0) {
    g.v22.rivals.list = createDefaultRivals();
  }
  // Branchen-Hauptkonkurrent (g.rival) und v22-Rivalenliste synchron halten (ein konsistentes Rivalen-System!)
  if (g.rival?.name && g.v22.rivals.list[0]) {
    g.v22.rivals.list[0].name = g.rival.name;
    g.v22.rivals.list[0].sectorMainRival = true;
    g.v22.rivals.list[0].acquired = g.rival.active === false;
  }
  if (!Array.isArray(g.v22.rivals.log)) g.v22.rivals.log = [];
  if (!g.v22.guild) g.v22.guild = { id: null, level: 1, xp: 0, contributions: 0 };
  return g.v22;
}

export function isPlainMode(g) {
  return Boolean(ensureV22State(g)?.plainLanguage);
}

export function isBeginnerMode(g) {
  return ensureV22State(g)?.uiMode !== 'pro';
}

const ROOM_CHAPTERS = { cafe: 2, chef: 3, studio: 4, scale: 4, impact: 6 };

export function getRoomUnlockChapter(g, roomId) {
  const chapter = ROOM_CHAPTERS[roomId];
  if (!chapter || !g.guidedRooms || !isBeginnerMode(g)) return 0;
  // Raum "Ausbau & neue Märkte" öffnet dynamisch früher, sobald die Startkapazität zu >= 65 % ausgelastet ist.
  if (roomId === 'scale' && (g.customers || 0) >= Math.round((g.baseCapacity || 360) * 0.65)) return 0;
  return ensureV22State(g).story.claimedChapters.length < chapter ? chapter : 0;
}

export function labelPlain(g, proText, plainText) {
  return isPlainMode(g) ? plainText : proText;
}

export function getGuildBonuses(g) {
  const v = ensureV22State(g);
  const def = GUILD_CATALOG.find((x) => x.id === v?.guild?.id);
  if (!def) return { def: null, level: 0, incomeBonus: 0, costReduction: 0, attackBonus: 0, defenseBonus: 0 };
  const lvl = Math.max(1, Math.min(10, v.guild.level || 1));
  const mult = 1 + (lvl - 1) * 0.12;
  return {
    def,
    level: lvl,
    incomeBonus: def.incomeBonus * mult,
    costReduction: def.costReduction * mult,
    attackBonus: def.attackBonus * mult,
    defenseBonus: Math.round(def.defenseBonus * mult)
  };
}

export function getCurrentStoryChapter(g, m) {
  const v = ensureV22State(g);
  const { story } = v;
  const claimed = story.claimedChapters;
  const next = STORY_CHAPTERS.find((ch) => !claimed.includes(ch.id));
  if (!next) {
    return { doneAll: true, chapter: null, ready: false, completedCount: STORY_CHAPTERS.length, total: STORY_CHAPTERS.length };
  }
  const value = next.value(g, m);
  if (story.activeGoal?.id !== next.id) {
    story.activeGoal = { id: next.id, start: value, target: next.target(value) };
  }
  const { start, target } = story.activeGoal;
  const format = next.format || formatNumber;
  const shown = next.delta ? Math.max(0, value - start) : value;
  const shownTarget = next.delta ? target - start : target;
  return {
    doneAll: false,
    chapter: next,
    ready: value >= target,
    progressText: `${format(shown)} / ${format(shownTarget)}${next.unit ? ` ${next.unit}` : ''}`,
    completedCount: claimed.length,
    total: STORY_CHAPTERS.length
  };
}

export function claimStoryChapter(g, m, chapterId) {
  const v = ensureV22State(g);
  const active = getCurrentStoryChapter(g, m);
  const ch = active.chapter;
  if (!ch || ch.id !== chapterId) return { ok: false, message: 'Dieses Kapitel ist gerade nicht offen.' };
  if (!active.ready) return { ok: false, message: `Ziel noch offen (${active.progressText}).` };
  v.story.claimedChapters.push(ch.id);
  v.story.activeGoal = null;
  g.cash = Math.round((g.cash || 0) + ch.reward.cash);
  g.reputation = Math.min(100, Math.round((g.reputation || 0) + ch.reward.rep));
  return {
    ok: true,
    chapter: ch,
    message: `Kapitel ${ch.chapter} abgeschlossen. ${formatEUR(ch.reward.cash)} Prämie und ${ch.reward.rep} Ruf.`
  };
}

export function runRivalAttack(g, rivalId, attackId) {
  const v = ensureV22State(g);
  const rival = v.rivals.list.find((r) => r.id === rivalId);
  const atk = RIVAL_ATTACKS.find((a) => a.id === attackId);
  if (!rival || !atk) return { ok: false, message: 'Rivale oder Aktion nicht gefunden.' };
  if ((g.actionsLeft || 0) < atk.ap) return { ok: false, message: `Nicht genug Aktionspunkte (${atk.ap} AP nötig).` };
  if ((g.cash || 0) < atk.cost) return { ok: false, message: `Zu wenig Geld (${atk.cost.toLocaleString('de-DE')} € nötig).` };

  g.actionsLeft = Math.max(0, (g.actionsLeft || 0) - atk.ap);
  g.cash = Math.round((g.cash || 0) - atk.cost);
  v.rivals.attacksDone = (v.rivals.attacksDone || 0) + 1;
  v.rivals.lastActionMonth = g.month || 1;

  const gb = getGuildBonuses(g);
  const myStrength = 25 + (g.employees?.length || 0) * 6 + (g.reputation || 0) * 0.45 + (g.hype || 0) * 0.3;
  const diff = (myStrength - rival.power) / 140;
  const chance = Math.max(0.2, Math.min(0.94, atk.baseChance + diff + gb.attackBonus));
  const roll = nextRandom(g);
  const won = roll <= chance;

  let msg = '';
  if (won) {
    v.rivals.wins = (v.rivals.wins || 0) + 1;
    const custGain = atk.id === 'poach-customers' ? 14 : atk.id === 'viral-strike' ? 9 : 6;
    const cashGain = atk.id === 'price-raid' ? Math.round(atk.cost * 2.2 + rival.power * 75) : Math.round(atk.cost * 1.35 + rival.power * 35);
    const repGain = atk.id === 'viral-strike' ? 5 : 2;
    const dmg = atk.id === 'price-raid' ? 16 : 10;

    g.customers = Math.round((g.customers || 0) + custGain);
    g.cash = Math.round((g.cash || 0) + cashGain);
    g.reputation = Math.min(100, Math.round((g.reputation || 0) + repGain));
    rival.power = Math.max(10, rival.power - dmg);
    rival.marketShare = Math.max(3, rival.marketShare - 2);
    if (rival.sectorMainRival && g.rival?.active) {
      g.rival.customers = Math.max(10, Math.round((g.rival.customers || 20) - custGain));
    }
    msg = `Sieg gegen ${rival.name}: +${custGain} Kunden, +${cashGain.toLocaleString('de-DE')} € Beute, +${repGain} Ruf (Rivale geschwächt).`;
  } else {
    v.rivals.losses = (v.rivals.losses || 0) + 1;
    msg = `${rival.name} hat deine ${atk.name} abgewehrt! Tipp: Stärke dein Team, tritt einem Wirtschaftsverband bei oder wähle erst einen leichteren Rivalen.`;
  }
  v.rivals.log.unshift({ month: g.month || 1, won, text: msg });
  v.rivals.log = v.rivals.log.slice(0, 12);
  return { ok: true, won, chance: Math.round(chance * 100), message: msg };
}

export function activateRivalDefense(g, defenseId) {
  const v = ensureV22State(g);
  const def = RIVAL_DEFENSES.find((d) => d.id === defenseId);
  if (!def) return { ok: false, message: 'Verteidigung nicht gefunden.' };
  if ((g.cash || 0) < def.cost) return { ok: false, message: `Zu wenig Geld (${def.cost.toLocaleString('de-DE')} € nötig).` };

  g.cash = Math.round((g.cash || 0) - def.cost);
  v.rivals.defenseShield = def.strength;
  v.rivals.defenseMonths = def.months;
  v.rivals.defenseName = def.name;
  v.rivals.defensesBuilt = (v.rivals.defensesBuilt || 0) + 1;
  if (def.id === 'pr-bunker') {
    g.reputation = Math.min(100, Math.round((g.reputation || 0) + 5));
  }
  const msg = `${def.icon} ${def.name} aktiviert! (+${def.strength}% Schutzschild für ${def.months} Monate)`;
  v.rivals.log.unshift({ month: g.month || 1, won: true, text: msg });
  v.rivals.log = v.rivals.log.slice(0, 12);
  return { ok: true, message: msg };
}

export function joinGuild(g, guildId) {
  const v = ensureV22State(g);
  const def = GUILD_CATALOG.find((x) => x.id === guildId);
  if (!def) return { ok: false, message: 'Verband nicht gefunden.' };
  v.guild.id = def.id;
  if (!v.guild.level) v.guild.level = 1;
  return { ok: true, message: `Willkommen im Verband „${def.name}“! Deine Dauer-Boni sind ab sofort aktiv.` };
}

export function contributeGuildProject(g) {
  const v = ensureV22State(g);
  if (!v.guild.id) return { ok: false, message: 'Tritt zuerst einem Verband bei!' };
  const cost = 3500 + (v.guild.level || 1) * 2000;
  if ((g.cash || 0) < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für das Verbandsprojekt.` };

  g.cash = Math.round((g.cash || 0) - cost);
  v.guild.contributions = (v.guild.contributions || 0) + 1;
  v.guild.xp = (v.guild.xp || 0) + 50;
  g.reputation = Math.min(100, Math.round((g.reputation || 0) + 2));

  let leveledUp = false;
  const needed = (v.guild.level || 1) * 100;
  if (v.guild.xp >= needed && v.guild.level < 10) {
    v.guild.xp -= needed;
    v.guild.level += 1;
    leveledUp = true;
  }
  return {
    ok: true,
    leveledUp,
    message: leveledUp
      ? `Verbandsstufe ${v.guild.level} erreicht! Alle deine Verbands-Boni wurden verstärkt (+2 Ruf)!`
      : `Verbandsprojekt gefördert (+50 Verbands-XP, +2 Ruf)!`
  };
}

/** Verbands-Bonus und Nora-Steuer-Autopilot des nächsten Monatsabschlusses, ohne Nebenwirkung (für die Monatsprognose). */
export function getV22MonthlyCash(g, m) {
  const empty = { guild: 0, noraTax: 0, total: 0 };
  const v = g?.v22;
  if (!v || !m) return empty;
  const gb = getGuildBonuses(g);
  let guild = 0;
  if (gb.def) {
    const rev = Math.max(0, m.revenue || m.totalRevenue || 0);
    const fixed = Math.max(0, m.fixedOverhead || m.fixedCosts || 0);
    guild = Math.max(0, Math.round(rev * gb.incomeBonus + fixed * gb.costReduction));
  }
  const noraTax = v.noraTaxAutopilot && (m.netCashflow || 0) > 0 ? Math.min(2500, Math.round(m.netCashflow * 0.03)) : 0;
  return { guild, noraTax, total: guild + noraTax };
}

export function processV22Monthly(g, m) {
  const v = ensureV22State(g);
  if (!v) return;

  // 1) Gilden-Bonus und 2) Nora-Steuer-Autopilot: berechnet mit dem Stand zu Monatsbeginn
  const gb = getGuildBonuses(g);
  const planned = getV22MonthlyCash(g, m);
  if (planned.total > 0) g.cash = Math.round((g.cash || 0) + planned.total);

  // 3) Rivalen regenerieren leicht & starten gelegentlich Gegenangriffe (ab Monat 4)
  for (const r of v.rivals.list) {
    if (r.power < r.maxPower) r.power = Math.min(r.maxPower, r.power + 2);
  }
  if ((g.month || 1) >= 4 && nextRandom(g) < 0.18) {
    const attacker = v.rivals.list[Math.floor(nextRandom(g) * v.rivals.list.length)];
    const totalDefense = (v.rivals.defenseMonths > 0 ? v.rivals.defenseShield : 0) + gb.defenseBonus;
    const blockChance = Math.min(0.95, 0.25 + totalDefense / 115);
    if (nextRandom(g) <= blockChance) {
      g.reputation = Math.min(100, Math.round((g.reputation || 0) + 2));
      const counterCash = 1200 + attacker.power * 20;
      g.cash = Math.round((g.cash || 0) + counterCash);
      v.rivals.log.unshift({
        month: g.month || 1,
        won: true,
        text: `🛡️ Angriff von ${attacker.name} abgewehrt! Gegen-Bonus: +${counterCash.toLocaleString('de-DE')} € & +2 Ruf.`
      });
    } else {
      const custLoss = Math.min(Math.round((g.customers || 0) * 0.08), 8);
      if (custLoss > 0) g.customers = Math.max(0, Math.round((g.customers || 0) - custLoss));
      v.rivals.log.unshift({
        month: g.month || 1,
        won: false,
        text: `⚠️ ${attacker.name} hat ${custLoss} Kunden abgeworben! Tipp: Aktiviere einen Schutzschild unter „⚔️ Rivalen“.`
      });
    }
    v.rivals.log = v.rivals.log.slice(0, 12);
  }

  if (v.rivals.defenseMonths > 0) {
    v.rivals.defenseMonths -= 1;
    if (v.rivals.defenseMonths === 0) {
      v.rivals.defenseShield = 0;
      v.rivals.defenseName = '';
    }
  }
}
