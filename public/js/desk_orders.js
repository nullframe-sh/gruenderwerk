// Schreibtisch-Ablage (rotierende Kundenaufträge) & Interaktiver Launch-Showdown
// 100 % deterministisch über nextRandom(state), null Prognose-Drift in month_flow.js.
import { nextRandom } from './prng.js';
import { getSectorType } from './sector_profiles.js';

const MAX_ACTIVE_ORDERS = 2;
const MAX_OFFERS = 3;

const ORDER_POOLS = {
  game_studio: [
    { title: 'Spielbare Messe-Demo', client: 'Nordic Indie Showcase', roomId: 'lab', work: 4, weeks: 6, cost: 400, baseCash: 3200, cust: 8, hype: 6, fame: 2 },
    { title: 'Streamer-Turnier-Modus', client: 'PixelKiez Liga', roomId: 'hype', work: 5, weeks: 5, cost: 600, baseCash: 4400, cust: 14, hype: 9, fame: 3 },
    { title: 'Soundtrack & Artbook-Box', client: 'Sammler-Club Berlin', roomId: 'studio', work: 3, weeks: 5, cost: 300, baseCash: 2600, cust: 6, hype: 4, fame: 2 },
    { title: 'DACH-Lokalisierung & QA', client: 'AlpenPlay Vertrieb', roomId: 'lab', work: 6, weeks: 8, cost: 500, baseCash: 5200, cust: 12, hype: 5, fame: 3 },
    { title: 'Community-Modding-Kit', client: 'Fan-Werkstatt', roomId: 'cafe', work: 4, weeks: 7, cost: 200, baseCash: 2900, cust: 15, hype: 7, fame: 2 }
  ],
  ecommerce_d2c: [
    { title: '120 Stück Konzept-Store-Order', client: 'Kaufhaus Lindenhof', roomId: 'scale', work: 5, weeks: 6, cost: 900, baseCash: 5400, cust: 14, hype: 5, fame: 2 },
    { title: 'Firmen-Geschenkboxen (Sonderlos)', client: 'Hafen-Agentur GmbH', roomId: 'hype', work: 4, weeks: 5, cost: 600, baseCash: 3900, cust: 9, hype: 6, fame: 2 },
    { title: 'Pop-up-Wochenende im Kiez', client: 'Markthalle Neun', roomId: 'cafe', work: 3, weeks: 4, cost: 450, baseCash: 3100, cust: 16, hype: 8, fame: 2 },
    { title: 'Nachhaltige Verpackungsserie', client: 'GrünPack Verbund', roomId: 'lab', work: 5, weeks: 7, cost: 500, baseCash: 4200, cust: 10, hype: 5, fame: 3 },
    { title: 'Creator-Unboxing-Edition', client: 'Studio Nordlicht', roomId: 'studio', work: 4, weeks: 5, cost: 700, baseCash: 4600, cust: 18, hype: 10, fame: 3 }
  ],
  realestate: [
    { title: 'Off-Market-Ankaufsgutachten', client: 'Erbengemeinschaft Elbe', roomId: 'bank', work: 4, weeks: 6, cost: 500, baseCash: 4800, cust: 3, hype: 4, fame: 2 },
    { title: 'GEG-Sanierungsfahrplan', client: 'Wohnungsgenossenschaft Süd', roomId: 'lab', work: 5, weeks: 7, cost: 600, baseCash: 5800, cust: 4, hype: 5, fame: 3 },
    { title: 'Verwaltungsmandat 18 WE', client: 'Stiftung Bürgerhaus', roomId: 'chef', work: 5, weeks: 6, cost: 350, baseCash: 5200, cust: 5, hype: 4, fame: 2 },
    { title: 'Dachgeschoss-Machbarkeitsstudie', client: 'Architekturbüro Klinker', roomId: 'scale', work: 6, weeks: 8, cost: 800, baseCash: 7200, cust: 4, hype: 6, fame: 3 },
    { title: '3D-Exposé für Quartiersvermarktung', client: 'Projektgesellschaft Spree', roomId: 'hype', work: 4, weeks: 5, cost: 450, baseCash: 4400, cust: 6, hype: 7, fame: 2 }
  ],
  logistics: [
    { title: 'Eil-Sonderfahrt Messebau', client: 'Messe Hannover AG', roomId: 'scale', work: 4, weeks: 4, cost: 500, baseCash: 4200, cust: 6, hype: 5, fame: 2 },
    { title: 'Nachtlinie Regional-Großhandel', client: 'FrischeMarkt Verbund', roomId: 'lab', work: 5, weeks: 6, cost: 650, baseCash: 5400, cust: 8, hype: 4, fame: 2 },
    { title: 'Emissionsfreie Innenstadt-Tour', client: 'Stadtwerke Pilot', roomId: 'impact', work: 4, weeks: 6, cost: 400, baseCash: 3900, cust: 7, hype: 8, fame: 3 },
    { title: 'Zwischenlagerung Saisonware', client: 'Nordtextil GmbH', roomId: 'bank', work: 3, weeks: 5, cost: 250, baseCash: 3100, cust: 5, hype: 3, fame: 2 }
  ],
  bitcoin_mining: [
    { title: 'Abwärme-Test für Gewächshaus', client: 'Gärtnerei Sonnenhof', roomId: 'impact', work: 4, weeks: 6, cost: 400, baseCash: 3800, cust: 4, hype: 7, fame: 3 },
    { title: 'Netzstabilisierungs-Abruf', client: 'Regionalnetz Betreiber', roomId: 'lab', work: 4, weeks: 5, cost: 300, baseCash: 4600, cust: 3, hype: 5, fame: 2 },
    { title: 'Rechenzeit-Cluster (KI-Training)', client: 'Forschungsinstitut Nord', roomId: 'scale', work: 6, weeks: 7, cost: 800, baseCash: 6800, cust: 6, hype: 6, fame: 3 },
    { title: 'Energie-Audit & Effizienzbericht', client: 'Industrie-Verband', roomId: 'bank', work: 3, weeks: 5, cost: 200, baseCash: 3200, cust: 4, hype: 4, fame: 2 }
  ],
  'frisoer-salon': [
    { title: 'Styling für Hochzeitsgesellschaft', client: 'Gutshof Waldeck', roomId: 'cafe', work: 3, weeks: 4, cost: 200, baseCash: 2400, cust: 10, hype: 6, fame: 2 },
    { title: 'Backstage-Team Modenschau', client: 'Modewoche Kiez', roomId: 'studio', work: 4, weeks: 5, cost: 350, baseCash: 3300, cust: 14, hype: 9, fame: 3 },
    { title: 'Naturkosmetik-Workshop', client: 'Nachbarschafts-Treff', roomId: 'hype', work: 3, weeks: 5, cost: 180, baseCash: 2100, cust: 12, hype: 5, fame: 2 },
    { title: 'Meister-Schulung für Junggesellen', client: 'Innung Regional', roomId: 'people', work: 5, weeks: 7, cost: 300, baseCash: 3800, cust: 8, hype: 6, fame: 3 }
  ],
  autohandel: [
    { title: 'Fuhrpark-Ankauf Handwerksbetrieb', client: 'Elektro Meier GmbH', roomId: 'scale', work: 5, weeks: 6, cost: 900, baseCash: 6200, cust: 6, hype: 5, fame: 2 },
    { title: 'Oldtimer-Aufbereitung & Wertgutachten', client: 'Sammler-Stammtisch', roomId: 'lab', work: 4, weeks: 5, cost: 500, baseCash: 4300, cust: 5, hype: 7, fame: 3 },
    { title: 'E-Mobilitäts-Infotag am Hof', client: 'Autoclub Region', roomId: 'hype', work: 3, weeks: 5, cost: 350, baseCash: 3100, cust: 11, hype: 8, fame: 2 },
    { title: 'Leasing-Rückläufer-Paket prüfen', client: 'Flottenpartner Nord', roomId: 'bank', work: 4, weeks: 6, cost: 600, baseCash: 4900, cust: 7, hype: 4, fame: 2 }
  ],
  'taxi-zentrale': [
    { title: 'Kongress-Shuttle (3 Tage)', client: 'Stadthalle Kongress', roomId: 'scale', work: 4, weeks: 5, cost: 400, baseCash: 4100, cust: 12, hype: 6, fame: 2 },
    { title: 'Klinik-Transfer-Sonderkontingent', client: 'Klinikum West', roomId: 'cafe', work: 5, weeks: 6, cost: 350, baseCash: 4600, cust: 10, hype: 5, fame: 3 },
    { title: 'Flughafen-Nachtbereitschaft', client: 'Reisebüro-Verbund', roomId: 'hype', work: 4, weeks: 4, cost: 300, baseCash: 3600, cust: 9, hype: 5, fame: 2 },
    { title: 'Barrierefreier Kultur-Fahrdienst', client: 'Bezirksamt Kultur', roomId: 'impact', work: 4, weeks: 6, cost: 250, baseCash: 3400, cust: 11, hype: 7, fame: 3 }
  ],
  landwirtschaft: [
    { title: 'Erntekisten-Abo für Betriebskantine', client: 'Werks-Kantine Hafen', roomId: 'cafe', work: 4, weeks: 5, cost: 300, baseCash: 3600, cust: 14, hype: 6, fame: 2 },
    { title: 'Regional-Lieferung Wochenmarkt', client: 'Marktgenossenschaft', roomId: 'hype', work: 3, weeks: 4, cost: 250, baseCash: 2900, cust: 12, hype: 5, fame: 2 },
    { title: 'Bodenproben- & Humus-Projekt', client: 'Agrar-Hochschule', roomId: 'lab', work: 5, weeks: 7, cost: 400, baseCash: 4500, cust: 6, hype: 7, fame: 3 },
    { title: 'Hoffest & Direktvermarktung', client: 'Landkreis Tourismus', roomId: 'studio', work: 4, weeks: 6, cost: 350, baseCash: 3800, cust: 16, hype: 9, fame: 3 }
  ],
  hardware_green: [
    { title: 'Kleinserie für Kommunal-Pilot', client: 'Stadtwerke Grünberg', roomId: 'lab', work: 5, weeks: 6, cost: 700, baseCash: 5600, cust: 8, hype: 7, fame: 3 },
    { title: 'Wartungsvertrag Industriepartner', client: 'Metallbau Krause', roomId: 'scale', work: 5, weeks: 7, cost: 500, baseCash: 5100, cust: 7, hype: 4, fame: 2 },
    { title: 'Messe-Prototyp für Fachkongress', client: 'TechForum Süd', roomId: 'studio', work: 4, weeks: 5, cost: 600, baseCash: 4400, cust: 10, hype: 9, fame: 3 },
    { title: 'Nachhaltigkeits-Zertifizierung', client: 'Prüfinstitut DIN', roomId: 'impact', work: 4, weeks: 6, cost: 450, baseCash: 3900, cust: 6, hype: 6, fame: 2 }
  ],
  default: [
    { title: 'Pilotprojekt für Mittelständler', client: 'Werkstatt-Gruppe Nord', roomId: 'lab', work: 4, weeks: 6, cost: 400, baseCash: 3600, cust: 9, hype: 5, fame: 2 },
    { title: 'Sonder-Integration (Eilauftrag)', client: 'Handelskontor Elbe', roomId: 'hype', work: 5, weeks: 5, cost: 550, baseCash: 4800, cust: 12, hype: 7, fame: 3 },
    { title: 'Kunden-Workshop & Fallstudie', client: 'Branchenverband DACH', roomId: 'cafe', work: 3, weeks: 5, cost: 200, baseCash: 2700, cust: 11, hype: 6, fame: 2 },
    { title: 'Fachartikel & Praxis-Webinar', client: 'Gründer-Magazin', roomId: 'studio', work: 4, weeks: 6, cost: 350, baseCash: 3400, cust: 14, hype: 8, fame: 3 },
    { title: 'Jahreslizenz-Vorbestellung', client: 'Kanzlei-Verbund Mitte', roomId: 'bank', work: 5, weeks: 7, cost: 450, baseCash: 5200, cust: 10, hype: 4, fame: 2 }
  ]
};

