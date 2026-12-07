// Kontor-Panorama-Illustrationen für Privatleben, Hauptberuf & Immobilien-Bestand (Papier, Kiefer & Terrakotta).

export function renderPrivateLifeSceneSVG(life) {
  const homeId = life.homeId || 'wg';
  const carId = life.carId || 'bike';
  const hasPartner = life.relationshipStage >= 2;
  const kidsCount = life.children || 0;

  let houseSvg = '';
  if (homeId === 'parents-home') {
    houseSvg = `
      <polygon points="278,100 400,40 522,100" fill="#a3401d" stroke="#faf5eb" stroke-width="3"/>
      <rect x="294" y="96" width="212" height="124" rx="14" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5"/>
      <rect x="318" y="116" width="54" height="44" rx="8" fill="#d9e5dc"/>
      <rect x="428" y="116" width="54" height="44" rx="8" fill="#faefd6"/>
      <rect x="380" y="156" width="42" height="64" rx="8" fill="#784d06"/>
      <text x="400" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4a3f35">Elternhaus</text>
    `;
  } else if (homeId === 'student-dorm') {
    houseSvg = `
      <rect x="284" y="64" width="232" height="156" rx="14" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5"/>
      <rect x="304" y="84" width="42" height="36" rx="7" fill="#faefd6"/>
      <rect x="364" y="84" width="42" height="36" rx="7" fill="#dfecf7"/>
      <rect x="424" y="84" width="42" height="36" rx="7" fill="#faefd6"/>
      <rect x="304" y="132" width="42" height="36" rx="7" fill="#dfecf7"/>
      <rect x="424" y="132" width="42" height="36" rx="7" fill="#dfecf7"/>
      <rect x="368" y="162" width="60" height="58" rx="8" fill="#1f4e78"/>
      <text x="400" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1f4e78">Campus- &amp; Azubi-Wohnheim</text>
    `;
  } else if (homeId === 'wg') {
    houseSvg = `
      <rect x="290" y="72" width="220" height="148" rx="14" fill="#f3eadb" stroke="#d5c7b0" stroke-width="2.5"/>
      <rect x="315" y="95" width="48" height="44" rx="8" fill="#faefd6"/>
      <rect x="385" y="95" width="48" height="44" rx="8" fill="#d9e5dc"/>
      <rect x="448" y="95" width="40" height="44" rx="8" fill="#d9e5dc"/>
      <rect x="375" y="162" width="50" height="58" rx="8" fill="#a3401d"/>
      <text x="400" y="62" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4a3f35">Altbau-WG</text>
    `;
  } else if (homeId === 'city-apt') {
    houseSvg = `
      <rect x="275" y="56" width="250" height="164" rx="16" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5"/>
      <rect x="295" y="78" width="90" height="52" rx="10" fill="#faefd6"/>
      <rect x="405" y="78" width="95" height="52" rx="10" fill="#dfecf7"/>
      <rect x="290" y="128" width="100" height="10" rx="5" fill="#5e5043"/>
      <rect x="372" y="158" width="56" height="62" rx="10" fill="#1d312b"/>
    `;
  } else if (homeId === 'penthouse-rent') {
    houseSvg = `
      <rect x="260" y="42" width="280" height="178" rx="18" fill="#faf5eb" stroke="#c9b48f" stroke-width="2.5"/>
      <rect x="280" y="58" width="240" height="64" rx="12" fill="#faefd6"/>
      <circle cx="310" cy="108" r="14" fill="#1c6642"/>
      <circle cx="490" cy="108" r="14" fill="#1c6642"/>
      <rect x="368" y="154" width="64" height="66" rx="10" fill="#1d312b"/>
    `;
  } else if (homeId === 'townhouse-own') {
    houseSvg = `
      <polygon points="265,95 400,32 535,95" fill="#a3401d" stroke="#faf5eb" stroke-width="3"/>
      <rect x="282" y="92" width="236" height="128" rx="14" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5"/>
      <rect x="308" y="114" width="64" height="48" rx="9" fill="#faefd6"/>
      <rect x="428" y="114" width="64" height="48" rx="9" fill="#faefd6"/>
      <rect x="380" y="154" width="42" height="66" rx="8" fill="#1c6642"/>
      <rect x="350" y="52" width="95" height="24" rx="4" fill="#1d312b" transform="rotate(-24 395 64)"/>
    `;
  } else {
    houseSvg = `
      <rect x="220" y="76" width="360" height="144" rx="20" fill="#faf5eb" stroke="#c9b48f" stroke-width="3"/>
      <rect x="250" y="44" width="210" height="58" rx="14" fill="#f3eadb" stroke="#d5c7b0" stroke-width="2"/>
      <rect x="245" y="102" width="135" height="72" rx="12" fill="#dfecf7"/>
      <rect x="405" y="102" width="145" height="72" rx="12" fill="#faefd6"/>
      <ellipse cx="145" cy="212" rx="95" ry="22" fill="#1f4e78" opacity="0.28"/>
    `;
  }

  const carLabels = {
    bike: 'Fahrrad',
    compact: 'Kompaktwagen',
    'company-ev': 'E-Dienstwagen',
    'family-suv': 'Familien-Van',
    'gt-sport': 'Sportwagen'
  };
  const carLabel = carLabels[carId] || 'Fahrrad';
  const familyLabel = hasPartner
    ? `${life.relationshipStage >= 4 ? 'Verheiratet' : 'Partnerschaft'}${kidsCount > 0 ? ` · ${kidsCount} Kind${kidsCount === 1 ? '' : 'er'}` : ''}`
    : kidsCount > 0
      ? `Allein · ${kidsCount} Kind${kidsCount === 1 ? '' : 'er'}`
      : 'Single-Haushalt';

  return `
    <svg viewBox="0 0 800 250" class="scene-banner-svg" role="img" aria-label="Dein Privatleben und Zuhause">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e6dac5" />
          <stop offset="60%" stop-color="#efe6d5" />
          <stop offset="100%" stop-color="#dff2e7" />
        </linearGradient>
      </defs>
      <rect width="800" height="250" rx="18" fill="url(#skyGrad)" />
      <circle cx="690" cy="56" r="30" fill="#d9a441" opacity="0.55" />
      <path d="M0 198 Q400 182 800 198 L800 250 L0 250 Z" fill="#c5dec9" />
      <rect x="0" y="216" width="800" height="34" fill="#b4d2ba" opacity="0.55" />
      <rect x="86" y="158" width="12" height="46" rx="5" fill="#784d06" />
      <circle cx="92" cy="144" r="32" fill="#1d312b" opacity="0.88" />
      <circle cx="76" cy="152" r="22" fill="#1c6642" />
      <rect x="694" y="158" width="12" height="46" rx="5" fill="#784d06" />
      <circle cx="700" cy="142" r="30" fill="#1c6642" />
      ${houseSvg}
      <g transform="translate(565, 198)">
        <rect x="-12" y="-26" width="142" height="32" rx="10" fill="#192420" opacity="0.92" />
        <text x="59" y="-6" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7efe2">${carLabel}</text>
      </g>
      <g transform="translate(115, 198)">
        <rect x="-12" y="-26" width="154" height="32" rx="10" fill="#192420" opacity="0.92" />
        <text x="65" y="-6" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7efe2">${familyLabel}</text>
      </g>
    </svg>
  `;
}

