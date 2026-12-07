import { advanceMonth, advanceMonthsBatch, applyBankruptcyLiability, computeMetrics, getAutomaticResearchCredit, getOperatingCashEntries, recordSnapshot } from './engine.js';
import { processEngagementAfterMonth, snapshotForEngagement } from './engagement.js';
import { computeCraftMonthly } from './bitlife_pack.js';
import { getSectorOpsMonthlyCash } from './expansions.js';
import { getGlobalEmpireMonthlyCash } from './global_empire.js';
import { getMasterplanMonthlyCash } from './masterplan.js';
import { getProgressionMonthlyCash } from './progression.js';
import { getV22MonthlyCash } from './v22_onboarding_rivals.js';
import { formatEUR, formatNumber } from './prng.js';

function sumEntries(entries) {
  return entries.reduce((sum, entry) => sum + entry.amount, 0);
}

export function getMonthForecast(state, metrics = computeMetrics(state)) {
  if (state.lifecycle?.enabled && !state.lifecycle.hasBigCompany) {
    return { inflow: 0, outflow: 0, net: 0, entries: [] };
  }
  const m = metrics;
  const operating = getOperatingCashEntries(state, m);
  const renovation = state.realEstate.propProjects.reduce(
    (cost, project) => cost + (project.status === 'building' ? project.renovationMonthly : 0), 0
  );
  const emigration = state.bitlife?.emigration;
  const exitDebt = emigration?.exitTaxDebt || 0;
  const exitTax = Math.min(exitDebt, emigration?.exitTaxMonthly || Math.ceil(exitDebt / 84));
  const automaticCredit = getAutomaticResearchCredit(state);
  const cashBeforeTax = state.cash + sumEntries(operating) + automaticCredit - renovation - exitTax;
  const tax = state.taxes;
  const reserve = tax.autoReserve && cashBeforeTax > m.estimatedMonthlyTax ? m.estimatedMonthlyTax : 0;
  const quarterDue = state.month % 3 === 0
    ? Math.max(0, tax.accruedTaxDue + m.estimatedMonthlyTax - tax.taxReserve - reserve)
    : 0;
  const recurring = {
    progression: getProgressionMonthlyCash(state),
    masterplan: getMasterplanMonthlyCash(state),
    globalEmpire: getGlobalEmpireMonthlyCash(state)
  };
  const entries = [
    ...operating,
    { label: 'Steuerrücklage', amount: -reserve },
    { label: 'Steuerzahlung', amount: -quarterDue },
    { label: 'Privatentnahme', amount: -m.privateTopUp },
    { label: 'Sanierungsrate', amount: -renovation },
    { label: 'Wegzugssteuer', amount: -exitTax },
    { label: 'Automatische Forschungszulage', amount: automaticCredit },
    { label: 'Verband und Noras Steuer-Autopilot', amount: getV22MonthlyCash(state, m).total },
    { label: 'Vorteile und Synergien', amount: recurring.progression.total },
    { label: 'Branchenbetrieb', amount: getSectorOpsMonthlyCash(state).total },
    { label: 'Versicherung, Bonität und Tochterfirmen', amount: recurring.masterplan.total },
    { label: 'Internationale Beteiligungen und Mieten', amount: recurring.globalEmpire.total },
    { label: 'Lokaler Betrieb', amount: computeCraftMonthly(state) }
  ].filter((entry) => entry.amount !== 0);
  const inflow = sumEntries(entries.filter((entry) => entry.amount > 0));
  const outflow = -sumEntries(entries.filter((entry) => entry.amount < 0));
  return { inflow, outflow, net: inflow - outflow, entries, recurring };
}

