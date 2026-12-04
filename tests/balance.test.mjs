import test from 'node:test';
import assert from 'node:assert/strict';
import { createNewGame, advanceMonth, computeMetrics, executeRoomAction, getAutomationSprint, getApplicantContracts, getAssistantAdvice, hireApplicant, resolveWorldEvent, runAutomationApSprint, updateEmployeeProfile } from '../public/js/engine.js';
import { buildDramaEventById, describeFx } from '../public/js/drama.js';
import { computeCashVisualModel, renderCashForecastSVG } from '../public/js/charts.js';
import { initEngagement, buildKontorLiveFeed, classifyNewsEntry, getNoraCompanionGuide } from '../public/js/engagement.js';
import { endMonth, endMonths, getMonthForecast } from '../public/js/month_flow.js';
import { GUILD_CATALOG, TUTORIAL_STEPS, claimStoryChapter, getCurrentStoryChapter, getRoomUnlockChapter, runRivalAttack, processV22Monthly } from '../public/js/v22_onboarding_rivals.js';
import { computeTargetPhaseIndex } from '../public/js/progression.js';
import { runBalanceScenarios } from '../tools/balance-sim.mjs';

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

test('Noras automatische Forschungszulage ist in der Kassenprognose enthalten', () => {
  const game = makeMonthGame();
  game.assistant.autopilots.autoTaxGrants = true;
  game.taxes.rndPoolSpend = 3600;
  const entry = { label: 'Automatische Forschungszulage', amount: 900 };
  const forecast = getMonthForecast(game);
  assert.deepEqual(forecast.entries.find((item) => item.label === entry.label), entry);
  const { report } = endMonth(game);
  assert.deepEqual(report.entries.find((item) => item.label === entry.label), entry);
  assert.equal(report.cashDelta, forecast.net);
  assertReconciled(report);
});

test('Der private Monatsabschluss bucht laufenden Haushalt und ETF-Sparrate je einmal', () => {
  const game = makeMonthGame();
  game.privateLife.deep.etfMonthly = 100;
  const m = computeMetrics(game);
  const before = game.privateLife.savings;
  const { report } = endMonth(game);
  assert.equal(report.savingsAfter, before + m.priv.monthlySavingsDelta - 100);
  assert.equal(game.privateLife.deep.etfBalance, 101);
});