const MILESTONE_RELEASE_NAMES = {
  game_studio: ['Sternenlicht', 'Kiez-Chroniken', 'Nordwind', 'Kupferstadt', 'Zeitläufer', 'Hafen-Legende'],
  ecommerce_d2c: ['Kontor-Edition', 'Atelier-Linie', 'Nordlicht-Drop', 'Kiefer-Kollektion', 'Meister-Serie'],
  realestate: ['Quartier am Fleet', 'Backstein-Höfe', 'Grüner Kiez', 'Sonnenterrassen', 'Kontor-Residenz'],
  default: ['Generation 2.0', 'Kontor-Suite Pro', 'Meister-Edition', 'Nordstern-Release', 'Plattform-Sprung']
};

export function ensureDeskState(state) {
  if (!state) return null;
  if (!state.desk || typeof state.desk !== 'object') {
    state.desk = {
      offers: [],
      activeOrders: [],
      completedCount: 0,
      missedCount: 0,
      lastGeneratedMonth: 0,
      nextSeq: 1,
      lastMilestoneLaunchLevel: 0,
      lastLaunchShowdown: null
    };
  }
  if (!Array.isArray(state.desk.offers)) state.desk.offers = [];
  if (!Array.isArray(state.desk.activeOrders)) state.desk.activeOrders = [];
  if (typeof state.desk.nextSeq !== 'number') state.desk.nextSeq = 1;
  if (typeof state.desk.lastMilestoneLaunchLevel !== 'number') state.desk.lastMilestoneLaunchLevel = 0;

  const hasBigCo = !state.lifecycle?.enabled || Boolean(state.lifecycle.hasBigCompany);
  if (hasBigCo && (state.desk.lastGeneratedMonth !== state.month || state.desk.offers.length === 0)) {
    refreshDeskOffers(state);
  }
  return state.desk;
}