export function renderEmploymentSceneSVG(job) {
  return `
    <svg viewBox="0 0 800 230" class="scene-banner-svg" role="img" aria-label="Dein Angestelltenverhältnis">
      <defs>
        <linearGradient id="officeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e6dac5" />
          <stop offset="100%" stop-color="#faf5eb" />
        </linearGradient>
      </defs>
      <rect width="800" height="230" rx="18" fill="url(#officeGrad)" />
      <rect x="40" y="28" width="240" height="125" rx="12" fill="#dfecf7" stroke="#faf5eb" stroke-width="4" />
      <rect x="65" y="72" width="38" height="81" rx="4" fill="#9fb9cf" />
      <rect x="115" y="54" width="46" height="99" rx="4" fill="#6f90ab" />
      <rect x="175" y="84" width="42" height="69" rx="4" fill="#9fb9cf" />
      <rect x="330" y="138" width="210" height="14" rx="6" fill="#784d06" />
      <rect x="355" y="152" width="12" height="56" fill="#5e5043" />
      <rect x="503" y="152" width="12" height="56" fill="#5e5043" />
      <rect x="395" y="80" width="84" height="52" rx="8" fill="#1d312b" stroke="#faf5eb" stroke-width="3" />
      <rect x="430" y="132" width="14" height="8" fill="#4a3f35" />
      <rect x="615" y="42" width="125" height="166" rx="10" fill="#d5c7b0" stroke="#faf5eb" stroke-width="3" />
      <rect x="632" y="62" width="91" height="44" rx="8" fill="#faefd6" />
      <text x="677" y="89" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4a3f35">LEITUNG</text>
      <circle cx="718" cy="132" r="5" fill="#a3401d" />
      <rect x="300" y="24" width="276" height="34" rx="10" fill="#192420" />
      <text x="438" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#f7efe2">
        ${job.employed ? `${job.hoursPct} % Anstellung${job.NettoText ? ` · ${job.NettoText}` : ''}` : 'Vollzeit-Unternehmer:in (gekündigt)'}
      </text>
    </svg>
  `;
}

