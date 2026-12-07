import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  createNewGame,
  computeMetrics,
  advanceMonth,
  executeRoomAction,
  launchSectorRelease,
  payDividendToPrivate,
  triggerCompanyExit,
  applyBankruptcyLiability,
  startBautraegerProject,
  stepBautraegerProject,
  ensureV6State
} from '../public/js/engine.js';
import { initEngagement } from '../public/js/engagement.js';
import { endMonth, getMonthForecast } from '../public/js/month_flow.js';
import { buyWorldProperty, investInCompany, performFamilyInteraction } from '../public/js/global_empire.js';
import { foundSubsidiary, getRivalTakeoverCost } from '../public/js/masterplan.js';
import { performPrivateDeepAction, ensurePrivateDeep } from '../public/js/privatelife_deep.js';
import { ensureSectorOps, performSectorOpAction, getLogisticsOpCosts, getMiningOpCosts } from '../public/js/expansions.js';
import { performBitlifeAction, getCraftOpCosts } from '../public/js/bitlife_pack.js';
import { switchLegalForm, processTaxOfficeMonth, ensureTaxOffice } from '../public/js/legal_and_tax.js';
import { performRetraining, switchSectorWithQualification } from '../public/js/v19_features.js';
import { ensureV22State, getRoomUnlockChapter, runRivalAttack } from '../public/js/v22_onboarding_rivals.js';
import { getSectorType, getSectorLabels } from '../public/js/sector_profiles.js';
import { runBalanceScenarios } from '../tools/balance-sim.mjs';

function makeGame(ideaId = 'gaming-studio', seed = 'V23-TEST') {
  const g = createNewGame({ mode: 'casual', ideaId, incorporateImmediate: true, groupCode: seed });
  initEngagement(g);
  return g;
}

test('WP1: Nettovermögens- und Bewertungs-Invarianz beim Kauf von Welt-Immobilien, M&A, Tochterfirmen, BTC und Privatdepot', () => {
  const g = makeGame('ki-suite', 'VAL-INV');
  g.cash = 1_500_000;
  g.privateLife.savings = 500_000;

  // 1) Welt-Immobilie (Firma)
  const valBeforeProp = computeMetrics(g).valuation;
  assert.equal(buyWorldProperty(g, 'de', 'house', 'company', 'berlin').ok, true);
  assert.ok(Math.abs(computeMetrics(g).valuation - valBeforeProp) <= 1000, 'Firmen-Weltimmobilie vernichtet keine Bewertung');

  // 2) M&A-Beteiligung
  const valBeforeMa = computeMetrics(g).valuation;
  assert.equal(investInCompany(g, 'tc_app', 20).ok, true);
  assert.ok(Math.abs(computeMetrics(g).valuation - valBeforeMa) <= 1000, 'M&A-Anteil zählt voll in valuation');

  // 3) Tochterfirma (85k €)
  const valBeforeSub = computeMetrics(g).valuation;
  assert.equal(foundSubsidiary(g, 'lern-schmiede').ok, true);
  assert.ok(Math.abs(computeMetrics(g).valuation - valBeforeSub) <= 1000, 'Tochterfirma zählt voll in valuation');

  // 4) Privates Schutz-Depot & Sachwerte
  const privBefore = computeMetrics(g).priv.privateNetWorth;
  assert.equal(performPrivateDeepAction(g, 'buy-luxury', 'beach_house').ok, true);
  assert.equal(computeMetrics(g).priv.privateNetWorth, privBefore, 'Ferienhaus-Kauf vernichtet kein Privatvermögen');

  const d = ensurePrivateDeep(g);
  g.privateLife.savings -= 25000;
  d.etfBalance += 25000;
  assert.equal(computeMetrics(g).priv.privateNetWorth, privBefore, 'Umschichtung in geschützte Altersvorsorge erhält privateNetWorth');

  // 5) Private Welt-Immobilie
  const privBeforeWorld = computeMetrics(g).priv.privateNetWorth;
  assert.equal(buyWorldProperty(g, 'es', 'plot', 'private', 'madrid').ok, true);
  assert.equal(computeMetrics(g).priv.privateNetWorth, privBeforeWorld, 'Private Welt-Immobilie zählt in privateNetWorth');

  // 6) Bitcoin-Mining Treasury zählt in valuation
  const gMin = makeGame('bitcoin-mining', 'BTC-VAL');
  const ops = ensureSectorOps(gMin);
  ops.mining.btcBalance = 2.0;
  ops.mining.btcPrice = 70000;
  const valWithBtc = computeMetrics(gMin).valuation;
  assert.equal(performSectorOpAction(gMin, 'sell_btc_all').ok, true);
  assert.ok(Math.abs(computeMetrics(gMin).valuation - valWithBtc) <= 1000, 'BTC-Verkauf ändert valuation nicht sprunghaft');
});

