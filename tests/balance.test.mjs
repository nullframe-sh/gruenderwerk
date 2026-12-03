import test from 'node:test';
import assert from 'node:assert/strict';
import { createNewGame, advanceMonth, executeRoomAction } from '../public/js/engine.js';
import { runRivalAttack, processV22Monthly } from '../public/js/v22_onboarding_rivals.js';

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