export function renderPropTechSceneSVG(projectsCount, unitsHeld) {
  return `
    <svg viewBox="0 0 800 220" class="scene-banner-svg" role="img" aria-label="Immobilien-Startup Projektentwicklung">
      <defs>
        <linearGradient id="propSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e6dac5" />
          <stop offset="100%" stop-color="#dff2e7" />
        </linearGradient>
      </defs>
      <rect width="800" height="220" rx="18" fill="url(#propSky)" />
      <path d="M0 182 Q400 168 800 182 L800 220 L0 220 Z" fill="#b4d2ba" />
      <rect x="118" y="38" width="10" height="148" fill="#a3401d" />
      <rect x="75" y="38" width="155" height="8" fill="#c97a2b" />
      <line x1="205" y1="46" x2="205" y2="96" stroke="#4a3f35" stroke-width="2" />
      <rect x="182" y="96" width="46" height="26" rx="4" fill="#faefd6" stroke="#a3401d" stroke-width="2" />
      <rect x="310" y="68" width="150" height="118" rx="12" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5" />
      <rect x="328" y="86" width="38" height="32" rx="6" fill="#dfecf7" />
      <rect x="382" y="86" width="60" height="32" rx="6" fill="#dfecf7" />
      <rect x="328" y="130" width="38" height="32" rx="6" fill="#faefd6" />
      <rect x="382" y="130" width="60" height="32" rx="6" fill="#dff2e7" />
      <rect x="495" y="52" width="185" height="134" rx="12" fill="#dff2e7" stroke="#1c6642" stroke-opacity="0.35" stroke-width="2.5" />
      <rect x="515" y="42" width="145" height="12" rx="4" fill="#1d312b" />
      <text x="588" y="122" text-anchor="middle" font-size="13" font-weight="800" fill="#1d312b">
        ${projectsCount} Bauprojekte · ${unitsHeld} Mieteinheiten
      </text>
    </svg>
  `;
}