test('WP1: Steuerberater-Compliance wertet advisorTier korrekt aus und Rechtsform-Regeln greifen real', () => {
  const g = makeGame('ki-suite', 'TAX-LEGAL');
  const to = ensureTaxOffice(g);
  to.compliance = 60;

  // Ohne Steuerberater sinkt Compliance
  g.taxes.advisorTier = 'none';
  processTaxOfficeMonth(g);
  assert.equal(to.compliance, 59);

  // Mit strategischer Kanzlei steigt Compliance spürbar
  g.taxes.advisorTier = 'strategisch';
  processTaxOfficeMonth(g);
  assert.equal(to.compliance, 63);

  // gGmbH sperrt private Dividenden & klassischen Exit
  g.cash = 100_000;
  assert.equal(switchLegalForm(g, 'ggmbh').ok, true);
  assert.equal(payDividendToPrivate(g, 10000).ok, false, 'gGmbH verbietet private Dividenden');
  g.month = 8;
  assert.equal(triggerCompanyExit(g).ok, false, 'gGmbH verbietet klassischen Privat-Exit');
  const impactBefore = computeMetrics(g).impactMultiplier;
  assert.equal(triggerCompanyExit(g, { asStiftungTransfer: true }).ok, true, 'gGmbH erlaubt gemeinnützige Stiftungs-Übergabe');
  assert.ok(computeMetrics(g).impactMultiplier > impactBefore);

  // UG bildet 25 % Rücklage nach § 5a GmbHG
  const gUg = makeGame('ki-suite', 'UG-RES');
  gUg.legalForm = 'ug';
  gUg.customers = 120;
  gUg.cash = 50000;
  endMonth(gUg);
  assert.ok(gUg.taxes.ugLegalReserve > 0, 'UG legt 25 % des Gewinns in gesetzliche Rücklage');

  // Einzelunternehmen haftet unbeschränkt (mit 15k Freibetrag & geschützter Altersvorsorge), GmbH haftet beschränkt
  const gEk = makeGame('ki-suite', 'EK-LIAB');
  gEk.legalForm = 'einzel';
  gEk.cash = -20000;
  gEk.bankDebt = 15000;
  gEk.privateLife.savings = 55000;
  ensurePrivateDeep(gEk).etfBalance = 30000;
  const seizedEk = applyBankruptcyLiability(gEk);
  assert.equal(seizedEk, 35000, 'e.K. pfändet Defizit aus ungeschütztem Privatvermögen über 15k Freibetrag');
  assert.equal(gEk.privateLife.savings, 20000);
  assert.equal(gEk.privateLife.deep.etfBalance, 30000, 'Pfändungsgeschützte Altersvorsorge bleibt unberührt');

  const gGmbh = makeGame('ki-suite', 'GMBH-LIAB');
  gGmbh.legalForm = 'gmbh';
  gGmbh.cash = -20000;
  gGmbh.bankDebt = 15000;
  gGmbh.privateLife.savings = 55000;
  assert.equal(applyBankruptcyLiability(gGmbh), 0, 'GmbH schützt Privatvermögen vollständig');
  assert.equal(gGmbh.privateLife.savings, 55000);
});

