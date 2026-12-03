// Balancing-Simulation ohne Browser: spielt mehrere einfache Strategien über N Monate
// und zeigt, ob Entscheidungen (Team, Marketing, Entwicklung) sich auszahlen.
//
//   node tools/balance-sim.mjs                      # Indie-Gaming-Studio, 36 Monate
//   node tools/balance-sim.mjs saas-tool 48         # andere Geschäftsidee, 48 Monate
//   node tools/balance-sim.mjs gaming-studio 36 X   # anderer Zufalls-Seed (Standard: BALANCE)
//
// Blockierende Dialoge (Ereignisse, Investoren, Weggabelungen) werden wie in den Tests verworfen,
// die Ergebnisse zeigen also den Kern-Kreislauf ohne Spieler-Entscheidungen in Dialogen.

import { createNewGame, advanceMonth, computeMetrics, executeRoomAction, hireApplicant } from '../public/js/engine.js';

const ideaId = process.argv[2] || 'gaming-studio';
const months = Number(process.argv[3] || 36);
// groupCode is the engine's PRNG seed; without it every run differs.
const seed = process.argv[4] || 'BALANCE';
const REPORT_MONTHS = new Set([1, 2, 3, 6, 9, 12, 18, 24, 30, 36, 48, 60]);

function act(g, room, id) {
  try {
    return executeRoomAction(g, room, id)?.ok === true;
  } catch {
    return false;
  }
}

function spendAp(g, pick) {
  for (let guard = 0; g.actionsLeft > 0 && guard < 8; guard++) {
    const [room, id] = pick(g);
    if (!act(g, room, id)) break;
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

function clearPrompts(g) {
  for (const key of Object.keys(g)) {
    if (key.startsWith('pending') && g[key] && typeof g[key] === 'object') g[key] = null;
  }
}

const pad = (v, n) => String(v).padStart(n);

for (const [label, strategy] of Object.entries(strategies)) {
  const g = createNewGame({ mode: 'casual', ideaId, incorporateImmediate: true, groupCode: seed });
  const gaps = [];
  console.log(`\n== ${label} (${ideaId})`);
  console.log(' Mon |     Kasse | Kunden | Netto/M. angezeigt | Kasse real +/- | Stufe | Team |   Firmenwert');
  for (let i = 0; i < months; i++) {
    strategy(g);
    const shown = computeMetrics(g).netCashflow;
    const before = g.cash;
    advanceMonth(g);
    clearPrompts(g);
    const real = g.cash - before;
    if (i >= 12) gaps.push(real - shown);
    const done = g.month - 1;
    if (REPORT_MONTHS.has(done) || g.gameOver) {
      const m = computeMetrics(g);
      console.log(
        `${pad(done, 4)} | ${pad(Math.round(g.cash), 9)} | ${pad(Math.round(g.customers), 6)} | ${pad(Math.round(shown), 18)} | ${pad(Math.round(real), 14)} | ${pad(g.productLevel, 5)} | ${pad(g.employees.length, 4)} | ${pad(Math.round(m.valuation), 12)}`
      );
    }
    if (g.gameOver) {
      console.log(`Spielende in Monat ${done}: ${g.gameOverReason}`);
      break;
    }
  }
  if (gaps.length) {
    const sorted = [...gaps].sort((a, b) => a - b);
    console.log(`Abweichung real minus angezeigt ab Monat 13 (Median): ${Math.round(sorted[Math.floor(sorted.length / 2)])} €/Monat`);
  }
}