test('Insolvenz wird nach allen laufenden Zahlungen geprüft und der Endstand wird gespeichert', () => {
  const surviving = makeMonthGame();
  surviving.cash = 3000;
  surviving.engagement.perks.push('cost_fox');
  const before = surviving.history.length;
  const result = endMonth(surviving);
  assert.equal(result.gameOver, false);
  assert.equal(result.report.cashAfter, 372);
  assert.equal(surviving.history.length, before + 1);
  assert.equal(surviving.history.at(-1).cash, 372);
  assertReconciled(result.report);

  const insolvent = makeMonthGame();
  insolvent.cash = 100;
  const finalMonth = endMonth(insolvent);
  assert.equal(finalMonth.reason, 'bankrupt');
  assert.equal(finalMonth.report.bankrupt, true);
  assert.equal(finalMonth.report.lastMonth, 1);
  assertReconciled(finalMonth.report);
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

test('Jahres-Vorspulen hält an Entscheidungen aus den Nebensystemen', () => {
  const game = makeMonthGame();
  game.pendingEventModal = { id: 'drama-water-damage-5' };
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

test('Räume öffnen sich im neuen Einsteiger-Spiel mit Kapiteln, ältere Spielstände bleiben zugänglich', () => {
  const game = makeMonthGame();
  for (const room of ['lab', 'hype', 'people', 'bank']) assert.equal(getRoomUnlockChapter(game, room), 0);
  assert.equal(getRoomUnlockChapter(game, 'cafe'), 2);
  assert.equal(getRoomUnlockChapter(game, 'impact'), 6);
  game.v22.story.claimedChapters.push('ch1-first-month', 'ch2-customers');
  assert.equal(getRoomUnlockChapter(game, 'cafe'), 0);
  game.v22.uiMode = 'pro';
  assert.equal(getRoomUnlockChapter(game, 'impact'), 0);
  game.v22.uiMode = 'beginner';
  delete game.guidedRooms;
  assert.equal(getRoomUnlockChapter(game, 'impact'), 0);
});

test('Automatisierungs-Sprint ist jährlich verfügbar und kostet beim nächsten Mal mehr', () => {
  const game = makeMonthGame();
  const first = getAutomationSprint(game);
  assert.equal(first.wait, 0);
  assert.ok(runAutomationApSprint(game).ok);
  game.month = 12;
  assert.equal(runAutomationApSprint(game).ok, false);
  game.month = 13;
  const second = getAutomationSprint(game);
  assert.equal(second.wait, 0);
  assert.equal(second.cost, 1.5 * first.cost);
  delete game.operations.sprintUses;
  assert.deepEqual(getAutomationSprint(game), second);
});

test('Ein alter Aktionsdialog wird nach dem Laden zur Rückmeldung im Raum', () => {
  const game = makeMonthGame();
  game.view = 'lab';
  game.pendingReportModal = { title: 'Altes Ergebnis', kpis: [] };
  computeMetrics(game);
  assert.equal(game.pendingReportModal, undefined);
  assert.equal(game.lastRoomAction.roomId, 'lab');
  assert.equal(game.lastRoomAction.title, 'Altes Ergebnis');
  assert.ok(executeRoomAction(game, 'lab', 'solid-build').ok);
  assert.equal(game.lastRoomAction.month, game.month);
  assert.notEqual(game.lastRoomAction.title, 'Altes Ergebnis');
});

test('Entwicklungsfehler werden beim Monatsabschluss wirksam oder vorher behoben', () => {
  const game = makeMonthGame();
  game.productLevel = 5;
  game.developmentRiskMonth = game.month;
  game.pendingHackRisk = true;
  const result = endMonth(game);
  assert.equal(game.productLevel, 4);
  assert.match(result.report.notes[0], /Schnellschuss/);
  assert.equal(game.pendingHackRisk, false);

  game.developmentRiskMonth = game.month;
  game.pendingHackRisk = true;
  assert.ok(executeRoomAction(game, 'lab', 'solid-build').ok);
  const repaired = endMonth(game);
  assert.equal(game.productLevel, 5);
  assert.deepEqual(repaired.report.notes, []);
});

test('Werkstudium verbessert Betreuung und erhöht das AP-Kontingent zum angezeigten Preis', () => {
  const game = makeMonthGame();
  endMonth(game);
  const applicant = game.applicantPool.find((candidate) => candidate.role === 'support' && candidate.seniority === 0);
  const offer = getApplicantContracts(applicant).find((contract) => contract.id === 'student');
  const before = computeMetrics(game);
  const actionsLeft = game.actionsLeft;
  const hiring = hireApplicant(game, applicant.id, offer.id);
  assert.ok(hiring.ok);
  const after = computeMetrics(game);
  assert.ok(after.supportCapacity > before.supportCapacity);
  assert.equal(after.maxAp, before.maxAp + 1);
  assert.equal(game.actionsLeft, actionsLeft);
  assert.equal(after.totalPersonnelCost - before.totalPersonnelCost, offer.employerCost);
  updateEmployeeProfile(game, hiring.employee.id, { hoursPct: 100 });
  assert.equal(hiring.employee.hoursPct, 50);
});

test('Frühe Einstellungen schlagen Solo-Läufe in Gaming, Software und Immobilien', () => {
  for (const ideaId of ['gaming-studio', 'ki-suite', 'immo-bestand']) {
    for (const seed of ['BALANCE', 'SEED2']) {
      const [idle, development, solo, team] = runBalanceScenarios({ ideaId, seed, months: 24 });
      const scenario = `${ideaId}/${seed}`;
      const firstHire = team.rows.find((row) => row.employees > 0)?.month;
      assert.ok(firstHire >= 3 && firstHire <= 6, scenario);
      assert.equal(team.rows.at(-1).month, 24, scenario);
      assert.equal(team.rows.at(-1).terminalReason, null, scenario);
      for (const withoutTeam of [idle, development, solo]) {
        const month12 = withoutTeam.rows[11];
        const month24 = withoutTeam.rows[23];
        assert.ok(!month12 || month12.valuation < 500000, scenario);
        assert.ok(!month24 || month24.terminalReason || team.rows[23].valuation > month24.valuation, scenario);
      }
      assert.ok(team.errorMedian < 50, scenario);
      if (ideaId !== 'immo-bestand') assert.ok(idle.rows.at(-1).month <= 12, scenario);
    }
  }
});

test('B12: Gemeinwohl-Entscheidungen zeigen Vorschau und verändern Gemeinwohl-Faktor und Monatsbericht', () => {
  const posFx = describeFx({ impactAdd: 0.14 });
  const negFx = describeFx({ impactAdd: -0.1 });
  assert.deepEqual(posFx.map((x) => [x.text, x.good]), [['Gemeinwohl +0,14×', true]]);
  assert.deepEqual(negFx.map((x) => [x.text, x.good]), [['Gemeinwohl -0,10×', false]]);

  const fairGame = makeMonthGame('B12-FAIR');
  const cheapGame = makeMonthGame('B12-CHEAP');
  endMonth(fairGame);
  endMonth(cheapGame);
  const startImpact = computeMetrics(fairGame).impactMultiplier;

  fairGame.pendingEventModal = buildDramaEventById(fairGame, 'common-good-supplier');
  cheapGame.pendingEventModal = buildDramaEventById(cheapGame, 'common-good-supplier');
  assert.ok(fairGame.pendingEventModal && cheapGame.pendingEventModal);

  resolveWorldEvent(cheapGame, 0);
  resolveWorldEvent(fairGame, 1);

  assert.ok(cheapGame.cash > fairGame.cash);
  assert.ok(computeMetrics(fairGame).impactMultiplier > startImpact);
  assert.ok(computeMetrics(cheapGame).impactMultiplier < startImpact);

  const fairReport = endMonth(fairGame).report;
  const cheapReport = endMonth(cheapGame).report;
  assert.equal(fairReport.impactBefore, startImpact);
  assert.ok(fairReport.impactAfter > fairReport.impactBefore);
  assert.equal(cheapReport.impactBefore, startImpact);
  assert.ok(cheapReport.impactAfter < cheapReport.impactBefore);
});

test('Live-Marktdraht: liefert bereinigte, priorisierte und anklickbare Meldungen', () => {
  const g = makeMonthGame('LIVE-WIRE');
  g.pendingHackRisk = true;
  g.engagement.flashDeal = {
    id: 'fd_leads',
    title: '⚡ Flash-Deal: Messe-Restplätze',
    desc: '+18 Interessenten für 1.200 €!',
    cost: 1200,
    expiresMonth: g.month
  };
  const m = computeMetrics(g);
  m.monthForecast = getMonthForecast(g, m);
  const feed = buildKontorLiveFeed(g, m, { id: 'boom', name: 'Boom', desc: 'Starke Nachfrage im Markt.' });

  assert.ok(feed.length >= 4);
  assert.equal(feed[0].category, 'Eilangebot');
  assert.equal(feed[0].action.kind, 'claim-flash-deal');
  assert.equal(feed[1].category, 'Technik-Warnung');
  assert.equal(feed[1].action.room, 'lab');
  assert.ok(feed.some((item) => item.category === 'Marktlage' && item.action.modal === 'news'));
  assert.ok(feed.some((item) => item.category === 'Konkurrenz' && item.action.modal === 'rivals'));
  for (const item of feed) {
    assert.ok(!item.headline.includes('+++'));
    assert.ok(!item.headline.includes('\u2014'));
    assert.ok(!/[\p{Extended_Pictographic}]/u.test(item.headline));
  }

  const taxInfo = classifyNewsEntry({ sender: 'Finanzamt', text: 'Quartalszahlung fällig' });
  assert.equal(taxInfo.group, 'finance');
  assert.equal(taxInfo.action.modal, 'legal-tax');
});

test('Kassen-Grafikmodell, Prognose-SVG und Verbands-Begriffe sind konsistent', () => {
  const vmNeg = computeCashVisualModel(16500, {
    inflow: 1200,
    outflow: 4800,
    net: -3600,
    entries: [
      { label: 'Büromiete', amount: -650 },
      { label: 'Privatentnahme', amount: -2400 },
      { label: 'Kundenumsatz', amount: 1200 }
    ]
  });
  assert.equal(vmNeg.projectedCash, 12900);
  assert.equal(vmNeg.coveragePct, 25);
  assert.equal(vmNeg.runwayMonths, 4.6);
  assert.equal(vmNeg.healthTone, 'warn');
  assert.equal(vmNeg.topEntries[0].label, 'Privatentnahme');

  const vmPos = computeCashVisualModel(20000, { inflow: 6000, outflow: 4000, net: 2000, entries: [] });
  assert.equal(vmPos.coveragePct, 150);
  assert.equal(vmPos.runwayMonths, null);
  assert.equal(vmPos.healthTone, 'good');

  const svgCompact = renderCashForecastSVG([{ month: 1, cash: 18000 }, { month: 2, cash: 16500 }], 16500, -3600, { compact: true, currentMonth: 2 });
  const svgLarge = renderCashForecastSVG([{ month: 1, cash: 18000 }, { month: 2, cash: 16500 }], 16500, -3600, { compact: false, currentMonth: 2 });
  assert.ok(svgCompact.includes('<svg') && svgCompact.includes('stroke-dasharray="4 3"'));
  assert.ok(svgLarge.includes('Jetzt') && svgLarge.includes('+3 M.'));
  assert.ok(!/#[0-9a-fA-F]{3,6}\b/.test(svgLarge));

  for (const org of GUILD_CATALOG) {
    assert.ok(!/gilde/i.test(`${org.name} ${org.tagline} ${org.perkLabel}`));
  }
});

test('Nora-Einweisung und kontextuelle Empfehlungen sind vollständig und sauber', () => {
  assert.equal(TUTORIAL_STEPS.length, 5);
  for (const st of TUTORIAL_STEPS) {
    assert.ok(st.id && st.shortLabel && st.title && st.targetSelector && st.whereHint);
    assert.ok(!st.text.includes('\u2014'));
  }

  const g = makeMonthGame('NORA-GUIDE');
  const startTips = getAssistantAdvice(g);
  assert.ok(startTips.some((t) => t.targetView === 'hype' && t.priority === 'now'));

  g.pendingHackRisk = true;
  const riskTips = getAssistantAdvice(g);
  assert.equal(riskTips[0].targetView, 'lab');
  assert.equal(riskTips[0].priority, 'warn');

  g.pendingHackRisk = false;
  g.customers = 20;
  g.actionsLeft = 0;
  const endTips = getAssistantAdvice(g);
  assert.ok(endTips.some((t) => t.targetView === 'end-month'));

  const endGuide = getNoraCompanionGuide(g, computeMetrics(g));
  assert.equal(endGuide.actions[0].kind, 'end-month');

  g.actionsLeft = 2;
  g.view = 'lab';
  const labGuide = getNoraCompanionGuide(g, computeMetrics(g));
  assert.ok(labGuide.status.includes('Produktentwicklung'));

  g.view = 'people';
  const peopleGuide = getNoraCompanionGuide(g, computeMetrics(g));
  assert.ok(peopleGuide.title.includes('+1 AP'));
});