export function endMonth(state, options) {
  if (state.gameOver) return { ok: false, gameOver: true };
  const before = snapshotForEngagement(state);
  const savingsBefore = state.privateLife.savings;
  const openingMetrics = computeMetrics(state);
  const impactBefore = state.monthReport?.impactAfter ?? openingMetrics.impactMultiplier;
  const forecast = getMonthForecast(state, openingMetrics);
  const hadCompany = !state.lifecycle?.enabled || state.lifecycle.hasBigCompany;
  const ledger = { entries: [], notes: [], operatingCash: 0, customersGained: 0, customersLost: 0 };
  const result = advanceMonth(state, { ...options, ledger, openingMetrics, deferSettlement: true });
  const engagement = result.gameOver ? null : processEngagementAfterMonth(state, before, ledger.entries, forecast.recurring);
  if (hadCompany && !state.gameOver && state.cash < 0) {
    applyBankruptcyLiability(state);
    state.gameOver = true;
    state.gameOverReason = 'bankrupt';
  }
  recordSnapshot(state);
  const closingMetrics = computeMetrics(state);
  const cashDelta = state.cash - before.cash;
  const unlisted = cashDelta - sumEntries(ledger.entries);
  if (Math.abs(unlisted) >= 0.01) ledger.entries.push({ label: 'Weitere Buchungen', amount: unlisted });
  if (engagement) {
    engagement.cashDelta = Math.round(cashDelta);
    state.engagement.lastCashDelta = engagement.cashDelta;
    if (hadCompany && ledger.operatingCash > 0) {
      state.engagement.monthsWithSurplus = (state.engagement.monthsWithSurplus || 0) + 1;
    }
  }
  const report = {
    firstMonth: before.month,
    lastMonth: before.month,
    hasCompany: hadCompany,
    cashBefore: before.cash,
    cashAfter: state.cash,
    cashDelta,
    bankrupt: state.gameOverReason === 'bankrupt',
    forecast: forecast.net,
    customersBefore: before.customers,
    customersAfter: state.customers,
    impactBefore,
    impactAfter: closingMetrics.impactMultiplier,
    savingsBefore,
    savingsAfter: state.privateLife.savings,
    privateRunway: state.gameOver ? null : closingMetrics.privateRunwayMonths,
    ...ledger
  };
  state.monthReport = report;
  if (hadCompany && !state.gameOver) {
    state.tickerText = `Abschluss Monat ${before.month} · ${formatNumber(state.customers)} Kunden · Firmenkasse ${formatEUR(state.cash)}`;
  }
  return { ...result, gameOver: Boolean(state.gameOver), reason: state.gameOverReason, engagement, report };
}

export function endMonths(state, count) {
  const reports = [];
  const engagements = [];
  const result = advanceMonthsBatch(state, count, {
    pauseForAllChoices: true,
    finishMonth(game, options) {
      const month = endMonth(game, options);
      if (month.report) reports.push(month.report);
      if (month.engagement) engagements.push(month.engagement);
      return month;
    }
  });
  if (reports.length > 1) {
    const first = reports[0];
    const last = reports.at(-1);
    const totals = new Map();
    for (const { entries } of reports) {
      for (const { label, amount } of entries) {
        totals.set(label, (totals.get(label) || 0) + amount);
      }
    }
    state.monthReport = {
      ...last,
      firstMonth: first.firstMonth,
      hasCompany: reports.some((report) => report.hasCompany),
      cashBefore: first.cashBefore,
      cashDelta: last.cashAfter - first.cashBefore,
      forecast: reports.reduce((sum, report) => sum + report.forecast, 0),
      operatingCash: reports.reduce((sum, report) => sum + report.operatingCash, 0),
      customersBefore: first.customersBefore,
      impactBefore: first.impactBefore,
      savingsBefore: first.savingsBefore,
      customersGained: reports.reduce((sum, report) => sum + report.customersGained, 0),
      customersLost: reports.reduce((sum, report) => sum + report.customersLost, 0),
      notes: reports.flatMap((report) => report.notes.map((note) => `Monat ${report.lastMonth} · ${note}`)),
      entries: [...totals].map(([label, amount]) => ({ label, amount })).filter((entry) => entry.amount !== 0)
    };
  }
  if (reports.length && result.stoppedForEvent) state.monthReport.pausedForDecision = true;
  return { ...result, engagements, report: reports.length ? state.monthReport : null };
}