export function refreshDeskOffers(state) {
  const desk = state.desk;
  const st = getSectorType(state.ideaId);
  const pool = ORDER_POOLS[st] || ORDER_POOLS[state.ideaId] || ORDER_POOLS.default;
  const activeTitles = new Set(desk.activeOrders.map((o) => o.title));

  // Skalierung passend zur Firmengröße (spürbar, aber nie Wirtschaft brechend)
  const stageScale = Math.min(4.2, 1 + Math.max(0, (state.productLevel || 1) - 1) * 0.14 + (state.employees?.length || 0) * 0.12);

  // Vorhandene gültige Angebote aus dem Vormonat begrenzt mitnehmen, bis MAX_OFFERS voll sind
  const kept = desk.offers.filter((o) => !activeTitles.has(o.title) && (o.expiresMonth || state.month) >= state.month).slice(0, 1);
  const usedTitles = new Set([...activeTitles, ...kept.map((o) => o.title)]);

  const candidates = pool.filter((tpl) => !usedTitles.has(tpl.title));
  const fresh = [...kept];

  while (fresh.length < MAX_OFFERS && candidates.length > 0) {
    const idx = Math.floor(nextRandom(state) * candidates.length);
    const tpl = candidates.splice(idx, 1)[0];
    const variance = 0.9 + nextRandom(state) * 0.24;
    const rewardCash = Math.round((tpl.baseCash * stageScale * variance) / 50) * 50;
    const costCash = Math.round((tpl.cost * Math.min(2.6, stageScale)) / 50) * 50;
    const workNeeded = Math.max(3, Math.min(9, tpl.work + (stageScale > 2.2 ? 1 : 0)));
    const deadlineWeeks = Math.max(4, tpl.weeks);
    const urgency = deadlineWeeks <= 5 ? 'Eilig' : workNeeded >= 5 ? 'Anspruchsvoll' : 'Solide';

    fresh.push({
      id: `ord-m${state.month}-${desk.nextSeq++}`,
      title: tpl.title,
      client: tpl.client,
      roomId: tpl.roomId,
      workNeeded,
      deadlineWeeks,
      costCash,
      rewardCash,
      rewardCustomers: Math.max(1, Math.round(tpl.cust * (1 + (stageScale - 1) * 0.45))),
      rewardHype: tpl.hype,
      rewardFame: tpl.fame,
      urgency,
      expiresMonth: state.month + 1
    });
  }

  desk.offers = fresh;
  desk.lastGeneratedMonth = state.month;
  return desk.offers;
}

