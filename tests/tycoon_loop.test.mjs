import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { createNewGame, executeRoomAction } from '../public/js/engine.js';
import { initEngagement } from '../public/js/engagement.js';
import { endMonth, getMonthForecast } from '../public/js/month_flow.js';
import { renderCharacterAvatar, renderFounderAvatarWithAge } from '../public/js/avatars.js';
import {
  ensureDeskState,
  acceptDeskOrder,
  dismissDeskOrder,
  workOnDeskOrder,
  advanceDeskOrdersWeek,
  getLaunchShowdownReadiness,
  executeLaunchShowdown
} from '../public/js/desk_orders.js';

function makeGame(ideaId = 'gaming-studio', seed = 'TYCOON-V24') {
  const g = createNewGame({ mode: 'casual', ideaId, incorporateImmediate: true, groupCode: seed });
  initEngagement(g);
  return g;
}

test('Sprint 2: Schreibtisch-Ablage generiert deterministische Branchen-Aufträge und zahlt bei Abschluss aus', () => {
  const g1 = makeGame('gaming-studio', 'DESK-DET');
  const g2 = makeGame('gaming-studio', 'DESK-DET');
  const d1 = ensureDeskState(g1);
  const d2 = ensureDeskState(g2);

  assert.equal(d1.offers.length, 3, '3 rotierende Aufträge auf dem Schreibtisch');
  assert.deepEqual(
    d1.offers.map((o) => ({ title: o.title, rewardCash: o.rewardCash })),
    d2.offers.map((o) => ({ title: o.title, rewardCash: o.rewardCash })),
    'Auftrags-Angebote sind 100 % deterministisch'
  );

  // Annehmen & ablehnen
  const first = d1.offers[0];
  const cashBefore = g1.cash;
  const acc = acceptDeskOrder(g1, first.id);
  assert.equal(acc.ok, true);
  assert.equal(g1.cash, cashBefore - first.costCash);
  assert.equal(d1.activeOrders.length, 1);

  const dis = dismissDeskOrder(g1, d1.offers[0].id);
  assert.equal(dis.ok, true);

  // Aktiv voranbringen & über Wochen fertigstellen
  g1.actionsLeft = 3;
  const w1 = workOnDeskOrder(g1, first.id);
  assert.equal(w1.ok, true);
  let completed = Boolean(w1.completed);
  for (let i = 0; i < 6 && !completed; i++) {
    const res = advanceDeskOrdersWeek(g1);
    if (res.completed.length > 0) completed = true;
  }
  assert.equal(completed, true, 'Aktiver Auftrag wird über Wochen-Pulse zuverlässig fertiggestellt');
  assert.equal(d1.completedCount, 1);
  assert.ok(g1.cash >= cashBefore - first.costCash + first.rewardCash, 'Auftragsprämie wurde ausgezahlt');
});

test('Sprint 2: Verpasste Frist storniert Auftrag und senkt Ruf, 0 € Prognose-Drift bleibt erhalten', () => {
  const g = makeGame('ecom-marke', 'DESK-EXPIRE');
  const desk = ensureDeskState(g);
  const offer = desk.offers[0];
  g.cash = 50_000;
  acceptDeskOrder(g, offer.id);
  desk.activeOrders[0].workNeeded = 99;
  desk.activeOrders[0].weeksLeft = 1;
  const hypeBefore = g.hype;

  const wr = advanceDeskOrdersWeek(g);
  assert.equal(wr.expired.length, 1);
  assert.equal(desk.missedCount, 1);
  assert.ok(g.hype <= hypeBefore, 'Verpasste Frist senkt Ruf');

  // Monatsabschluss bleibt exakt 0 € Prognose-Drift
  const fc = getMonthForecast(g);
  const res = endMonth(g);
  assert.equal(res.report.cashDelta, fc.net, 'endMonth behält exakt 0 € Prognose-Drift mit aktivem Desk-System');
});

test('Sprint 2: Interaktiver Launch-Showdown liefert 3 Kritiken, Erlös & funktioniert branchenübergreifend', () => {
  // 1) Gaming-Studio Launch-Showdown
  const gGame = makeGame('gaming-studio', 'SHOWDOWN-GAME');
  gGame.cash = 60_000;
  gGame.actionsLeft = 5;
  assert.equal(getLaunchShowdownReadiness(gGame).ready, false);
  executeRoomAction(gGame, 'lab', 'solid-build');
  executeRoomAction(gGame, 'lab', 'solid-build');
  executeRoomAction(gGame, 'lab', 'solid-build');
  assert.equal(getLaunchShowdownReadiness(gGame).ready, true);

  const cashBefore = gGame.cash;
  const res = executeLaunchShowdown(gGame, { title: 'Kontor-Chronik', qualityFocus: 75, hypeFocus: 60 });
  assert.equal(res.ok, true);
  assert.equal(res.result.reviews.length, 3, 'Genau 3 Kritiken im Launch-Showdown');
  assert.ok(res.result.avgScore >= 34 && res.result.avgScore <= 99);
  assert.ok(gGame.cash > cashBefore, 'Launch bringt Erlös in die Kasse');
  assert.equal(gGame.sectorOps.gameStudio.releases[0].title, 'Kontor-Chronik');

  // 2) Allgemeiner Meilenstein-Launch (z. B. SaaS / Dienstleistung)
  const gSaas = makeGame('ki-suite', 'SHOWDOWN-SAAS');
  gSaas.productLevel = 4;
  gSaas.actionsLeft = 2;
  assert.equal(getLaunchShowdownReadiness(gSaas).ready, true);
  const msRes = executeLaunchShowdown(gSaas, { qualityFocus: 65, hypeFocus: 50 });
  assert.equal(msRes.ok, true);
  assert.equal(msRes.result.reviews.length, 3);
  assert.equal(getLaunchShowdownReadiness(gSaas).ready, false, 'Nach Meilenstein-Launch zählt der Zähler neu');
});

test('Art-Overhaul: Kontor-Porträts & Szenen enthalten keine alten lila 3D-Knetfiguren oder OS-Emojis', async () => {
  const noraSvg = renderCharacterAvatar('nova-ai-chief');
  assert.ok(noraSvg.includes('kontor-portrait-svg'), 'Nora nutzt das einheitliche Kontor-Porträt');
  assert.ok(!noraSvg.includes('char_nova_ai.jpg'), 'Altes lila KI-Brillen-Bild von Nora entfernt');

  const founderSvg = renderFounderAvatarWithAge('nacht-architekt', 32, 44);
  assert.ok(founderSvg.includes('kontor-portrait-svg'));
  assert.ok(!founderSvg.includes('#6366f1'), 'Kein Indigo/Lila-Rahmen mehr im Gründer-Avatar');

  const cssMain = await readFile(resolve('public/styles/main.css'), 'utf8');
  assert.ok(!cssMain.includes('hero_city.jpg'), 'Startscreen nutzt keine lila Knet-Stadt mehr');
  assert.ok(!cssMain.includes('scene_kiez_city.jpg'), 'Startscreen nutzt keine fehlerhafte Knet-Karte mehr');
  assert.ok(!cssMain.includes('scene_teen_room.jpg'), 'Startscreen nutzt kein altes lila Jugendzimmer mehr');
});
