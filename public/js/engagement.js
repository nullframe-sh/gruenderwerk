// Engagement-System (Phase A): Live-Ticker, Monatsziele, Plus-Serie, Onboarding.
// Reine Logik ohne DOM, damit sie testbar bleibt. Zustand liegt in state.engagement (JSON-sicher).
import { computeMetrics } from './engine.js';
import { processDramaAfterMonth, initDrama, wishProgress, getFearInfo, getMarketShare } from './drama.js';
import { ensureProgression, processProgressionAfterMonth } from './progression.js';
import { maybeTriggerSeasonEvent } from './dynasty.js';
import { ensureSectorOps, processSectorOpsMonth, evaluateVictoryGoal, processMarketCycleAndFlash } from './expansions.js';
import { ensureMasterplan, processMasterplanMonth } from './masterplan.js';
import { ensurePrivateDeep, processPrivateDeepMonth } from './privatelife_deep.js';
import { ensureGlobalEmpire, processGlobalEmpireMonth } from './global_empire.js';
import { ensureTaxOffice, processTaxOfficeMonth } from './legal_and_tax.js';
import { ensureBitlife, ensureCraftOps, processBitlifeMonth } from './bitlife_pack.js';

export const ONBOARDING_STEPS = [
  { id: 'month', icon: '🗓️', label: 'Schließe deinen ersten Monat ab', reward: 0 },
  { id: 'phone', icon: '📱', label: 'Öffne dein GründerPhone', reward: 300 },
  { id: 'strategy', icon: '🃏', label: 'Öffne dein Strategie-Deck', reward: 300 }
];

const GOAL_DEADLINE_MONTHS = 4;
const MAX_ACTIVE_GOALS = 2;
const STREAK_MILESTONES = [3, 6, 12, 24];

export function ensureEngagement(state) {
  if (!state.engagement || typeof state.engagement !== 'object') {
    state.engagement = {
      goals: [],
      goalSeq: 0,
      completedGoals: 0,
      fame: 0,
      streak: 0,
      bestStreak: 0,
      lastCashDelta: 0,
      flags: {},
      onboardingDone: [],
      lastGoalKind: null
    };
  }
  const e = state.engagement;
  e.goals ||= [];
  e.flags ||= {};
  e.onboardingDone ||= [];
  e.fame ||= 0;
  e.streak ||= 0;
  e.bestStreak ||= 0;
  e.completedGoals ||= 0;
  e.goalSeq ||= 0;
  e.lastCashDelta ||= 0;
  return e;
}

function isSmallScale(state) {
  const lc = state.lifecycle;
  return Boolean(lc?.enabled) && !lc.hasBigCompany;
}

function currentValue(state, kind) {
  if (kind === 'cash') return state.cash || 0;
  if (kind === 'customers') return state.customers || 0;
  if (kind === 'valuation') return computeMetrics(state).valuation || 0;
  return 0;
}

function roundTo(n, step) {
  return Math.max(step, Math.round(n / step) * step);
}

function buildGoal(state, kind) {
  const e = state.engagement;
  const small = isSmallScale(state);
  const id = ++e.goalSeq;
  const base = { id, kind, startMonth: state.month, deadline: state.month + GOAL_DEADLINE_MONTHS };
  if (kind === 'cash') {
    const gain = small ? roundTo((state.cash || 0) * 0.3, 100) + 200 : roundTo(Math.max(2000, (state.cash || 0) * 0.12), 500);
    return { ...base, label: `Steigere dein Guthaben um ${gain.toLocaleString('de-DE')} €`, start: state.cash || 0, target: gain, fame: 15 };
  }
  if (kind === 'customers') {
    const gain = Math.max(3, Math.round((state.customers || 0) * 0.1));
    return { ...base, label: `Gewinne ${gain} neue Kunden`, start: state.customers || 0, target: gain, fame: 15 };
  }
  if (kind === 'valuation') {
    const start = currentValue(state, 'valuation');
    const gain = roundTo(Math.max(5000, start * 0.15), 1000);
    return { ...base, label: `Steigere deine Bewertung um ${gain.toLocaleString('de-DE')} €`, start, target: gain, fame: 25 };
  }
  // 'survive': immer machbar, hält das Ziel-Netz nie leer
  return { ...base, kind: 'survive', label: 'Überstehe 3 weitere Monate', start: state.month, target: 3, fame: 10 };
}