export function getWeeklyWorkPower(state) {
  const team = (state.employees || []).reduce((sum, e) => {
    const moraleFactor = Math.max(0.55, Math.min(1.2, (e.morale || 70) / 85));
    const hoursFactor = (e.hoursPct || 100) / 100;
    return sum + (0.45 + (e.skill || 1) * 0.14) * moraleFactor * hoursFactor;
  }, 0);
  const founderBase = state.job?.employed ? 0.72 : 1.05;
  return +(founderBase + team).toFixed(2);
}

export function acceptDeskOrder(state, orderId) {
  const desk = ensureDeskState(state);
  if (desk.activeOrders.length >= MAX_ACTIVE_ORDERS) {
    return { ok: false, message: `Maximal ${MAX_ACTIVE_ORDERS} laufende Aufträge gleichzeitig möglich.` };
  }
  const idx = desk.offers.findIndex((o) => o.id === orderId);
  if (idx < 0) return { ok: false, message: 'Auftrag ist nicht mehr in der Ablage.' };
  const offer = desk.offers[idx];
  if (offer.costCash > 0 && state.cash < offer.costCash) {
    return { ok: false, message: `Für die Vorleistung fehlen ${offer.costCash.toLocaleString('de-DE')} € in der Kasse.` };
  }

  if (offer.costCash > 0) state.cash -= offer.costCash;
  desk.offers.splice(idx, 1);
  const active = {
    ...offer,
    workDone: 0,
    weeksLeft: offer.deadlineWeeks,
    acceptedMonth: state.month
  };
  desk.activeOrders.push(active);
  return {
    ok: true,
    order: active,
    message: `Auftrag „${active.title}“ angenommen${offer.costCash > 0 ? ` (-${offer.costCash.toLocaleString('de-DE')} € Vorleistung)` : ''}.`
  };
}

