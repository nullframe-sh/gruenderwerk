// Balancing-Simulation ohne Browser: spielt mehrere einfache Strategien über N Monate
// und zeigt, ob Entscheidungen (Team, Marketing, Entwicklung) sich auszahlen.
//
//   node tools/balance-sim.mjs                      # Indie-Gaming-Studio, 36 Monate
//   node tools/balance-sim.mjs saas-tool 48         # andere Geschäftsidee, 48 Monate
//   node tools/balance-sim.mjs gaming-studio 36 X   # anderer Zufalls-Seed (Standard: BALANCE)
//
// Derselbe Monatsabschluss wie im Browser. Bei Ereignissen gilt die erste Wahl,
// Beteiligungsangebote werden abgelehnt. Aktive Strategien holen Kapitelprämien ab.

import { createNewGame, computeMetrics, executeRoomAction, hireApplicant, resolveInvestorOffer, resolveWorldEvent } from '../public/js/engine.js';
import { initEngagement } from '../public/js/engagement.js';
import { endMonth } from '../public/js/month_flow.js';
import { claimStoryChapter, getCurrentStoryChapter } from '../public/js/v22_onboarding_rivals.js';

const ideaId = process.argv[2] || 'gaming-studio';
const months = Number(process.argv[3] || 36);
// groupCode is the engine's PRNG seed; without it every run differs.
const seed = process.argv[4] || 'BALANCE';
const REPORT_MONTHS = new Set([1, 2, 3, 6, 9, 12, 18, 24, 30, 36, 48, 60]);

function spendAp(g, pick) {
  for (let guard = 0; g.actionsLeft > 0 && guard < 8; guard++) {
    const [room, id] = pick(g);
    if (!executeRoomAction(g, room, id)?.ok) break;
  }
}

const strategies = {
  'Nichts tun': () => {},
  'Nur entwickeln': (g) => spendAp(g, () => ['lab', 'solid-build']),
  'Entwickeln + Kampagne': (g) => spendAp(g, (s) => (s.month % 2 ? ['lab', 'solid-build'] : ['hype', 'social'])),
  'Früh einstellen': (g) => {
    if (g.month >= 3 && g.employees.length < 2 && g.applicantPool?.length) {
      const dev = g.applicantPool.find((a) => a.role === 'dev') || g.applicantPool[0];
      hireApplicant(g, dev.id);
    }
    spendAp(g, (s) => (s.month % 2 ? ['lab', 'solid-build'] : ['hype', 'social']));
  }
};

function resolveChoices(g) {
  g.pendingReportModal = null;
  if (g.pendingEventModal) resolveWorldEvent(g, 0);
  if (!g.gameOver && g.pendingInvestorModal) resolveInvestorOffer(g, 'decline');
}

function claimReadyChapter(g) {
  const metrics = computeMetrics(g);
  const chapter = getCurrentStoryChapter(g, metrics);
  if (chapter.ready) {
    claimStoryChapter(g, metrics, chapter.chapter.id);
    getCurrentStoryChapter(g, computeMetrics(g));
  }
}

const pad = (v, n) => String(v).padStart(n);

for (const [label, strategy] of Object.entries(strategies)) {
  const g = createNewGame({ mode: 'casual', ideaId, incorporateImmediate: true, groupCode: seed });
  initEngagement(g);
  const active = strategy !== strategies['Nichts tun'];
  if (active) getCurrentStoryChapter(g, computeMetrics(g));
  const gaps = [];
  console.log(`\n== ${label} (${ideaId})`);
  console.log(' Mon |     Kasse | Kunden | Netto/M. angezeigt | Kasse real +/- | Stufe | Team |   Firmenwert');
  for (let i = 0; i < months; i++) {
    strategy(g);
    const { report } = endMonth(g);
    const { forecast: shown, cashDelta: real, firstMonth: done } = report;
    gaps.push(Math.abs(real - shown));
    if (REPORT_MONTHS.has(done) || g.gameOver) {
      const m = computeMetrics(g);
      console.log(
        `${pad(done, 4)} | ${pad(Math.round(g.cash), 9)} | ${pad(Math.round(g.customers), 6)} | ${pad(Math.round(shown), 18)} | ${pad(Math.round(real), 14)} | ${pad(g.productLevel, 5)} | ${pad(g.employees.length, 4)} | ${pad(Math.round(m.valuation), 12)}`
      );
    }
    if (!g.gameOver) resolveChoices(g);
    if (g.gameOver) {
      console.log(`Spielende in Monat ${done}: ${g.gameOverReason}`);
      break;
    }
    if (active) claimReadyChapter(g);
    if (g.pendingIllnessChoice) {
      console.log(`Simulation in Monat ${done} unterbrochen: Entscheidung bei schwerer Erkrankung`);
      break;
    }
  }
  if (gaps.length) {
    const sorted = [...gaps].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    console.log(`Absolute Abweichung von der Kassenprognose (Median): ${Math.round(median)} €/Monat`);
  }
}