function pickGoalKinds(state) {
  const small = isSmallScale(state);
  const kinds = ['cash', 'survive'];
  if (!small && (state.customers || 0) > 0) kinds.push('customers');
  if (!small) kinds.push('valuation');
  return kinds;
}

export function goalProgress(state, goal) {
  if (goal.kind === 'survive') return Math.min(goal.target, Math.max(0, state.month - goal.start));
  return Math.min(goal.target, Math.max(0, currentValue(state, goal.kind) - goal.start));
}

function fillGoals(state) {
  const e = state.engagement;
  const kinds = pickGoalKinds(state);
  let guard = 0;
  while (e.goals.length < MAX_ACTIVE_GOALS && guard++ < 6) {
    const used = new Set(e.goals.map((g) => g.kind));
    const free = kinds.filter((k) => !used.has(k) && k !== e.lastGoalKind);
    const pool = free.length ? free : kinds.filter((k) => !used.has(k));
    if (!pool.length) break;
    // Deterministisch rotieren statt Zufall, damit Tests und Replays stabil bleiben
    const kind = pool[e.goalSeq % pool.length];
    e.goals.push(buildGoal(state, kind));
    e.lastGoalKind = kind;
  }
}

export function getFlowMultiplier(state) {
  const st = state?.engagement?.streak || 0;
  if (st >= 12) return 2.0;
  if (st >= 6) return 1.5;
  if (st >= 3) return 1.25;
  return 1.0;
}

function grantReward(state, reward, fame) {
  const mult = getFlowMultiplier(state);
  state.cash += Math.round(reward * mult);
  state.engagement.fame += Math.round(fame * mult);
}

/** Vor advanceMonth aufrufen. */
export function snapshotForEngagement(state) {
  return { cash: state.cash || 0, customers: state.customers || 0, month: state.month };
}

/** Nach advanceMonth aufrufen. Liefert einen Bericht für die UI-Effekte. */
export function processEngagementAfterMonth(state, before, entries, planned) {
  const e = ensureEngagement(state);
  const report = { cashDelta: 0, customersDelta: 0, completed: [], expired: [], streak: 0, onboarding: [] };
  if (!before) return report;
  let accountedCash = state.cash;
  const recordCash = (label) => {
    const amount = state.cash - accountedCash;
    if (entries && amount) entries.push({ label, amount });
    accountedCash = state.cash;
  };
  report.cashDelta = Math.round((state.cash || 0) - before.cash);
  report.customersDelta = (state.customers || 0) - before.customers;
  e.lastCashDelta = report.cashDelta;

  // Plus-Serie: stille Rücksetzung, keine Bestrafung
  if (report.cashDelta >= 0) {
    e.streak += 1;
    e.bestStreak = Math.max(e.bestStreak, e.streak);
    if (STREAK_MILESTONES.includes(e.streak)) grantReward(state, 0, e.streak * 2);
  } else {
    e.streak = 0;
  }
  report.streak = e.streak;

  const remaining = [];
  for (const goal of e.goals) {
    if (goalProgress(state, goal) >= goal.target) {
      grantReward(state, 0, goal.fame);
      e.completedGoals += 1;
      e.lastAchievementMonth = state.month;
      report.completed.push(goal);
    } else if (state.month >= goal.deadline) {
      report.expired.push(goal);
    } else {
      remaining.push(goal);
    }
  }
  e.goals = remaining;
  fillGoals(state);
  processProgressionAfterMonth(state, report, planned?.progression);
  recordCash('Vorteile und Synergien');
  processSectorOpsMonth(state, report);
  recordCash('Branchenbetrieb');
  processMarketCycleAndFlash(state);
  recordCash('Marktgeschehen');
  processMasterplanMonth(state, report, planned?.masterplan);
  recordCash('Versicherung, Bonität und Tochterfirmen');
  processPrivateDeepMonth(state, report);
  recordCash('Privatleben');
  processGlobalEmpireMonth(state, report, planned?.globalEmpire);
  recordCash('Internationale Beteiligungen und Mieten');
  processTaxOfficeMonth(state);
  recordCash('Finanzamt');
  processBitlifeMonth(state);
  recordCash('Lokaler Betrieb');
  maybeTriggerSeasonEvent(state, report);
  recordCash('Saisonereignis');
  processDramaAfterMonth(state, report);
  recordCash('Wünsche, Ängste und Ereignisse');

  if (!e.victoryAchieved && e.victoryGoal && e.victoryGoal !== 'sandbox') {
    const v = evaluateVictoryGoal(state);
    if (v.achieved) {
      e.victoryAchieved = true;
      report.victory = v.def;
    }
  }
  const step = markEngagementFlag(state, 'month');
  if (step) report.onboarding.push(step);
  recordCash('Einführungsprämie');
  return report;
}

