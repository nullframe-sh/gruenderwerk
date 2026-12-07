// Balancing-Simulation ohne Browser: spielt mehrere einfache Strategien über N Monate
// und zeigt, ob Entscheidungen (Team, Marketing, Entwicklung) sich auszahlen.
//
//   node tools/balance-sim.mjs                      # Indie-Gaming-Studio, 36 Monate
//   node tools/balance-sim.mjs saas-tool 48         # andere Geschäftsidee, 48 Monate
//   node tools/balance-sim.mjs gaming-studio 36 X   # anderer Zufalls-Seed (Standard: BALANCE)
//
// Derselbe Monatsabschluss wie im Browser. Ereignisse werden mit möglichst
// kleiner Kassenwirkung entschieden. Bezahlbare Optionen gehen vor.
// Aktive Strategien holen Kapitelprämien ab.
// Die beiden Wachstumsstrategien versichern bei tragfähigem Cashflow den Betrieb.

import { createNewGame, computeMetrics, executeRoomAction, getApplicantContracts, getIntroCampaignCost, hireApplicant, rentHqProperty, resolveInvestorOffer, resolveWorldEvent } from '../public/js/engine.js';
import { initEngagement } from '../public/js/engagement.js';
import { toggleInsurance } from '../public/js/masterplan.js';
import { endMonth, getMonthForecast } from '../public/js/month_flow.js';
import { claimStoryChapter, getCurrentStoryChapter } from '../public/js/v22_onboarding_rivals.js';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPORT_MONTHS = new Set([1, 2, 3, 6, 9, 12, 18, 24, 30, 36, 48, 60]);

function spendAp(g, pick) {
  for (let guard = 0; g.actionsLeft > 0 && guard < 8; guard++) {
    const [room, id] = pick(g);
    if (!executeRoomAction(g, room, id)?.ok) break;
  }
}

function canSpend(g, cost, metrics) {
  const reserve = Math.max(1500, 500 - getMonthForecast(g, metrics).net);
  return g.actionsLeft > 0 && g.cash >= cost + reserve;
}

function developAndMarket(g) {
  const metrics = computeMetrics(g);
  if (!g.engagement.mp45.insurance && metrics.valuation >= 400000 && getMonthForecast(g, metrics).net >= 900) {
    toggleInsurance(g);
  }
  if (g.productLevel < 12 && canSpend(g, metrics.baseDevCost, metrics)) {
    executeRoomAction(g, 'lab', 'solid-build');
  }
  const cost = getIntroCampaignCost(g);
  for (let i = 0; i < 3; i++) {
    const current = computeMetrics(g);
    if (g.customers >= current.supportCapacity * 1.15 || !canSpend(g, cost, current)) break;
    if (!executeRoomAction(g, 'hype', 'social').ok) break;
  }
}

const strategies = {
  'Nichts tun': () => {},
  'Nur entwickeln': (g) => spendAp(g, () => ['lab', 'solid-build']),
  'Entwickeln + Kampagne': developAndMarket,
  'Früh einstellen': (g) => {
    const metrics = computeMetrics(g);
    const teamSize = g.employees.length;
    if (g.month >= 3 && teamSize < 2 && g.customers >= metrics.supportCapacity * (teamSize ? 0.7 : 0.4)) {
      const candidate = g.applicantPool.find((app) => app.role === 'support' && app.seniority === 0);
      const student = candidate && getApplicantContracts(candidate).find((offer) => offer.id === 'student');
      if (student && canSpend(g, 900 + student.employerCost, metrics)) hireApplicant(g, candidate.id, 'student');
    }
    developAndMarket(g);
  },
  'Skalieren (Team + Ausbau)': (g) => {
    const metrics = computeMetrics(g);
    const teamSize = g.employees.length;
    // Büro mitwachsen lassen, sobald Schreibtische knapp werden oder Kundschaft wächst
    if (g.realEstate.hqId === 'coworking' && (teamSize >= 3 || g.customers >= 280) && g.cash >= 18000) {
      rentHqProperty(g, 'loft');
    } else if (g.realEstate.hqId === 'loft' && (teamSize >= 9 || g.customers >= 650) && g.cash >= 55000) {
      rentHqProperty(g, 'campus');
    }
    // Personal aufbauen (bis 6 Mitarbeitende, Support + Vertrieb/Entwicklung)
    if (g.month >= 3 && teamSize < 6 && g.customers >= metrics.supportCapacity * (teamSize ? 0.55 : 0.35)) {
      const mNow = computeMetrics(g);
      const preferred = g.applicantPool.find((app) => app.role === 'support' && app.seniority === 0)
        || g.applicantPool.find((app) => app.role === 'sales' || app.role === 'support')
        || g.applicantPool[0];
      if (preferred && mNow.freeDesks > 0) {
        const offers = getApplicantContracts(preferred);
        const pickOffer = teamSize < 2
          ? (offers.find((o) => o.id === 'student') || offers[0])
          : offers[0];
        if (pickOffer && canSpend(g, 900 + pickOffer.employerCost, mNow)) {
          hireApplicant(g, preferred.id, pickOffer.id);
        }
      }
    }
    // Infrastruktur und neue Märkte ausbauen, sobald Kapazität gut ausgelastet ist
    const mScale = computeMetrics(g);
    if (g.customers >= mScale.supportCapacity * 0.72 && canSpend(g, mScale.scalingPricing.infraSmallCost, mScale)) {
      executeRoomAction(g, 'scale', 'infra-small');
    }
    const mMarket = computeMetrics(g);
    if (g.markets < 3 && g.month >= 16 && canSpend(g, mMarket.scalingPricing.newMarketCost, mMarket)) {
      executeRoomAction(g, 'scale', 'new-market');
    }
    developAndMarket(g);
  }
};