export function renderRealEstatePortfolioSceneSVG(buildings = [], devProjects = [], pf = {}) {
  const shownBuildings = buildings.slice(0, 4);
  const activeDev = devProjects[0] || null;

  const energyColor = (cls) => {
    if (cls === 'A+' || cls === 'B') return '#1c6642';
    if (cls === 'C' || cls === 'D') return '#784d06';
    return '#9e2a1c';
  };

  return `
    <svg viewBox="0 0 840 232" class="scene-banner-svg" role="img" aria-label="Dein Immobilienbestand und Bauträger-Quartier">
      <defs>
        <linearGradient id="immoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e6dac5" />
          <stop offset="55%" stop-color="#efe6d5" />
          <stop offset="100%" stop-color="#dff2e7" />
        </linearGradient>
      </defs>
      <rect width="840" height="232" rx="18" fill="url(#immoSky)" />
      <circle cx="760" cy="48" r="24" fill="#d9a441" opacity="0.55" />
      <path d="M0 190 Q420 176 840 190 L840 232 L0 232 Z" fill="#b4d2ba" />
      <rect x="0" y="206" width="840" height="26" fill="#4a3f35" opacity="0.14" />

      <rect x="20" y="16" width="510" height="34" rx="10" fill="#192420" />
      <text x="36" y="37" font-size="12" font-weight="700" fill="#f7efe2">
        ${pf.buildingCount || 0} ${(pf.buildingCount || 0) === 1 ? 'Haus' : 'Häuser'} (${pf.totalUnits || 0} WE) · Kaltmiete +${(pf.monthlyColdRent || 0).toLocaleString('de-DE')} €/M. · DSCR ${pf.dscr || '-'}x
      </text>

      ${
        shownBuildings.length === 0
          ? `
        <g transform="translate(80, 74)">
          <rect x="0" y="20" width="340" height="96" rx="14" fill="#faf5eb" stroke="#b9a890" stroke-dasharray="6 5" stroke-width="2" />
          <text x="170" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#221c17">Noch kein Bestandshaus im Portfolio</text>
          <text x="170" y="82" text-anchor="middle" font-size="11.5" fill="#5e5043">Prüfe ein Exposé per Gutachten, verhandle &amp; kaufe an.</text>
        </g>`
          : shownBuildings
              .map((b, i) => {
                const x = 36 + i * 136;
                const h = Math.min(118, 78 + b.units * 2);
                const y = 192 - h;
                return `
              <g transform="translate(${x}, ${y})">
                <polygon points="-6,6 58,-22 122,6" fill="${b.renovatedGeg ? '#1d312b' : '#a3401d'}" stroke="#faf5eb" stroke-width="2" />
                ${b.atticBuilt ? `<rect x="38" y="-12" width="40" height="16" rx="4" fill="#faefd6" stroke="#faf5eb" stroke-width="1.5" />` : ''}
                <rect x="0" y="6" width="116" height="${h}" rx="10" fill="${b.renovatedGeg ? '#dff2e7' : '#faf5eb'}" stroke="#d5c7b0" stroke-width="2.5" />
                <rect x="14" y="20" width="24" height="20" rx="4" fill="#dfecf7" />
                <rect x="46" y="20" width="24" height="20" rx="4" fill="#faefd6" />
                <rect x="78" y="20" width="24" height="20" rx="4" fill="#dfecf7" />
                <rect x="14" y="48" width="24" height="20" rx="4" fill="#faefd6" />
                <rect x="46" y="48" width="24" height="20" rx="4" fill="#dfecf7" />
                <rect x="78" y="48" width="24" height="20" rx="4" fill="#faefd6" />
                <rect x="8" y="-26" width="34" height="19" rx="6" fill="${energyColor(b.energyClass)}" />
                <text x="25" y="-13" text-anchor="middle" font-size="10.5" font-weight="800" fill="#faf5eb">${b.energyClass}</text>
                <text x="58" y="${h + 20}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#221c17">${b.units} WE · ${b.rentPerSqm.toFixed(1)} €</text>
              </g>`;
              })
              .join('')
      }

      <g transform="translate(590, 56)">
        <rect x="0" y="0" width="226" height="136" rx="14" fill="#faf5eb" stroke="#d5c7b0" stroke-width="2.5" />
        <rect x="26" y="16" width="8" height="104" fill="#a3401d" />
        <rect x="12" y="16" width="98" height="7" fill="#c97a2b" />
        <line x1="92" y1="23" x2="92" y2="58" stroke="#4a3f35" stroke-width="2" />
        <rect x="76" y="58" width="32" height="18" rx="4" fill="#faefd6" stroke="#a3401d" stroke-width="1.5" />
        ${
          activeDev
            ? `
          <text x="118" y="38" font-size="11.5" font-weight="800" fill="#1d312b">Phase ${activeDev.phase}/5</text>
          <text x="118" y="56" font-size="10.5" font-weight="700" fill="#221c17">${activeDev.units} Neubau-WE</text>
          <text x="118" y="74" font-size="10" fill="#1c6642" font-weight="800">Vorvertrieb: ${activeDev.presalePct} %</text>
          <rect x="118" y="84" width="92" height="8" rx="4" fill="#e6dac5" />
          <rect x="118" y="84" width="${Math.round((activeDev.phase / 5) * 92)}" height="8" rx="4" fill="#a3401d" />
          <text x="118" y="112" font-size="9.5" fill="#5e5043">${activeDev.phase === 5 ? 'Bereit zur Verwertung' : (activeDev.permitMonthsLeft > 0 ? `Prüfung: ${activeDev.permitMonthsLeft} M.` : 'Bauträger aktiv')}</text>
        `
            : `
          <text x="118" y="56" font-size="11.5" font-weight="800" fill="#221c17">Bauträger-Feld</text>
          <text x="118" y="76" font-size="10" fill="#5e5043">Sichere ein Grundstück</text>
          <text x="118" y="92" font-size="10" fill="#5e5043">für § 34 / Quartiersbau</text>
        `
        }
      </g>
    </svg>
  `;
}