test('WP2: Durchbruch der 371-Kunden-Mauer, kein IDLE-Überleben im Handwerk & Exploit-Schutz', () => {
  // 1) Skalieren durchbricht 371er-Mauer organisch mit 0 € Prognose-Abweichung
  const gamingRuns = runBalanceScenarios({ ideaId: 'gaming-studio', months: 36, seed: 'BALANCE' });
  const scaleRun = gamingRuns[4];
  assert.ok(scaleRun.rows.at(-1).customers > 1000, `Skalieren erreicht >1000 Kunden (ist ${scaleRun.rows.at(-1).customers})`);
  assert.equal(Math.round(scaleRun.errorMedian), 0, 'Mediane Prognose-Abweichung bleibt 0 €');

  // 2) Raum "scale" öffnet dynamisch bei >= 65 % Startkapazität
  const gScale = makeGame('gaming-studio', 'SCALE-UNLOCK');
  assert.equal(getRoomUnlockChapter(gScale, 'scale'), 4);
  gScale.customers = 240;
  assert.equal(getRoomUnlockChapter(gScale, 'scale'), 0, 'Raum Ausbau öffnet vor dem Engpass automatisch');

  // 3) IDLE ("Nichts tun") überlebt nicht mehr 48 Monate profitabel in Handwerk/Flotte
  for (const id of ['frisoer-salon', 'autohandel', 'taxi-zentrale', 'logistik-spedition', 'landwirtschaft']) {
    const [idle] = runBalanceScenarios({ ideaId: id, months: 48, seed: 'BALANCE' });
    assert.equal(idle.rows.at(-1).terminalReason, 'bankrupt', `IDLE geht in ${id} ohne Personal/Aktionen insolvent`);
  }

  // 4) Branchenwechsel-Arbitrage geschlossen (max ~15 % Stammkontakte mitnehmbar)
  const gSwitch = makeGame('frisoer-salon', 'SWITCH-FIX');
  gSwitch.cash = 100_000;
  gSwitch.customers = 370;
  gSwitch.qualifications = ['meister', 'ing_studium'];
  const swRes = switchSectorWithQualification(gSwitch, 'orbital-space', { fromUi: true });
  assert.equal(swRes.ok, true);
  assert.ok(gSwitch.customers <= 60, `Branchenwechsel übernimmt keine 370 Kunden 1:1 (übernommen: ${gSwitch.customers})`);

  // 5) Geplante Umschulung kostet 1 AP & dauert mehrere Monate
  const gRet = makeGame('gaming-studio', 'RETRAIN-TIME');
  gRet.cash = 30000;
  gRet.actionsLeft = 2;
  const rStart = performRetraining(gRet, 'pbefg', { scheduled: true });
  assert.equal(rStart.ok, true);
  assert.equal(gRet.actionsLeft, 1);
  assert.equal(gRet.activeRetraining.monthsLeft, 3);
  assert.ok(!gRet.qualifications.includes('pbefg'));
  for (let i = 0; i < 3; i++) advanceMonth(gRet);
  assert.equal(gRet.activeRetraining, null);
  assert.ok(gRet.qualifications.includes('pbefg'), 'Umschulung wird nach 3 Monaten abgeschlossen');

  // 6) Partner-Gespräch hat 1x/Monat Cooldown
  const gFam = makeGame('gaming-studio', 'FAM-CD');
  gFam.privateLife.relationshipStage = 2;
  ensurePrivateDeep(gFam);
  assert.equal(performFamilyInteraction(gFam, 'talk-partner').ok, true);
  assert.equal(performFamilyInteraction(gFam, 'talk-partner').ok, false, 'Kein unendlicher Stress-Reset per talk-partner');

  // 7) Bauträger im UI-Modus prüft AP und Behörden-Prüfzeit
  const gBt = makeGame('immo-dev', 'BT-UI');
  gBt.cash = 500_000;
  gBt.actionsLeft = 2;
  assert.equal(startBautraegerProject(gBt, 'baufeld-lücke', { fromUi: true }).ok, true);
  assert.equal(gBt.actionsLeft, 1);
  const p = gBt.realEstate.devProjects[0];
  assert.equal(stepBautraegerProject(gBt, p.uid, 'soil-report', { fromUi: true }).ok, true);
  assert.equal(stepBautraegerProject(gBt, p.uid, 'citizen-dialog', { fromUi: true }).ok, false, 'Behörden-Prüfzeit verhindert Sofort-Durchklicken');
  advanceMonth(gBt);
  assert.equal(stepBautraegerProject(gBt, p.uid, 'citizen-dialog', { fromUi: true }).ok, true);

  // 8) Bitcoin-Mining autoCoverPowerCost hält 0 € Prognose-Drift
  const gBtc = makeGame('bitcoin-mining', 'BTC-AUTO');
  ensureSectorOps(gBtc);
  const fc = getMonthForecast(gBtc);
  const res = endMonth(gBtc);
  assert.equal(res.report.cashDelta, fc.net, 'Mining autoCoverPowerCost bucht mit 0 € Abweichung');
});