export function dismissDeskOrder(state, orderId) {
  const desk = ensureDeskState(state);
  const idx = desk.offers.findIndex((o) => o.id === orderId);
  if (idx < 0) return { ok: false, message: 'Auftrag nicht gefunden.' };
  const [removed] = desk.offers.splice(idx, 1);
  return { ok: true, message: `Anfrage „${removed.title}“ abgelehnt.` };
}

function finalizeCompletedOrder(state, order) {
  state.cash += order.rewardCash;
  state.customers = (state.customers || 0) + (order.rewardCustomers || 0);
  state.hype = Math.min(100, (state.hype || 0) + (order.rewardHype || 0));
  if (state.engagement) {
    state.engagement.fame = (state.engagement.fame || 0) + (order.rewardFame || 0);
  }
  state.desk.completedCount = (state.desk.completedCount || 0) + 1;
  state.newsFeed = [
    {
      month: state.month,
      title: `Auftrag geliefert: ${order.title}`,
      text: `${order.client} zahlt +${order.rewardCash.toLocaleString('de-DE')} € (+${order.rewardCustomers} Kunden, +${order.rewardHype} Ruf).`,
      good: true
    },
    ...(state.newsFeed || [])
  ].slice(0, 40);
}

export function workOnDeskOrder(state, orderId) {
  const desk = ensureDeskState(state);
  if ((state.actionsLeft || 0) < 1) {
    return { ok: false, message: 'Keine Aktionspunkte mehr frei in diesem Monat.' };
  }
  const idx = desk.activeOrders.findIndex((o) => o.id === orderId);
  if (idx < 0) return { ok: false, message: 'Laufender Auftrag nicht gefunden.' };

  const order = desk.activeOrders[idx];
  const power = Math.max(1.6, getWeeklyWorkPower(state) * 1.85);
  state.actionsLeft -= 1;
  order.workDone = +(Math.min(order.workNeeded, (order.workDone || 0) + power)).toFixed(2);

  if (order.workDone >= order.workNeeded) {
    desk.activeOrders.splice(idx, 1);
    finalizeCompletedOrder(state, order);
    return {
      ok: true,
      completed: true,
      order,
      message: `Auftrag „${order.title}“ fertiggestellt! +${order.rewardCash.toLocaleString('de-DE')} € & +${order.rewardCustomers} Kunden.`
    };
  }
  const pct = Math.round((order.workDone / order.workNeeded) * 100);
  return {
    ok: true,
    completed: false,
    order,
    message: `Einsatz an „${order.title}“: Fortschritt jetzt ${pct} %.`
  };
}

