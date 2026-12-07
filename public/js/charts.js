import { formatCompactEUR } from './prng.js';
import { stripEmojis } from './ui/icons.js';

export function renderCapTablePieSVG(capTable) {
  const investorPalette = ['var(--gw-good)', 'var(--gw-accent)', 'var(--gw-info)', 'var(--gw-warn)'];
  const slices = [
    { label: 'Dein Gründer-Anteil', pct: capTable.founderPct, color: 'var(--gw-hud)' },
    ...(capTable.esopPct > 0
      ? [{ label: 'Mitarbeiter-Pool (ESOP)', pct: capTable.esopPct, color: 'var(--gw-warn)' }]
      : []),
    ...(capTable.publicFloatPct > 0
      ? [{ label: 'Börsen-Streubesitz', pct: capTable.publicFloatPct, color: 'var(--gw-info)' }]
      : []),
    ...capTable.investors.map((inv, idx) => ({
      label: stripEmojis(inv.name),
      pct: inv.pct,
      color: investorPalette[idx % investorPalette.length]
    }))
  ].filter((s) => s.pct > 0.05);

  const cx = 78;
  const cy = 78;
  const r = 66;
  let angle = -Math.PI / 2;

  const paths =
    slices.length === 1
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${slices[0].color}" stroke="var(--gw-surface)" stroke-width="2.5" />`
      : slices
          .map((s) => {
            const sweep = (s.pct / 100) * Math.PI * 2;
            const x1 = cx + r * Math.cos(angle);
            const y1 = cy + r * Math.sin(angle);
            angle += sweep;
            const x2 = cx + r * Math.cos(angle);
            const y2 = cy + r * Math.sin(angle);
            const largeArc = sweep > Math.PI ? 1 : 0;
            return `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${s.color}" stroke="var(--gw-surface)" stroke-width="2.5" />`;
          })
          .join('');

  return `
    <div class="pie-wrap">
      <svg viewBox="0 0 156 156" width="142" height="142" aria-label="Gesellschafter-Struktur">
        ${paths}
      </svg>
      <div class="pie-legend">
        ${slices
          .map(
            (s) => `
          <div class="pie-legend-row">
            <span class="pie-dot" style="background:${s.color}"></span>
            <span class="pie-lbl">${s.label}</span>
            <strong>${s.pct.toFixed(1).replace('.', ',')} %</strong>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderHistoryChartSVG(history, series, { width = 440, height = 160 } = {}) {
  if (!history || history.length === 0) return '';
  const padL = 54;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const vals = [];
  series.forEach((s) => history.forEach((h) => vals.push(Number(h[s.key]) || 0)));
  const minVal = Math.min(0, ...vals);
  const maxVal = Math.max(100, ...vals) * 1.1;
  const span = Math.max(1, maxVal - minVal);

  const xFor = (i) => (history.length === 1 ? padL + plotW / 2 : padL + (i / (history.length - 1)) * plotW);
  const yFor = (v) => padT + plotH - ((v - minVal) / span) * plotH;

  const grids = [0, 0.5, 1]
    .map((t) => {
      const val = minVal + span * t;
      const y = yFor(val);
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="var(--gw-line-strong)" stroke-dasharray="3 3" />
        <text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--gw-ink-3)" font-size="10">${formatCompactEUR(val)}</text>
      `;
    })
    .join('');

  const lines = series
    .map((s) => {
      const pts = history.map((h, i) => `${xFor(i).toFixed(1)},${yFor(Number(h[s.key]) || 0).toFixed(1)}`);
      const last = history[history.length - 1];
      return `
        <polyline fill="none" stroke="${s.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${pts.join(' ')}" />
        <circle cx="${xFor(history.length - 1).toFixed(1)}" cy="${yFor(Number(last[s.key]) || 0).toFixed(1)}" r="4.5" fill="${s.color}" />
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Wertentwicklung">
      ${grids}
      ${lines}
    </svg>
  `;
}

export function computeCashVisualModel(cash, forecast = {}) {
  const curCash = Math.round(Number(cash) || 0);
  const inflow = Math.max(0, Math.round(Number(forecast?.inflow) || 0));
  const outflow = Math.max(0, Math.round(Number(forecast?.outflow) || 0));
  const net = Math.round(Number(forecast?.net) || 0);
  const projectedCash = curCash + net;
  const maxSide = Math.max(1, inflow, outflow);
  const inflowPct = inflow > 0 ? Math.max(4, Math.round((inflow / maxSide) * 100)) : 0;
  const outflowPct = outflow > 0 ? Math.max(4, Math.round((outflow / maxSide) * 100)) : 0;
  const coveragePct = outflow > 0 ? Math.round((inflow / outflow) * 100) : inflow > 0 ? 100 : 100;
  const runwayMonths = net < 0 ? (curCash <= 0 ? 0 : +(curCash / Math.abs(net)).toFixed(1)) : null;

  let healthTone = 'good';
  if (net < 0) {
    if (runwayMonths !== null && runwayMonths < 3) healthTone = 'bad';
    else if (runwayMonths !== null && runwayMonths < 6) healthTone = 'warn';
    else healthTone = 'info';
  }

  const statusBarPct =
    net >= 0
      ? 100
      : Math.max(8, Math.min(100, Math.round(((runwayMonths ?? 0) / 12) * 100)));

  const topEntries = Array.isArray(forecast?.entries)
    ? forecast.entries
        .filter((e) => Math.abs(Math.round(Number(e?.amount) || 0)) > 0)
        .map((e) => ({ label: String(e.label || ''), amount: Math.round(Number(e.amount) || 0) }))
        .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
        .slice(0, 5)
    : [];

  return {
    cash: curCash,
    inflow,
    outflow,
    net,
    projectedCash,
    inflowPct,
    outflowPct,
    coveragePct,
    runwayMonths,
    healthTone,
    statusBarPct,
    topEntries
  };
}

export function renderCashForecastSVG(
  history = [],
  currentCash = 0,
  forecastNet = 0,
  { compact = false, width = compact ? 380 : 520, height = compact ? 66 : 164, currentMonth = 1 } = {}
) {
  const cur = Math.round(Number(currentCash) || 0);
  const net = Math.round(Number(forecastNet) || 0);
  const maxHist = compact ? 5 : 9;
  const projSteps = compact ? 2 : 3;

  const recent = Array.isArray(history)
    ? history
        .slice(-maxHist)
        .map((h) => ({ month: Number(h.month) || 1, cash: Math.round(Number(h.cash) || 0) }))
    : [];

  const actualPts = [...recent];
  if (actualPts.length === 0) {
    actualPts.push({ month: currentMonth, cash: cur });
  } else if (actualPts[actualPts.length - 1].month === currentMonth) {
    actualPts[actualPts.length - 1].cash = cur;
  } else {
    actualPts.push({ month: currentMonth, cash: cur });
  }

  const projPts = [];
  for (let step = 1; step <= projSteps; step++) {
    projPts.push({ month: currentMonth + step, cash: cur + net * step, step });
  }

  const allPts = [...actualPts, ...projPts];
  const allVals = allPts.map((p) => p.cash);
  const minRaw = Math.min(...allVals);
  const maxRaw = Math.max(...allVals);
  const includeZero = minRaw <= Math.max(2000, maxRaw * 0.25) || net < 0;
  const minVal = includeZero ? Math.min(0, minRaw) : minRaw;
  const maxVal = Math.max(includeZero ? 0 : minVal, maxRaw);
  const padVal = Math.max(500, Math.round((maxVal - minVal) * 0.14));
  const lo = minVal < 0 ? minVal - padVal * 0.5 : Math.max(0, minVal - (includeZero ? 0 : padVal));
  const hi = maxVal + padVal;
  const span = Math.max(1, hi - lo);

  const padL = compact ? 6 : 56;
  const padR = compact ? 10 : 18;
  const padT = compact ? 8 : 16;
  const padB = compact ? 8 : 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const totalCount = allPts.length;
  const xFor = (idx) => (totalCount <= 1 ? padL + plotW / 2 : padL + (idx / (totalCount - 1)) * plotW);
  const yFor = (val) => padT + plotH - ((val - lo) / span) * plotH;

  const actualCoords = actualPts.map((p, i) => ({ x: xFor(i), y: yFor(p.cash), ...p }));
  const curCoord = actualCoords[actualCoords.length - 1];
  const projCoords = [
    curCoord,
    ...projPts.map((p, idx) => ({ x: xFor(actualPts.length + idx), y: yFor(p.cash), ...p }))
  ];

  const trendColor = net >= 0 ? 'var(--gw-good)' : 'var(--gw-bad)';
  const zeroY = lo <= 0 && hi >= 0 ? yFor(0) : null;

  const zeroBand =
    zeroY !== null && lo < 0
      ? `<rect x="${padL}" y="${zeroY.toFixed(1)}" width="${plotW}" height="${Math.max(0, padT + plotH - zeroY).toFixed(1)}" fill="var(--gw-bad)" fill-opacity="0.08" />`
      : '';

  const zeroLine =
    zeroY !== null
      ? `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="${lo < 0 ? 'var(--gw-bad)' : 'var(--gw-line-strong)'}" stroke-opacity="${lo < 0 ? '0.65' : '0.8'}" stroke-dasharray="3 3" stroke-width="1" />`
      : '';

  const gridLines = compact
    ? ''
    : [0, 0.5, 1]
        .map((t) => {
          const v = lo + span * t;
          const y = yFor(v);
          return `
            <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="var(--gw-line)" stroke-dasharray="2 3" />
            <text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="var(--gw-ink-3)" font-size="10">${formatCompactEUR(v)}</text>
          `;
        })
        .join('');

  const xLabels = compact
    ? ''
    : [
        actualCoords.length > 1
          ? `<text x="${actualCoords[0].x.toFixed(1)}" y="${height - 5}" text-anchor="start" fill="var(--gw-ink-3)" font-size="10">M${actualCoords[0].month}</text>`
          : '',
        `<text x="${curCoord.x.toFixed(1)}" y="${height - 5}" text-anchor="middle" fill="var(--gw-ink)" font-size="10" font-weight="700">Jetzt</text>`,
        `<text x="${projCoords[1].x.toFixed(1)}" y="${height - 5}" text-anchor="middle" fill="${trendColor}" font-size="10">+1 M.</text>`,
        `<text x="${projCoords[projCoords.length - 1].x.toFixed(1)}" y="${height - 5}" text-anchor="end" fill="${trendColor}" font-size="10">+${projSteps} M.</text>`
      ].join('');

  const baseBottomY = zeroY !== null ? zeroY : padT + plotH;
  const actualArea =
    actualCoords.length > 1
      ? `<polygon points="${actualCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} ${curCoord.x.toFixed(1)},${baseBottomY.toFixed(1)} ${actualCoords[0].x.toFixed(1)},${baseBottomY.toFixed(1)}" fill="var(--gw-ink)" fill-opacity="0.08" />`
      : '';

  const projArea = `<polygon points="${projCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} ${projCoords[projCoords.length - 1].x.toFixed(1)},${baseBottomY.toFixed(1)} ${curCoord.x.toFixed(1)},${baseBottomY.toFixed(1)}" fill="${trendColor}" fill-opacity="0.10" />`;

  const actualLine =
    actualCoords.length > 1
      ? `<polyline fill="none" stroke="var(--gw-ink)" stroke-width="${compact ? 2.1 : 2.5}" stroke-linecap="round" stroke-linejoin="round" points="${actualCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" />`
      : '';

  const projLine = `<polyline fill="none" stroke="${trendColor}" stroke-width="${compact ? 2 : 2.4}" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" points="${projCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" />`;

  const nextCoord = projCoords[1];
  const lastProj = projCoords[projCoords.length - 1];
  const curDot = `<circle cx="${curCoord.x.toFixed(1)}" cy="${curCoord.y.toFixed(1)}" r="${compact ? 3.5 : 4.5}" fill="var(--gw-ink)" stroke="var(--gw-surface)" stroke-width="1.8" />`;
  const nextDot = `<circle cx="${nextCoord.x.toFixed(1)}" cy="${nextCoord.y.toFixed(1)}" r="${compact ? 3.2 : 4}" fill="var(--gw-surface)" stroke="${trendColor}" stroke-width="2" />`;
  const endDot =
    lastProj !== nextCoord
      ? `<circle cx="${lastProj.x.toFixed(1)}" cy="${lastProj.y.toFixed(1)}" r="${compact ? 2.4 : 3.2}" fill="${trendColor}" />`
      : '';

  return `
    <svg viewBox="0 0 ${width} ${height}" class="cash-spark-svg ${compact ? 'cash-spark-svg--compact' : 'cash-spark-svg--lg'}" role="img" aria-label="Kassenverlauf und erwartete Entwicklung">
      ${zeroBand}
      ${gridLines}
      ${zeroLine}
      ${actualArea}
      ${projArea}
      ${actualLine}
      ${projLine}
      ${curDot}
      ${nextDot}
      ${endDot}
      ${xLabels}
    </svg>
  `;
}