test('WP3: Echte Branchen-Profile, Release-/Drop-Loop & Konsolidierung (Auswandern, Rivalen, Preise)', () => {
  // 1) Gaming-Studio & E-Commerce fallen nicht mehr auf SaaS zurück; Handwerk hat echte Rollen/Methoden
  assert.equal(getSectorType('gaming-studio'), 'game_studio');
  assert.equal(getSectorType('ecom-marke'), 'ecommerce_d2c');
  for (const id of ['gaming-studio', 'ecom-marke', 'frisoer-salon', 'autohandel', 'taxi-zentrale', 'landwirtschaft']) {
    const lbl = getSectorLabels(id);
    assert.ok(lbl.roles && lbl.roles.dev?.name, `${id} hat eigene Rollen`);
    assert.ok(lbl.labMethods && lbl.labMethods['solid-build']?.title, `${id} hat eigene Labormethoden`);
    assert.ok(lbl.channels && lbl.channels.search, `${id} hat eigene Vertriebskanäle`);
    assert.notEqual(lbl.priceNoun, 'Monats-Lizenz', `${id} nutzt keine generische Monats-Lizenz`);
  }

  // 2) Gaming-Studio Release-Loop
  const gGame = makeGame('gaming-studio', 'GAME-REL');
  gGame.cash = 50000;
  gGame.actionsLeft = 5;
  assert.equal(launchSectorRelease(gGame).ok, false, 'Release erst ab 3 Build-Stufen möglich');
  executeRoomAction(gGame, 'lab', 'solid-build');
  executeRoomAction(gGame, 'lab', 'solid-build');
  executeRoomAction(gGame, 'lab', 'solid-build');
  const rel = launchSectorRelease(gGame, 'Kiez-Legende');
  assert.equal(rel.ok, true, 'Spiele-Release gelingt nach 3 Entwicklungs-Schritten');
  assert.equal(gGame.sectorOps.gameStudio.releases[0].title, 'Kiez-Legende');

  // 3) Auswandern über bitlife_pack umgeht nicht mehr Familienrat & § 6 AStG Wegzugssteuer
  const gEm = makeGame('ki-suite', 'EMIG-UNIFIED');
  gEm.legalForm = 'gmbh';
  gEm.cash = 200_000;
  gEm.privateLife.savings = 50_000;
  gEm.privateLife.relationshipStage = 3;
  gEm.privateLife.children = 1;
  ensurePrivateDeep(gEm).partner = { name: 'Lena', job: 'Ärztin', income: 2900, trait: 'Einfühlsam', closeness: 50, trust: 50 };
  const blockedEm = performBitlifeAction(gEm, 'emigrate', 'ae');
  assert.equal(blockedEm.ok, false, 'Auswandern gegen skeptische Familie ist auch über bitlife_pack blockiert');
  assert.equal(blockedEm.needsCouncil, true);

  // Single mit GmbH zahlt § 6 AStG Wegzugssteuer (kein steuerfreier Bypass)
  const gEmSolo = makeGame('ki-suite', 'EMIG-TAX');
  gEmSolo.legalForm = 'gmbh';
  gEmSolo.cash = 200_000;
  gEmSolo.privateLife.savings = 50_000;
  const soloRes = performBitlifeAction(gEmSolo, 'emigrate', 'ch');
  assert.equal(soloRes.ok, true);
  assert.ok(gEmSolo.bitlife.emigration.exitTaxDebt > 0, '§ 6 AStG Wegzugssteuer wird auch über bitlife_pack erhoben');

  // 4) Einheitlicher Rivalen-Übernahmepreis & Sync zwischen state.rival und v22.rivals
  const gRiv = makeGame('gaming-studio', 'RIV-SYNC');
  const v22 = ensureV22State(gRiv);
  assert.equal(v22.rivals.list[0].name, gRiv.rival.name, 'Hauptkonkurrent aus Branche ist mit v22-Rivalen synchron');
  gRiv.cash = getRivalTakeoverCost(gRiv) + 5000;
  gRiv.actionsLeft = 2;
  const takeRes = executeRoomAction(gRiv, 'scale', 'buy-rival');
  assert.equal(takeRes.ok, true);
  assert.equal(gRiv.rival.active, false);

  // 5) Dynamische Kosten-Helfer steigen konsistent mit Ausbau
  const gCraft = makeGame('frisoer-salon', 'CRAFT-COSTS');
  const c0 = getCraftOpCosts(gCraft).salon_chair;
  gCraft.sectorOps.salon.chairs = 6;
  assert.ok(getCraftOpCosts(gCraft).salon_chair > c0);
  assert.ok(getLogisticsOpCosts({ dieselTrucks: 6, eTrucks: 0, hubs: 2, routeTech: 3 }).buy_diesel > 22000);
  assert.ok(getMiningOpCosts({ racks: 8 }).buy_rack > 24000);
});