export function advanceDeskOrdersWeek(state) {
  const desk = ensureDeskState(state);
  if (!desk || desk.activeOrders.length === 0) {
    return { completed: [], expired: [], progressed: [] };
  }
  const totalPower = getWeeklyWorkPower(state);
  // Arbeit verteilt sich fair auf aktive Aufträge (mit kleinem Multitasking-Abzug bei 2 gleichzeitig)
  const perOrderPower = desk.activeOrders.length > 1 ? totalPower * 0.62 : totalPower;
  const completed = [];
  const expired = [];
  const progressed = [];
  const remaining = [];

  for (const order of desk.activeOrders) {
    order.workDone = +(Math.min(order.workNeeded, (order.workDone || 0) + perOrderPower)).toFixed(2);
    order.weeksLeft = Math.max(0, (order.weeksLeft || 1) - 1);

    if (order.workDone >= order.workNeeded) {
      finalizeCompletedOrder(state, order);
      completed.push(order);
    } else if (order.weeksLeft <= 0) {
      desk.missedCount = (desk.missedCount || 0) + 1;
      state.hype = Math.max(0, (state.hype || 0) - 4);
      state.newsFeed = [
        {
          month: state.month,
          title: `Frist verpasst: ${order.title}`,
          text: `${order.client} hat den Auftrag wegen Terminüberschreitung storniert (-4 Ruf).`,
          good: false
        },
        ...(state.newsFeed || [])
      ].slice(0, 40);
      expired.push(order);
    } else {
      progressed.push(order);
      remaining.push(order);
    }
  }
  desk.activeOrders = remaining;
  return { completed, expired, progressed };
}

// ==================== INTERAKTIVER LAUNCH-SHOWDOWN ====================
export function getLaunchShowdownReadiness(state) {
  if (!state) return { ready: false, kind: 'milestone', title: '', progress: 0, target: 3 };
  const desk = ensureDeskState(state);
  if (state.ideaId === 'gaming-studio') {
    const gs = state.sectorOps?.gameStudio || { currentTitle: 'Projekt Sternenlicht', buildProgress: 0, releases: [] };
    const prog = Math.min(3, gs.buildProgress || 0);
    return {
      ready: prog >= 3,
      kind: 'game',
      label: 'Spiele-Release',
      title: gs.currentTitle || 'Projekt Sternenlicht',
      progress: prog,
      target: 3
    };
  }
  if (state.ideaId === 'ecom-marke') {
    const ec = state.sectorOps?.ecom || { currentDrop: 'Herbst-Edition', dropProgress: 0, dropsLaunched: [] };
    const prog = Math.min(3, ec.dropProgress || 0);
    return {
      ready: prog >= 3,
      kind: 'ecom',
      label: 'Kollektions-Drop',
      title: ec.currentDrop || 'Herbst-Edition',
      progress: prog,
      target: 3
    };
  }
  const st = getSectorType(state.ideaId);
  const sinceLast = Math.max(0, (state.productLevel || 1) - (desk.lastMilestoneLaunchLevel || 0));
  const names = MILESTONE_RELEASE_NAMES[st] || MILESTONE_RELEASE_NAMES.default;
  const idx = Math.floor((desk.lastMilestoneLaunchLevel || 0) / 3) % names.length;
  return {
    ready: sinceLast >= 3,
    kind: 'milestone',
    label: 'Meilenstein-Launch',
    title: `${state.companyName}: ${names[idx]}`,
    progress: Math.min(3, sinceLast),
    target: 3
  };
}

