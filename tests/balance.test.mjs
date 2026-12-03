import test from 'node:test';
import assert from 'node:assert/strict';
import { createNewGame, advanceMonth, computeMetrics, executeRoomAction } from '../public/js/engine.js';
import { initEngagement } from '../public/js/engagement.js';
import { endMonth, endMonths, getMonthForecast } from '../public/js/month_flow.js';
import { claimStoryChapter, getCurrentStoryChapter, runRivalAttack, processV22Monthly } from '../public/js/v22_onboarding_rivals.js';
import { computeTargetPhaseIndex } from '../public/js/progression.js';

function playMonths(seed, months) {
  const g = createNewGame({ mode: 'casual', ideaId: 'gaming-studio', incorporateImmediate: true, groupCode: seed });
  for (let i = 0; i < months; i++) {
    if (g.actionsLeft > 0) executeRoomAction(g, 'hype', 'social');
    advanceMonth(g);
    g.pendingEventModal = null;
    g.pendingInvestorModal = null;
  }
  return g;
}

test('B6: gleicher Seed ergibt denselben Spielverlauf, auch mit Rivalen-Zufall', () => {
  const a = playMonths('DETERMINISMUS', 18);
  const b = playMonths('DETERMINISMUS', 18);
  assert.equal(a.cash, b.cash);
  assert.equal(a.customers, b.customers);
  assert.deepEqual(a.v22?.rivals?.log, b.v22?.rivals?.log);

  const c = playMonths('ANDERER-SEED', 18);
  assert.notEqual(`${a.cash}/${a.customers}`, `${c.cash}/${c.customers}`);

  // Rivalen-Angriff und monatlicher Gegenangriff ziehen ebenfalls aus dem Seed
  const g1 = createNewGame({ mode: 'casual', ideaId: 'gaming-studio', groupCode: 'RIVALE' });
  const g2 = createNewGame({ mode: 'casual', ideaId: 'gaming-studio', groupCode: 'RIVALE' });
  for (const g of [g1, g2]) {
    g.cash = 50000;
    g.actionsLeft = 3;
    g.month = 6;
    runRivalAttack(g, 'rival-local', 'poach-customers');
    for (let i = 0; i < 6; i++) processV22Monthly(g, null);
  }
  assert.deepEqual(g1.v22.rivals.log, g2.v22.rivals.log);
  assert.equal(g1.rngCalls, g2.rngCalls);
});

function makeMonthGame() {
  const game = createNewGame({ mode: 'casual', ideaId: 'gaming-studio', incorporateImmediate: true, groupCode: 'MONATSBUCH' });
  initEngagement(game);
  return game;
}

function assertReconciled(report) {
  const sum = report.entries.reduce((total, entry) => total + entry.amount, 0);
  assert.ok(Math.abs(report.cashDelta - sum) < 0.01);
  assert.equal(report.cashAfter - report.cashBefore, report.cashDelta);
  assert.ok(!report.entries.some((entry) => entry.label === 'Weitere Buchungen'));
}

test('Monatsabschluss bucht die Privatentnahme passend zur Prognose', () => {
  const game = makeMonthGame();
  game.privateLife.savings = 0;
  game.privateLife.ceoGrossSalary = 0;
  const forecast = getMonthForecast(game);
  const topUp = forecast.entries.find((entry) => entry.label === 'Privatentnahme');
  assert.ok(topUp?.amount < 0);
  const { report } = endMonth(game);
  assert.deepEqual(report.entries.find((entry) => entry.label === 'Privatentnahme'), topUp);
  assert.equal(report.forecast, forecast.net);
  assert.equal(report.cashDelta, forecast.net);
  assert.equal(report.savingsAfter, game.privateLife.savings);
  assertReconciled(report);
});

test('Quartalszahlung berücksichtigt vorhandene Steuerrücklage in Prognose und Buchung', () => {
  const game = makeMonthGame();
  game.month = 3;
  Object.assign(game.taxes, { autoReserve: false, taxReserve: 250, accruedTaxDue: 1250 });
  const forecast = getMonthForecast(game);
  const payment = { label: 'Steuerzahlung', amount: -1000 };
  assert.deepEqual(forecast.entries.find((entry) => entry.label === payment.label), payment);
  const { report } = endMonth(game);
  assert.deepEqual(report.entries.find((entry) => entry.label === payment.label), payment);
  assertReconciled(report);
});

test('Vorspulen führt die Nebensysteme monatlich aus und fasst die Buchungen zusammen', () => {
  const batch = makeMonthGame();
  const single = makeMonthGame();
  batch.engagement.phaseIdx = single.engagement.phaseIdx = 3;
  const { monthsAdvanced, report } = endMonths(batch, 3);
  const singles = [endMonth(single).report, endMonth(single).report, endMonth(single).report];
  assert.equal(monthsAdvanced, 3);
  assert.equal(batch.cash, single.cash);
  assert.equal(batch.customers, single.customers);
  assert.deepEqual(batch.engagement.goals, single.engagement.goals);
  assert.equal(report.forecast, singles.reduce((sum, item) => sum + item.forecast, 0));
  assert.equal(report.firstMonth, 1);
  assert.equal(report.lastMonth, 3);
  assertReconciled(report);
});

test('Vorspulen lässt eine offene strategische Weggabelung zur Entscheidung stehen', () => {
  const game = makeMonthGame();
  game.pendingEventModal = { id: 'fork-office' };
  const result = endMonths(game, 12);
  assert.equal(result.monthsAdvanced, 0);
  assert.equal(result.stoppedForEvent, true);
  assert.equal(result.report, null);
});

test('Kapitelstart übernimmt den aktuellen Kundenstand als Ausgangspunkt', () => {
  const game = makeMonthGame();
  game.month = 3;
  game.customers = 40;
  const first = getCurrentStoryChapter(game, computeMetrics(game));
  assert.ok(claimStoryChapter(game, computeMetrics(game), first.chapter.id).ok);
  const second = getCurrentStoryChapter(game, computeMetrics(game));
  assert.equal(second.progressText, '0 / 15 neue Kunden');
  assert.equal(claimStoryChapter(game, computeMetrics(game), second.chapter.id).ok, false);
  game.customers = 55;
  assert.equal(getCurrentStoryChapter(game, computeMetrics(game)).ready, true);
  assert.equal(computeTargetPhaseIndex(game), 0);
});