/** Setzt ein Onboarding-Flag (z. B. 'phone', 'world3d'). Gibt den abgeschlossenen Schritt zurück. */
export function markEngagementFlag(state, flag) {
  const e = ensureEngagement(state);
  e.flags[flag] = true;
  const step = ONBOARDING_STEPS.find((s) => s.id === flag);
  if (step && !e.onboardingDone.includes(step.id)) {
    e.onboardingDone.push(step.id);
    grantReward(state, step.reward, 5);
    return step;
  }
  return null;
}

export function isOnboardingDone(state) {
  const e = ensureEngagement(state);
  return ONBOARDING_STEPS.every((s) => e.onboardingDone.includes(s.id));
}

/** Sorgt dafür, dass aktive Ziele existieren (bei neuem Spiel / altem Spielstand). */
export function initEngagement(state) {
  ensureEngagement(state);
  fillGoals(state);
  ensureProgression(state);
  ensureSectorOps(state);
  ensureMasterplan(state);
  ensurePrivateDeep(state);
  ensureGlobalEmpire(state);
  ensureTaxOffice(state);
  ensureBitlife(state);
  ensureCraftOps(state);
  initDrama(state);
}

/** Bis zu 3 laufende "offene Fäden" für den Live-Ticker. */
export function getLiveTicker(state) {
  const e = ensureEngagement(state);
  const items = [];
  for (const g of e.goals) {
    const left = Math.max(0, g.deadline - state.month);
    const prog = goalProgress(state, g);
    items.push({ icon: '🎯', tone: left <= 1 ? 'urgent' : 'goal', text: `${g.label} · ${Math.round((prog / g.target) * 100)}% · noch ${left} Mon.` });
  }
  const lc = state.lifecycle;
  if (lc?.enabled && Number.isFinite(lc.ageMonths)) {
    const toBirthday = 12 - (lc.ageMonths % 12);
    if (toBirthday <= 3) items.push({ icon: '🎂', tone: 'info', text: `Geburtstag in ${toBirthday} Mon.` });
  }
  if (e.lastCashDelta < 0 && state.cash > 0) {
    const runway = Math.floor(state.cash / Math.abs(e.lastCashDelta));
    if (runway <= 12) items.push({ icon: '⚠️', tone: 'urgent', text: `Bei diesem Tempo reicht das Geld noch ca. ${runway} Mon.` });
  }
  if (e.streak >= 2) {
    const nextMs = STREAK_MILESTONES.find((n) => n > e.streak);
    items.push({ icon: '🔥', tone: 'streak', text: `Plus-Serie: ${e.streak} Mon.${nextMs ? ` · Ruhm bei ${nextMs}` : ''}` });
  }
  return items.slice(0, 3);
}