export function getSeasonTheme(month = 1) {
  const idx = ((month - 1) % 12 + 12) % 12;
  if (idx <= 2) return { id: 'autumn', label: 'Goldener Herbst', tint: 'rgba(163, 64, 29, 0.12)' };
  if (idx <= 5) return { id: 'winter', label: 'Klarer Winter', tint: 'rgba(31, 78, 120, 0.12)' };
  if (idx <= 8) return { id: 'spring', label: 'Frischer Frühling', tint: 'rgba(28, 102, 66, 0.10)' };
  return { id: 'summer', label: 'Warmer Sommer', tint: 'rgba(217, 164, 65, 0.14)' };
}

export function renderClayDioramaBanner({
  imgSrc,
  badgeLeft,
  title,
  subtitle,
  gearBadges = [],
  seasonLabel = '',
  nightMode = false
}) {
  return `
    <div class="clay-diorama-banner ${nightMode ? 'night-lit' : ''}">
      <img src="${imgSrc}" alt="${title}" class="clay-diorama-img kontor-photo-grade" loading="lazy" />
      <div class="clay-diorama-overlay"></div>
      <div class="clay-diorama-top">
        <span class="clay-glass-pill">${badgeLeft}</span>
        ${seasonLabel ? `<span class="clay-glass-pill">${seasonLabel}</span>` : ''}
      </div>
      ${
        gearBadges.length > 0
          ? `<div class="clay-gear-strip" aria-label="Sichtbares Equipment im Raum">
              ${gearBadges.map((b) => `<span class="clay-gear-chip">${b}</span>`).join('')}
            </div>`
          : ''
      }
      <div class="clay-diorama-bottom">
        <strong>${title}</strong>
        <span>${subtitle}</span>
      </div>
    </div>
  `;
}

export function renderLifecycleHubSceneSVG(lc, life, founderName = 'Alex', ageLabel = '14 Jahre', phone = null, month = 1) {
  const phase = lc.phase || 'youth';
  const season = getSeasonTheme(month);
  const nightMode = Boolean(phone?.nightMode);

  const gearMap = {
    'ringlight-mic': 'Studio-Ringlicht',
    'coding-rig': 'Dual-Monitor-Rig',
    'maker-3d-printer': '3D-Drucker',
    'ergonomic-chair-bike': 'Fitness- & Ergonomie-Ecke'
  };
  const gearBadges = (phone?.gearOwned || []).map((id) => gearMap[id]).filter(Boolean);

  const imgSrc =
    phase === 'youth'
      ? './assets/scene_kontor_youth.svg'
      : phase === 'education'
        ? './assets/scene_kontor_youth.svg'
        : './assets/scene_kontor_home.svg';

  const title =
    phase === 'youth'
      ? `Jugendzimmer & Startup-Schreibtisch von ${founderName}`
      : phase === 'education'
        ? `Campus, Werkstatt & Aufbruch (${ageLabel})`
        : phase === 'retirement'
          ? `Ruhestand, Familiensitz & Lebenswerk (${ageLabel})`
          : `Dein Lebens- & Familienzentrum (${ageLabel})`;

  const subtitle =
    phase === 'youth'
      ? `${lc.youthStartup ? `${lc.youthStartup.companyName} (${lc.youthStartup.customers} Kunden)` : 'Spare per Nebenjob oder Online-Auftrag im GründerPhone.'}`
      : `Gesundheit ${lc.health} % · Energie ${lc.energy} % · Zufriedenheit ${life.happiness} %`;

  return renderClayDioramaBanner({
    imgSrc,
    badgeLeft: `${founderName} · ${ageLabel}`,
    title,
    subtitle,
    gearBadges,
    seasonLabel: season.label,
    nightMode
  });
}