const CRITIC_PROFILES = [
  {
    name: 'Kontor-Kritik',
    role: 'Fachredaktion',
    quotesHigh: [
      'Handwerklich blitzsauber und überraschend eigenständig.',
      'Man spürt in jedem Detail die klare Handschrift des Teams.',
      'Ein echtes Ausrufezeichen im deutschen Markt.'
    ],
    quotesMid: [
      'Solide Basis mit guten Ideen, aber noch Luft im Feinschliff.',
      'Ordentlicher Auftritt, der seine Stammkundschaft überzeugt.'
    ],
    quotesLow: [
      'Wirkt leider überhastet veröffentlicht, hier fehlt noch Substanz.',
      'Gute Ansätze, doch Kinderkrankheiten trüben den ersten Eindruck.'
    ]
  },
  {
    name: 'Markt-Kompass',
    role: 'Wirtschafts-Echo',
    quotesHigh: [
      'Starkes Preis-Leistungs-Verhältnis mit enormem Empfehlungspotenzial.',
      'Trifft genau den Nerv der Zielgruppe und trägt sich sofort.'
    ],
    quotesMid: [
      'Vernünftig kalkuliert, dürfte solide Verkäufe einfahren.',
      'Stimmiges Angebot, das sich im Mittelfeld behauptet.'
    ],
    quotesLow: [
      'Die Positionierung bleibt blass, Kunden vergleichen kritisch.',
      'Zu wenig Strahlkraft für die angepeilte Preisklasse.'
    ]
  },
  {
    name: 'Publikums-Stimme',
    role: 'Community-Urteil',
    quotesHigh: [
      'Genau darauf haben wir gewartet! Wird sofort weiterempfohlen.',
      'Mit Liebe gemacht, die ersten Reaktionen überschlagen sich.'
    ],
    quotesMid: [
      'Macht Spaß und löst ein echtes Problem im Alltag.',
      'Sympathisches Produkt, die Community bleibt dran.'
    ],
    quotesLow: [
      'Netter Versuch, aber viele warten erst mal auf das nächste Update.',
      'Die Erwartungen waren höher als das fertige Ergebnis.'
    ]
  }
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function executeLaunchShowdown(state, { title = '', qualityFocus = 60, hypeFocus = 55 } = {}) {
  const desk = ensureDeskState(state);
  const info = getLaunchShowdownReadiness(state);
  if (!info.ready) {
    return { ok: false, message: `Noch nicht startklar (${info.progress}/${info.target} Entwicklungs-Schritte im Labor).` };
  }
  if ((state.actionsLeft || 0) < 1) {
    return { ok: false, message: 'Für den Launch wird 1 Aktionspunkt benötigt.' };
  }

  const q = clamp(Number(qualityFocus) || 50, 0, 100);
  const h = clamp(Number(hypeFocus) || 50, 0, 100);
  const releaseTitle = String(title || info.title || 'Neuer Release').trim().slice(0, 38) || info.title;

  state.actionsLeft -= 1;

  // Branchen-Sweetspot für Qualitäts- & Inszenierungs-Slider
  const idealQ = info.kind === 'game' ? 72 : info.kind === 'ecom' ? 58 : 66;
  const idealH = info.kind === 'ecom' ? 70 : info.kind === 'game' ? 62 : 54;
  const alignmentBonus = Math.max(-8, 12 - (Math.abs(q - idealQ) * 0.14 + Math.abs(h - idealH) * 0.14));

  const teamBonus = Math.min(18, (state.employees?.length || 0) * 3.5);
  const levelBonus = Math.min(26, (state.productLevel || 1) * 3.2);
  const hypeBonus = Math.min(14, (state.hype || 0) * 0.18);
  const baseQuality = clamp(46 + levelBonus + teamBonus + hypeBonus + alignmentBonus, 38, 96);

  const reviews = CRITIC_PROFILES.map((cp, idx) => {
    const jitter = (nextRandom(state) - 0.45) * 14;
    const focusShift = idx === 0 ? (q - 50) * 0.12 : idx === 1 ? (50 - Math.abs(q - h)) * 0.08 : (h - 50) * 0.12;
    const raw100 = clamp(Math.round(baseQuality + jitter + focusShift), 34, 99);
    const score10 = +(raw100 / 10).toFixed(1);
    const qPool = score10 >= 8.0 ? cp.quotesHigh : score10 >= 6.2 ? cp.quotesMid : cp.quotesLow;
    const quote = qPool[Math.floor(nextRandom(state) * qPool.length)];
    return {
      outlet: cp.name,
      role: cp.role,
      score10,
      raw100,
      quote
    };
  });

  const avgScore = Math.round(reviews.reduce((s, r) => s + r.raw100, 0) / reviews.length);
  const hypeMult = 0.85 + (h / 100) * 0.45;
  const qualityRetention = 0.85 + (q / 100) * 0.35;
  const scaleBase = Math.max(1, (state.productLevel || 1) * 0.45 + (state.customers || 0) * 0.03 + 1);
  const revenue = Math.round((2400 + avgScore * 115 * scaleBase * hypeMult) / 50) * 50;
  const newCustomers = Math.max(6, Math.round((8 + avgScore * 0.38) * qualityRetention * (1 + (state.hype || 0) / 140)));
  const hypeGain = Math.max(4, Math.round(5 + (avgScore - 50) * 0.25 + (h / 100) * 6));
  const fameGain = avgScore >= 85 ? 6 : avgScore >= 72 ? 4 : 2;

  state.cash += revenue;
  state.customers = (state.customers || 0) + newCustomers;
  state.hype = Math.min(100, (state.hype || 0) + hypeGain);
  if (state.engagement) {
    state.engagement.fame = (state.engagement.fame || 0) + fameGain;
  }

  // Branchen-Fortschritt sauber zurücksetzen / verbuchen
  if (info.kind === 'game') {
    if (!state.sectorOps) state.sectorOps = {};
    if (!state.sectorOps.gameStudio) state.sectorOps.gameStudio = { currentTitle: releaseTitle, buildProgress: 0, releases: [] };
    const gs = state.sectorOps.gameStudio;
    gs.releases = [{ title: releaseTitle, score: avgScore, revenue, month: state.month }, ...(gs.releases || [])].slice(0, 12);
    gs.buildProgress = 0;
    const nextTitles = MILESTONE_RELEASE_NAMES.game_studio;
    gs.currentTitle = `Projekt ${nextTitles[gs.releases.length % nextTitles.length]}`;
  } else if (info.kind === 'ecom') {
    if (!state.sectorOps) state.sectorOps = {};
    if (!state.sectorOps.ecom) state.sectorOps.ecom = { currentDrop: releaseTitle, dropProgress: 0, dropsLaunched: [] };
    const ec = state.sectorOps.ecom;
    ec.dropsLaunched = [{ title: releaseTitle, score: avgScore, revenue, month: state.month }, ...(ec.dropsLaunched || [])].slice(0, 12);
    ec.dropProgress = 0;
    const nextDrops = MILESTONE_RELEASE_NAMES.ecommerce_d2c;
    ec.currentDrop = nextDrops[ec.dropsLaunched.length % nextDrops.length];
  } else {
    desk.lastMilestoneLaunchLevel = state.productLevel || 1;
  }

  const verdict =
    avgScore >= 86
      ? 'Meisterwerk! Die Presse feiert deinen Launch.'
      : avgScore >= 74
        ? 'Starker Erfolg! Kundschaft und Presse sind überzeugt.'
        : avgScore >= 60
          ? 'Solider Marktstart mit verlässlicher Nachfrage.'
          : 'Durchwachsenes Echo, aber wertvolle Erfahrung für den nächsten Wurf.';

  const result = {
    kind: info.kind,
    label: info.label,
    title: releaseTitle,
    month: state.month,
    qualityFocus: q,
    hypeFocus: h,
    avgScore,
    verdict,
    reviews,
    revenue,
    newCustomers,
    hypeGain,
    fameGain
  };

  desk.lastLaunchShowdown = result;
  state.newsFeed = [
    {
      month: state.month,
      title: `Launch-Showdown: ${releaseTitle} (${avgScore}/100)`,
      text: `${verdict} Erlös +${revenue.toLocaleString('de-DE')} €, +${newCustomers} Kunden.`,
      good: avgScore >= 65
    },
    ...(state.newsFeed || [])
  ].slice(0, 40);

  return {
    ok: true,
    result,
    message: `Launch „${releaseTitle}“: ${avgScore}/100 Pkt. · +${revenue.toLocaleString('de-DE')} € · +${newCustomers} Kunden!`
  };
}