/** Persönlichkeit der Figur & Rivale für die zweite Ticker-Zeile. */
export function getCharacterTicker(state) {
  const e = ensureEngagement(state);
  const items = [];
  if (e.wish) {
    const p = wishProgress(state);
    items.push({ icon: '💭', tone: 'wish', text: `Wunsch: ${e.wish.label} · ${Math.round((p / e.wish.target) * 100)}%` });
  }
  const fear = getFearInfo(state);
  if (fear) {
    items.push(
      fear.triggered
        ? { icon: fear.icon, tone: 'urgent', text: `${fear.label}! ${fear.hint}` }
        : { icon: '🛡️', tone: 'calm', text: `${fear.label} im Griff · ${fear.safeMonths}/12 Mon. bis überwunden` }
    );
  }
  const share = getMarketShare(state);
  if (share !== null && (!state.lifecycle?.enabled || state.lifecycle.hasBigCompany)) {
    items.push({ icon: share >= 50 ? '👑' : '⚔️', tone: share >= 50 ? 'streak' : 'goal', text: `Marktanteil vs. ${state.rival.name}: ${share}%` });
  }
  return items;
}

const TICKER_EMOJI_RE = /[\p{Extended_Pictographic}\uFE0F\u200D]/gu;

function cleanWireText(str) {
  return String(str || '')
    .replace(TICKER_EMOJI_RE, '')
    .replace(/\+{3,}/g, ' ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s*[·•:\-]+\s*/, '')
    .trim();
}

export function classifyNewsEntry(entry) {
  const sender = cleanWireText(entry?.sender || 'Protokoll');
  const text = cleanWireText(entry?.text || '');
  const hay = `${sender} ${text}`.toLowerCase();

  if (/(finanzamt|steuer|handelsregister|kasse|kredit|investor|gmbh|ug\b|eigenkapital|rücklage|afa|hebesatz)/i.test(hay)) {
    return {
      group: 'finance',
      icon: 'tax',
      tone: /(mahnung|prüfung|nachzahlung|verlust|engpass)/i.test(hay) ? 'warn' : 'info',
      action: { kind: 'open-modal', modal: 'legal-tax', label: 'Steuern' }
    };
  }
  if (/(konjunktur|markt|rival|konkurrenz|verband|allianz|gilde|rennen|kampagne|hype|presse|flash|deal|boom|krise)/i.test(hay)) {
    return {
      group: 'market',
      icon: /(rival|konkurrenz|verband|allianz|gilde|rennen)/i.test(hay) ? 'rivals' : 'trendUp',
      tone: /(krise|angriff|verloren)/i.test(hay) ? 'bad' : /(boom|gewonnen|bonus|rekord)/i.test(hay) ? 'good' : 'info',
      action: /(rival|konkurrenz|verband|allianz|gilde|rennen)/i.test(hay)
        ? { kind: 'open-modal', modal: 'rivals', label: 'Rivalen' }
        : { kind: 'open-modal', modal: 'news', label: 'Lagebild' }
    };
  }
  if (/(team|personal|bewerb|mitarbeit|kultur|weiterbildung|kündigung|gehalt)/i.test(hay)) {
    return {
      group: 'ops',
      icon: 'team',
      tone: /(kündigung|burnout|krank)/i.test(hay) ? 'warn' : 'neutral',
      action: { kind: 'enter-room', room: 'people', floor: 2, label: 'Team' }
    };
  }
  if (/(nora|assistentin)/i.test(hay)) {
    return {
      group: 'ops',
      icon: 'nora',
      tone: 'info',
      action: { kind: 'open-nova', label: 'Nora' }
    };
  }
  return {
    group: 'ops',
    icon: 'chat',
    tone: 'neutral',
    action: { kind: 'open-modal', modal: 'news', label: 'Protokoll' }
  };
}

/** Strukturierter, interaktiver Live-Marktdraht für das Kontor-Cockpit. */
export function buildKontorLiveFeed(state, metrics, cycle) {
  if (!state) return [];
  const e = ensureEngagement(state);
  const m = metrics || computeMetrics(state);
  const cyc = cycle || { id: e.marketCycle || 'stable', name: 'Stabil', desc: 'Ausgeglichener Markt mit planbarem Wachstum.' };
  const items = [];
  const seen = new Set();

  const pushItem = (item) => {
    const key = cleanWireText(item.headline).toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push({ ...item, headline: cleanWireText(item.headline), category: cleanWireText(item.category) });
  };

  // 1. Aktives Eilangebot (Flash-Deal) sofort klickbar
  if (e.flashDeal) {
    pushItem({
      id: `flash-${e.flashDeal.id}`,
      category: 'Eilangebot',
      meta: `Nur Monat ${e.flashDeal.expiresMonth || state.month}`,
      tone: 'accent',
      icon: 'target',
      headline: `${cleanWireText(e.flashDeal.title)}: ${cleanWireText(e.flashDeal.desc)}`,
      action: { kind: 'claim-flash-deal', label: `Sichern (${Number(e.flashDeal.cost || 0).toLocaleString('de-DE')} €)` }
    });
  }

  // 2. Akute Entwicklungsrisiken vor Monatsende
  if (state.pendingHackRisk || state.pendingVibeRisk) {
    pushItem({
      id: 'risk-code',
      category: 'Technik-Warnung',
      meta: 'Handlungsbedarf',
      tone: 'bad',
      icon: 'warning',
      headline: state.pendingHackRisk
        ? 'Offene Sicherheitslücke im Produkt: vor dem Monatswechsel schließen.'
        : 'Instabiler Schnell-Code im Produkt: Stabilität vor Monatsende prüfen.',
      action: { kind: 'enter-room', room: 'lab', floor: 2, label: 'Prüfen' }
    });
  }

  // 3. Kassen-Reichweite bei negativem Monatsausblick
  const netForecast = m?.monthForecast?.net ?? m?.monthForecast?.netCash ?? m?.netMonthly ?? 0;
  if (netForecast < 0 && state.cash > 0) {
    const runway = Math.max(1, Math.floor(state.cash / Math.abs(netForecast)));
    if (runway <= 6) {
      pushItem({
        id: 'cash-runway',
        category: 'Kassen-Puls',
        meta: `${runway} Mon. Puffer`,
        tone: runway <= 3 ? 'bad' : 'warn',
        icon: 'cash',
        headline: `Bei aktuellem Monatsminus (${Math.round(netForecast).toLocaleString('de-DE')} €) reicht die Kasse ca. ${runway} Monate.`,
        action: { kind: 'open-view', view: 'costs', label: 'Ausgaben' }
      });
    }
  }

  // 4. Platzmangel im Büro
  if (m?.deskOvercrowded) {
    pushItem({
      id: 'desk-limit',
      category: 'Standort',
      meta: `${m.usedDesks}/${m.hq?.maxDesks || 0} Plätze`,
      tone: 'warn',
      icon: 'hq',
      headline: `Büro voll belegt (${m.usedDesks}/${m.hq?.maxDesks || 0} Plätze): größeres Büro oder Remote-Anteil prüfen.`,
      action: { kind: 'open-bank-tab', bankTab: 'realestate', label: 'Standorte' }
    });
  }

  // 5. Live-Marktlage (Konjunktur)
  const leftMonths = Math.max(1, Number(e.marketCycleLeft || 6));
  pushItem({
    id: `cycle-${cyc.id}`,
    category: 'Marktlage',
    meta: `${cyc.name} · ca. ${leftMonths} Mon.`,
    tone: cyc.id === 'boom' ? 'good' : cyc.id === 'crisis' ? 'bad' : 'info',
    icon: cyc.id === 'crisis' ? 'trendDown' : 'trendUp',
    headline: `${cleanWireText(cyc.desc)}`,
    action: { kind: 'open-modal', modal: 'news', label: 'Lagebild' }
  });

  // 6. Konkurrenz & Marktanteil
  const share = getMarketShare(state);
  if (state.rival?.active && share !== null && (!state.lifecycle?.enabled || state.lifecycle.hasBigCompany)) {
    pushItem({
      id: 'rival-share',
      category: 'Konkurrenz',
      meta: `${share} % Marktanteil`,
      tone: share >= 50 ? 'good' : 'neutral',
      icon: 'rivals',
      headline: `${state.rival.name} hält ${Number(state.rival.customers || 0).toLocaleString('de-DE')} Kunden gegenüber deinen ${Number(state.customers || 0).toLocaleString('de-DE')}.`,
      action: { kind: 'open-modal', modal: 'rivals', label: 'Rivalen' }
    });
  }

  // 7. Plus-Serie
  if (e.streak >= 2) {
    pushItem({
      id: `streak-${e.streak}`,
      category: 'Serie',
      meta: `${e.streak} Mon. im Plus`,
      tone: 'good',
      icon: 'trendUp',
      headline: `Starke Serie: ${e.streak} Monate in Folge mit positivem Kassenverlauf.`,
      action: { kind: 'open-modal', modal: 'races', label: 'Vergleich' }
    });
  }

  // 8. Neueste Protokoll-Einträge aus newsFeed
  const recentNews = Array.isArray(state.newsFeed) ? state.newsFeed.slice(0, 3) : [];
  recentNews.forEach((n, idx) => {
    const info = classifyNewsEntry(n);
    const sender = cleanWireText(n.sender || 'Mitteilung');
    const txt = cleanWireText(n.text || '');
    if (!txt) return;
    pushItem({
      id: `news-${n.month}-${idx}`,
      category: sender,
      meta: `Monat ${n.month}`,
      tone: info.tone,
      icon: info.icon,
      headline: txt,
      action: info.action
    });
  });

  // 9. Aktionspuls bei freien AP (damit auch Monat 1 direkt interaktiv bleibt)
  if ((state.actionsLeft || 0) > 0 && items.length < 5) {
    pushItem({
      id: `ap-pulse-${state.month}`,
      category: 'Betrieb',
      meta: `${state.actionsLeft} AP frei`,
      tone: 'neutral',
      icon: 'wrench',
      headline: state.customers === 0
        ? `Du hast ${state.actionsLeft} AP frei: Produkt verbessern oder erste Kampagne starten.`
        : `Du hast noch ${state.actionsLeft} AP in Monat ${state.month} für Ausbau, Marketing oder Team.`,
      action: { kind: 'enter-room', room: state.customers === 0 ? 'lab' : 'hype', floor: 2, label: state.customers === 0 ? 'Produkt' : 'Marketing' }
    });
  }

  return items.slice(0, 6);
}

/** Kontextbezogener Echtzeit-Wegweiser für den schwebenden Nora-Begleiter (auf jeder Ansicht). */
export function getNoraCompanionGuide(state, metrics) {
  if (!state) return null;
  const m = metrics || computeMetrics(state);
  const view = state.view || 'tower';
  const ap = state.actionsLeft || 0;
  const freeTaskReady = state.assistant?.directTaskUsedMonth !== state.month;
  const lvl = state.assistant?.level || 1;
  const actions = [];

  if (state.pendingHackRisk || state.pendingVibeRisk) {
    return {
      status: 'Achtung · Technik-Risiko',
      tone: 'bad',
      title: 'Schwachstelle vor Monatsende beheben',
      text: 'Im Produkt liegt ein offenes Risiko. Öffne die Produktentwicklung und behebe es vor dem Monatswechsel.',
      actions: [
        { kind: 'enter-room', room: 'lab', floor: 2, label: 'Zur Produktentwicklung', primary: true },
        { kind: 'open-nova', label: 'Noras Büro', primary: false }
      ]
    };
  }

  if (view === 'lab') {
    return {
      status: `Produktentwicklung · ${ap} AP frei`,
      tone: 'info',
      title: ap > 0 ? 'Produktstufe gezielt ausbauen' : 'Alle AP für diesen Monat genutzt',
      text:
        ap > 0
          ? 'Saubere Architektur senkt Kündigungen dauerhaft und sammelt 25 % Forschungszulage fürs Finanzamt. Meide riskante Abkürzungen ohne Puffer.'
          : 'Du hast deine Aktionspunkte verbraucht. Schließe den Monat ab oder kehre in die Zentrale zurück.',
      actions:
        ap > 0
          ? [
              ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Gratis-Auftrag (0 AP)', primary: false }] : []),
              { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
            ]
          : [
              { kind: 'end-month', label: 'Monat beenden', primary: true },
              { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
            ]
    };
  }

  if (view === 'hype') {
    return {
      status: `Marketing · ${ap} AP frei`,
      tone: 'info',
      title: state.customers === 0 ? 'Erste zahlende Kunden gewinnen' : 'Kundenzulauf stabil halten',
      text:
        ap > 0
          ? 'Kampagnen füllen deinen Interessenten-Trichter. Beim Monatswechsel werden daraus neue Kunden. Unten kannst du zusätzlich Kanäle feinjustieren.'
          : 'Die Aktionen für diesen Monat sind durch. Schließe den Monat ab, um die neuen Abschlüsse im Monatsbericht zu sehen.',
      actions:
        ap > 0
          ? [
              ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Gratis-Kunden (0 AP)', primary: false }] : []),
              { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
            ]
          : [{ kind: 'end-month', label: 'Monat beenden', primary: true }]
    };
  }

  if (view === 'people') {
    return {
      status: `Team & Bewerbungen · ${state.employees.length} Team`,
      tone: 'good',
      title: state.employees.length === 0 ? 'Erste Verstärkung bringt +1 AP' : 'Team weiterbilden und entlasten',
      text:
        state.employees.length === 0
          ? 'Ein Werkstudium ist günstig im Unterhalt, erhöht sofort deine Aktionspunkte auf 3 pro Monat und steigert die Betreuungskapazität.'
          : 'Klicke auf eine Personalakte für Weiterbildungen und Beförderungen. Achte auf freie Büroplätze und niedrigen Stress.',
      actions: [
        ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Top-Bewerbung anwerben (0 AP)', primary: false }] : []),
        { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
      ]
    };
  }

  if (view === 'bank') {
    return {
      status: 'Kasse & Verträge',
      tone: 'info',
      title: 'Steuern, Kapital und Büros steuern',
      text: 'Wechsle oben zwischen Steuern & Rechtsform (Forschungszulage abrufen!), Finanzierung und Bürostandorten, wenn deine Plätze knapp werden.',
      actions: [
        { kind: 'open-view', view: 'costs', label: 'Ausgaben & 3-M.-Kurve', primary: false },
        { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
      ]
    };
  }

  if (view === 'costs') {
    return {
      status: 'Ausgaben & Prognose',
      tone: (m?.monthForecast?.net ?? 0) < 0 ? 'warn' : 'good',
      title: (m?.monthForecast?.net ?? 0) < 0 ? 'Monatsminus gezielt verkleinern' : 'Kasse wächst im Plus',
      text:
        (m?.monthForecast?.net ?? 0) < 0
          ? 'Der 3-Monats-Graph zeigt deinen Puffer. Gewinne neue Kunden im Marketing oder senke Fixkosten direkt in den Karten unten.'
          : 'Deine Einnahmen decken alle laufenden Ausgaben. Nutze den Überschuss für Team-Aufbau oder Produktqualität.',
      actions: [
        { kind: 'enter-room', room: 'hype', floor: 2, label: 'Zum Marketing', primary: true },
        { kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }
      ]
    };
  }

  if (view === 'privatelife') {
    return {
      status: 'Privatleben & Rücklagen',
      tone: m.privateRunwayMonths < 3 ? 'warn' : 'info',
      title: m.privateRunwayMonths < 3 ? 'Privates Polster absichern' : 'Geschäftsführergehalt & Balance',
      text:
        m.privateRunwayMonths < 3
          ? 'Deine privaten Ersparnisse reichen weniger als 3 Monate. Prüfe dein Geschäftsführergehalt oder senke private Fixkosten.'
          : 'Achte auf Zufriedenheit und ausreichendes Privatpolster, damit du langfristig entspannt gründen kannst.',
      actions: [{ kind: 'open-view', view: 'tower', label: 'Zur Zentrale', primary: false }]
    };
  }

  // Zentrale (tower) Standard-Wegweiser
  if (ap === 0) {
    return {
      status: `Monat ${state.month} bereit`,
      tone: 'good',
      title: 'Alle AP genutzt: Monat abschließen',
      text: freeTaskReady
        ? 'Du hast noch Noras kostenlosen 0-AP-Auftrag frei. Danach schließt „Monat beenden“ den Monat ab und zeigt deinen Monatsbericht.'
        : 'Alle Aktionspunkte sind eingesetzt. Schließe jetzt den Monat ab, um Einnahmen, neue Kunden und deinen Monatsbericht zu erhalten.',
      actions: [
        { kind: 'end-month', label: 'Monat beenden', primary: true },
        ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Gratis-Auftrag (0 AP)', primary: false }] : [])
      ]
    };
  }

  if (freeTaskReady && state.customers === 0 && !state.isRealEstateStartup) {
    return {
      status: `Monat ${state.month} · ${ap} AP frei`,
      tone: 'good',
      title: 'Start-Tipp: Erst Gratis-Auftrag, dann Kampagne',
      text: `Hol dir zuerst kostenlos +${3 + lvl * 2} Kunden über mich (0 AP) und setze deine ${ap} AP danach in Marketing oder Produktentwicklung ein.`,
      actions: [
        { kind: 'nora-direct-scout', label: `Gratis +${3 + lvl * 2} Kunden (0 AP)`, primary: true },
        { kind: 'enter-room', room: 'hype', floor: 2, label: 'Marketing', primary: false },
        { kind: 'enter-room', room: 'lab', floor: 2, label: 'Produkt', primary: false }
      ]
    };
  }

  if (m.rndRefundAvailable >= 500) {
    actions.push({ kind: 'open-bank-tab', bankTab: 'taxes', label: `Zulage (+${m.rndRefundAvailable.toLocaleString('de-DE')} €)`, primary: true });
  }
  if (state.employees.length === 0 && state.cash >= 7000 && state.customers >= 8) {
    return {
      status: `Wachstums-Chance · ${ap} AP frei`,
      tone: 'good',
      title: 'Erste Kraft im Team einstellen (+1 AP)',
      text: 'Mit einem Werkstudium steigerst du deine Aktionspunkte dauerhaft auf 3 pro Monat und verhinderst Engpässe bei der Kundenbetreuung.',
      actions: [
        { kind: 'enter-room', room: 'people', floor: 2, label: 'Team öffnen', primary: true },
        ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Gratis-Auftrag (0 AP)', primary: false }] : [])
      ]
    };
  }

  return {
    status: `Monat ${state.month} · ${ap} AP frei`,
    tone: 'info',
    title: 'Nächster empfohlener Schritt',
    text: freeTaskReady
      ? `Du hast noch ${ap} AP und meinen Gratis-Auftrag (0 AP) frei. Baue Produkt, Marketing oder Team gezielt aus.`
      : `Du hast noch ${ap} AP frei. Verbessere dein Produkt, starte eine Kampagne oder prüfe deine Kassenlage.`,
    actions: [
      ...actions,
      { kind: 'enter-room', room: state.customers < 15 ? 'hype' : 'lab', floor: 2, label: state.customers < 15 ? 'Marketing' : 'Produkt', primary: actions.length === 0 },
      ...(freeTaskReady ? [{ kind: 'open-nova', label: 'Gratis-Auftrag (0 AP)', primary: false }] : [{ kind: 'open-view', view: 'costs', label: 'Ausgaben', primary: false }])
    ].slice(0, 3)
  };
}