test('WP4: Abwärtskompatible Save-Migration & Kontor-Hygiene (kein SaaS-Lila, kein Math.random in public/js)', async () => {
  // 1) Alter Spielstand ohne neue Felder lädt und läuft fehlerfrei weiter
  const legacy = makeGame('gaming-studio', 'LEGACY-SAVE');
  delete legacy.taxes.ugLegalReserve;
  delete legacy.sectorOps;
  delete legacy.activeRetraining;
  ensureV6State(legacy);
  assert.equal(legacy.taxes.ugLegalReserve, 0);
  assert.equal(endMonth(legacy).ok, true);

  // 2) Keine verbotenen SaaS-Lila-Hexcodes in app-icon.svg, charts.js und scenes.js
  const forbidden = ['#6858f9', '#4338ca', '#5b4cf5', '#8b5cf6', '#ec4899'];
  for (const relPath of ['public/assets/app-icon.svg', 'public/js/charts.js', 'public/js/scenes.js']) {
    const txt = (await readFile(resolve(relPath), 'utf8')).toLowerCase();
    for (const hex of forbidden) {
      assert.ok(!txt.includes(hex), `${relPath} enthält kein verbotenes SaaS-Lila (${hex})`);
    }
  }

  // 3) Kein Math.random() in public/js/
  const jsDir = resolve('public/js');
  const files = readdirSync(jsDir).filter((f) => f.endsWith('.js'));
  for (const file of files) {
    const txt = await readFile(resolve(jsDir, file), 'utf8');
    assert.ok(!txt.includes('Math.random('), `public/js/${file} nutzt kein Math.random()`);
  }
});