function resolveChoices(g) {
  const event = g.pendingEventModal;
  const cashBefore = g.cash;
  let choiceLabel;
  if (event) {
    const cost = (choice) => {
      const cashDelta = choice.fx?.cash || 0;
      if (cashDelta < -g.cash) return Infinity;
      return Math.abs(cashDelta) + (choice.gamble ? 1_000_000 : 0);
    };
    let index = 0;
    if (!event.id?.startsWith('fork-')) {
      for (let i = 1; i < event.choices.length; i++) {
        if (cost(event.choices[i]) < cost(event.choices[index])) index = i;
      }
    }
    choiceLabel = event.choices[index].label;
    resolveWorldEvent(g, index);
  }
  if (!g.gameOver && g.pendingInvestorModal) resolveInvestorOffer(g, 'decline');
  return event ? { id: event.id, label: choiceLabel, cashDelta: g.cash - cashBefore } : null;
}

function claimReadyChapter(g) {
  const metrics = computeMetrics(g);
  const chapter = getCurrentStoryChapter(g, metrics);
  if (chapter.ready) {
    claimStoryChapter(g, metrics, chapter.chapter.id);
    getCurrentStoryChapter(g, computeMetrics(g));
  }
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

export function runBalanceScenarios({ ideaId = 'gaming-studio', months = 36, seed = 'BALANCE' } = {}) {
  if (!Number.isSafeInteger(months) || months < 1) throw new RangeError('Monate müssen eine positive ganze Zahl sein.');
  return Object.entries(strategies).map(([label, strategy]) => {
    const g = createNewGame({ mode: 'casual', ideaId, incorporateImmediate: true, groupCode: seed });
    initEngagement(g);
    const active = label !== 'Nichts tun';
    const rows = [];
    if (active) getCurrentStoryChapter(g, computeMetrics(g));
    for (let i = 0; i < months; i++) {
      strategy(g);
      const { report } = endMonth(g);
      const row = {
        month: report.firstMonth,
        cash: g.cash,
        customers: g.customers,
        forecast: report.forecast,
        actual: report.cashDelta,
        level: g.productLevel,
        employees: g.employees.length,
        valuation: computeMetrics(g).valuation,
        choice: g.gameOver ? null : resolveChoices(g),
        terminalReason: g.gameOver ? g.gameOverReason : null,
        illnessDecision: Boolean(g.pendingIllnessChoice)
      };
      rows.push(row);
      if (g.gameOver || g.pendingIllnessChoice) break;
      if (active) claimReadyChapter(g);
    }
    return { label, rows, errorMedian: median(rows.map((row) => Math.abs(row.actual - row.forecast))) };
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ideaId = process.argv[2] || 'gaming-studio';
  const months = Number(process.argv[3] || 36);
  const seed = process.argv[4] || 'BALANCE';
  const pad = (v, n) => String(Math.round(v)).padStart(n);
  for (const { label, rows, errorMedian } of runBalanceScenarios({ ideaId, months, seed })) {
    console.log(`\n== ${label} (${ideaId})`);
    console.log(' Mon |     Kasse | Kunden | Netto/M. angezeigt | Kasse real +/- | Stufe | Team |   Firmenwert');
    for (const row of rows) {
      if (REPORT_MONTHS.has(row.month) || row.terminalReason) {
        console.log(`${pad(row.month, 4)} | ${pad(row.cash, 9)} | ${pad(row.customers, 6)} | ${pad(row.forecast, 18)} | ${pad(row.actual, 14)} | ${pad(row.level, 5)} | ${pad(row.employees, 4)} | ${pad(row.valuation, 12)}`);
      }
      if (row.terminalReason) {
        console.log(`Spielende in Monat ${row.month}: ${row.terminalReason}`);
        if (row.choice) console.log(`Entscheidung nach dem Abschluss: ${row.choice.id} (${Math.round(row.choice.cashDelta)} €)`);
      }
      if (row.illnessDecision) console.log(`Simulation in Monat ${row.month} bei einer Krankheitsentscheidung unterbrochen`);
    }
    console.log(`Absolute Abweichung von der Kassenprognose (Median): ${Math.round(errorMedian)} €/Monat`);
  }
}
