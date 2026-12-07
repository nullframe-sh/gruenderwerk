// Einheitliche redaktionelle Kontor-Porträts (Papier, Kiefer & Terrakotta)
// Ersetzt die alten lila 3D-Knetfiguren durch ein kohärentes, warmes Illustrations-System ohne OS-Emojis.
import { hashString } from './prng.js';

const PRESETS = {
  // Stabschefin Nora (warmes Terrakotta-Sakko, Messingbrille, Kontor-Bogen)
  'nova-ai-chief': {
    bg: '#f2e6d0',
    arch: '#e2cfb0',
    skin: '#f0c5a2',
    hair: '#4a2e1d',
    hairStyle: 'bob',
    shirt: '#fcf8ef',
    outer: '#b74a29',
    lapel: '#8f361b',
    glasses: true,
    glassesColor: '#9c722c',
    beard: false,
    seal: 'star'
  },
  // Gründer-Persönlichkeiten
  'nacht-architekt': {
    bg: '#e2eadf',
    arch: '#c9dac6',
    skin: '#f1c6a2',
    hair: '#24201c',
    hairStyle: 'quiff',
    shirt: '#eef5f0',
    outer: '#1d4d3e',
    lapel: '#13352a',
    glasses: true,
    glassesColor: '#2d3733',
    beard: false,
    seal: 'code'
  },
  'buehnen-magnet': {
    bg: '#f4e6db',
    arch: '#e4cbb9',
    skin: '#f4cbb0',
    hair: '#69321b',
    hairStyle: 'wavy',
    shirt: '#fdf8f0',
    outer: '#a84326',
    lapel: '#7e2f18',
    glasses: false,
    beard: false,
    seal: 'spark'
  },
  'serien-profi': {
    bg: '#efe5d2',
    arch: '#dccba9',
    skin: '#efc19b',
    hair: '#4a3525',
    hairStyle: 'short',
    shirt: '#f7f2e8',
    outer: '#8b572a',
    lapel: '#663d1b',
    glasses: false,
    beard: true,
    seal: 'compass'
  },
  'ideen-wirbel': {
    bg: '#f2e5d9',
    arch: '#e2cab6',
    skin: '#f5ccb0',
    hair: '#7c2d12',
    hairStyle: 'wavy',
    shirt: '#fbf5e6',
    outer: '#c05a33',
    lapel: '#8f3e1f',
    glasses: true,
    glassesColor: '#8d6428',
    beard: false,
    seal: 'spark'
  },
  'bilanz-stratege': {
    bg: '#e5ece8',
    arch: '#cddbd3',
    skin: '#f3cfb6',
    hair: '#2a2b2a',
    hairStyle: 'parted',
    shirt: '#faf8f2',
    outer: '#21423a',
    lapel: '#142a25',
    glasses: true,
    glassesColor: '#363b39',
    beard: false,
    seal: 'chart'
  },
  'wandel-pionierin': {
    bg: '#e3ede3',
    arch: '#c8dcc9',
    skin: '#d29368',
    hair: '#1f1a17',
    hairStyle: 'curly',
    shirt: '#f6f8f2',
    outer: '#256047',
    lapel: '#194432',
    glasses: false,
    beard: false,
    seal: 'leaf'
  },
  'reichweiten-profi': {
    bg: '#f3e7d6',
    arch: '#e2cca9',
    skin: '#eab389',
    hair: '#693c18',
    hairStyle: 'quiff',
    shirt: '#fdfaf3',
    outer: '#b8562b',
    lapel: '#8a3d1c',
    glasses: false,
    beard: false,
    seal: 'spark'
  },
  'struktur-profi': {
    bg: '#e8e4da',
    arch: '#d5cdbc',
    skin: '#f1c4a3',
    hair: '#3e2214',
    hairStyle: 'bob',
    shirt: '#faf7f0',
    outer: '#2c3d37',
    lapel: '#1d2925',
    glasses: false,
    beard: false,
    seal: 'chart'
  },
  'erfahrungs-anker': {
    bg: '#efe7d6',
    arch: '#ddd0b3',
    skin: '#f4d3bc',
    hair: '#9c968b',
    hairStyle: 'bob',
    shirt: '#faf6ec',
    outer: '#6b4728',
    lapel: '#4d311a',
    glasses: true,
    glassesColor: '#9c722c',
    beard: false,
    seal: 'crown'
  },

  // Freunde & Netzwerk im GründerPhone
  'friend-tariq': {
    bg: '#e2ebe5',
    arch: '#c8dbd0',
    skin: '#c88b61',
    hair: '#1e1b18',
    hairStyle: 'short',
    shirt: '#f4f6f0',
    outer: '#1f4f40',
    lapel: '#15382d',
    glasses: true,
    glassesColor: '#2d3733',
    beard: true,
    seal: 'code'
  },
  'friend-zoey': {
    bg: '#f4e6d8',
    arch: '#e4ccb4',
    skin: '#f3c8aa',
    hair: '#78341c',
    hairStyle: 'wavy',
    shirt: '#fdf8f0',
    outer: '#c05934',
    lapel: '#903d1f',
    glasses: false,
    beard: false,
    seal: 'spark'
  },
  'friend-lukas': {
    bg: '#eee4d3',
    arch: '#dcc9ab',
    skin: '#eab992',
    hair: '#5c3c22',
    hairStyle: 'quiff',
    shirt: '#f7f2e7',
    outer: '#7e5229',
    lapel: '#5a3819',
    glasses: false,
    beard: true,
    seal: 'compass'
  },
  'friend-elena': {
    bg: '#e5ece8',
    arch: '#cddbd4',
    skin: '#e8b58e',
    hair: '#2b2019',
    hairStyle: 'bob',
    shirt: '#faf7f1',
    outer: '#264b42',
    lapel: '#19352e',
    glasses: true,
    glassesColor: '#9c722c',
    beard: false,
    seal: 'chart'
  },

  // Abteilungs- & Kanzlei-Charaktere
  stratege: { bg: '#e6ece8', arch: '#d0ddd5', skin: '#f3cab0', hair: '#2e2724', hairStyle: 'bob', shirt: '#faf8f2', outer: '#22473d', lapel: '#17322b', glasses: true, beard: false, seal: 'chart' },
  expansion: { bg: '#e4ede6', arch: '#cadcc9', skin: '#d19066', hair: '#1d1917', hairStyle: 'short', shirt: '#f5f8f2', outer: '#1d5642', lapel: '#133c2d', glasses: false, beard: true, seal: 'compass' },
  medien: { bg: '#f4e6dc', arch: '#e4cab9', skin: '#f5cfb6', hair: '#6b271b', hairStyle: 'wavy', shirt: '#fdf7f1', outer: '#b1492b', lapel: '#83331b', glasses: false, beard: false, seal: 'spark' },
  technik: { bg: '#e5ebe9', arch: '#cbd8d4', skin: '#eec09b', hair: '#4a2e1b', hairStyle: 'quiff', shirt: '#f5f7f6', outer: '#284a54', lapel: '#1a343b', glasses: true, beard: false, seal: 'code' },
  reichweite: { bg: '#f2e6d7', arch: '#e1ccb1', skin: '#e6ae86', hair: '#422518', hairStyle: 'curly', shirt: '#fbf7ef', outer: '#b85b2c', lapel: '#88401c', glasses: false, beard: false, seal: 'spark' },
  kultur: { bg: '#f1e7d5', arch: '#dfd0b4', skin: '#ebb790', hair: '#57361a', hairStyle: 'short', shirt: '#fbf7ee', outer: '#8f5d24', lapel: '#674016', glasses: false, beard: true, seal: 'leaf' },
  roesterei: { bg: '#f0e5d5', arch: '#ddcbb0', skin: '#d89a6e', hair: '#292524', hairStyle: 'quiff', shirt: '#fbf4ea', outer: '#7c3f20', lapel: '#582a13', glasses: false, beard: true, seal: 'compass' },
  gemeinwohl: { bg: '#e3ede3', arch: '#c9dcc9', skin: '#f2c8ad', hair: '#75411c', hairStyle: 'wavy', shirt: '#f7f9f3', outer: '#266343', lapel: '#19462f', glasses: false, beard: false, seal: 'leaf' },
  kanzlei: { bg: '#ece6da', arch: '#d8ceb9', skin: '#f2cab1', hair: '#8d877d', hairStyle: 'parted', shirt: '#fcfaf4', outer: '#24352f', lapel: '#17231f', glasses: true, glassesColor: '#9c722c', beard: true, seal: 'crown' }
};

const SKIN_TONES = ['#f5cfb3', '#ecc09c', '#dfa579', '#c68659', '#9f633d'];
const HAIR_COLORS = ['#221d1a', '#4a2f1d', '#754422', '#945424', '#5c3c28', '#7d776e'];
const OUTER_COLORS = [
  { outer: '#1d4d3e', lapel: '#13352a', bg: '#e3ece6', arch: '#cadbd0' },
  { outer: '#b5512e', lapel: '#84381d', bg: '#f3e7da', arch: '#e2ccb5' },
  { outer: '#2c4c57', lapel: '#1d343d', bg: '#e5ecee', arch: '#cddbe0' },
  { outer: '#855829', lapel: '#5e3c1a', bg: '#f0e7d7', arch: '#dfd0b5' },
  { outer: '#325c42', lapel: '#21412d', bg: '#e4ede4', arch: '#cadbc9' },
  { outer: '#634232', lapel: '#452c20', bg: '#eee6dc', arch: '#dbd0c2' }
];
const HAIR_STYLES = ['short', 'bob', 'wavy', 'curly', 'quiff', 'parted'];

function buildHairBack(style, color) {
  if (style === 'wavy') {
    return `<path d="M27 54 C24 22, 96 22, 93 54 C92 78, 86 86, 79 84 L41 84 C34 86, 28 78, 27 54 Z" fill="${color}" />`;
  }
  if (style === 'bob') {
    return `<path d="M29 54 C28 22, 92 22, 91 54 C90 73, 86 79, 80 78 L40 78 C34 79, 30 73, 29 54 Z" fill="${color}" />`;
  }
  if (style === 'curly') {
    return `
      <circle cx="34" cy="40" r="14" fill="${color}" />
      <circle cx="60" cy="30" r="17" fill="${color}" />
      <circle cx="86" cy="40" r="14" fill="${color}" />
      <circle cx="30" cy="56" r="12" fill="${color}" />
      <circle cx="90" cy="56" r="12" fill="${color}" />`;
  }
  return '';
}

function buildHairFront(style, color) {
  switch (style) {
    case 'bob':
      return `<path d="M32 50 C34 25, 86 25, 88 50 C78 37, 46 36, 32 50 Z" fill="${color}" />`;
    case 'wavy':
      return `<path d="M31 48 C34 23, 86 23, 89 48 C79 34, 52 35, 31 48 Z" fill="${color}" />`;
    case 'curly':
      return `
        <circle cx="43" cy="34" r="10" fill="${color}" />
        <circle cx="60" cy="31" r="11" fill="${color}" />
        <circle cx="77" cy="34" r="10" fill="${color}" />`;
    case 'quiff':
      return `<path d="M34 48 C33 19, 77 15, 86 38 C86 44, 84 48, 82 48 C74 35, 46 35, 34 48 Z" fill="${color}" />`;
    case 'parted':
      return `<path d="M34 48 C35 23, 85 23, 86 48 C77 35, 57 34, 49 41 C43 38, 37 42, 34 48 Z" fill="${color}" />`;
    default:
      return `<path d="M34 48 C36 24, 84 24, 86 48 C76 36, 46 36, 34 48 Z" fill="${color}" />`;
  }
}

function buildSealGlyph(seal) {
  const map = {
    star: '<path d="M98 90 L100.4 95.6 L106 98 L100.4 100.4 L98 106 L95.6 100.4 L90 98 L95.6 95.6 Z" fill="#1d4d3e"/>',
    code: '<path d="M94 94 L90 98 L94 102 M102 94 L106 98 L102 102" fill="none" stroke="#1d4d3e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    spark: '<circle cx="98" cy="98" r="4.5" fill="#b74a29"/><circle cx="98" cy="98" r="8" fill="none" stroke="#b74a29" stroke-width="1.4" opacity="0.55"/>',
    compass: '<polygon points="98,90 101,98 98,106 95,98" fill="#9c722c"/><circle cx="98" cy="98" r="2" fill="#fbf7ee"/>',
    chart: '<path d="M92 102 V97 M98 102 V93 M104 102 V95" stroke="#1d4d3e" stroke-width="2.2" stroke-linecap="round"/>',
    leaf: '<path d="M92 103 C93 95, 99 92, 105 92 C104 99, 100 103, 92 103 Z" fill="#256047"/>',
    crown: '<path d="M91 102 L93 94 L98 98 L103 94 L105 102 Z" fill="#9c722c"/>'
  };
  const glyph = map[seal];
  if (!glyph) return '';
  return `<circle cx="98" cy="98" r="13" fill="#fbf7ee" stroke="#d9cbb0" stroke-width="1.5" />${glyph}`;
}

export function renderCharacterAvatar(key, _legacyEmoji = '', bgOverride = '') {
  let p = PRESETS[key];
  if (!p) {
    const h = hashString(String(key || 'emp'));
    const palette = OUTER_COLORS[(h >>> 9) % OUTER_COLORS.length];
    p = {
      bg: bgOverride || palette.bg,
      arch: palette.arch,
      skin: SKIN_TONES[h % SKIN_TONES.length],
      hair: HAIR_COLORS[(h >>> 3) % HAIR_COLORS.length],
      hairStyle: HAIR_STYLES[(h >>> 6) % HAIR_STYLES.length],
      shirt: '#faf6ee',
      outer: palette.outer,
      lapel: palette.lapel,
      glasses: (h & 3) === 0,
      glassesColor: '#363b39',
      beard: (h & 7) === 1,
      seal: ''
    };
  }

  const uid = `av-${hashString(`${key}-${bgOverride || p.bg}`).toString(36)}`;
  const bg = bgOverride && bgOverride !== '#e6dac5' ? bgOverride : p.bg;
  const gStroke = p.glassesColor || '#323a36';

  return `
    <svg viewBox="0 0 120 120" class="clay-avatar-svg kontor-portrait-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fcf8ef" />
          <stop offset="100%" stop-color="${bg}" />
        </linearGradient>
        <linearGradient id="${uid}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.skin}" />
          <stop offset="100%" stop-color="${p.skin}" stop-opacity="0.88" />
        </linearGradient>
      </defs>

      <!-- Warmes Kontor-Papier & Architektur-Bogen -->
      <rect width="120" height="120" rx="18" fill="url(#${uid}-bg)" />
      <path d="M18 120 V46 A42 42 0 0 1 102 46 V120 Z" fill="${p.arch || '#e2d4bc'}" opacity="0.52" />

      <!-- Haare hinten -->
      ${buildHairBack(p.hairStyle, p.hair)}

      <!-- Oberkörper & Kontor-Sakko -->
      <path d="M16 122 C18 86, 102 86, 104 122 Z" fill="${p.outer}" />
      <path d="M44 90 L60 116 L76 90 Z" fill="${p.shirt}" />
      <path d="M44 90 L37 104 L51 114 L54 106 Z" fill="${p.lapel || p.outer}" />
      <path d="M76 90 L83 104 L69 114 L66 106 Z" fill="${p.lapel || p.outer}" />

      <!-- Hals & Ohren -->
      <rect x="51" y="71" width="18" height="20" rx="8" fill="${p.skin}" />
      <path d="M51 77 Q60 83 69 77 L69 83 Q60 88 51 83 Z" fill="#8f5b3a" opacity="0.16" />
      <circle cx="35" cy="56" r="5.8" fill="${p.skin}" />
      <circle cx="85" cy="56" r="5.8" fill="${p.skin}" />

      <!-- Kopf -->
      <rect x="36" y="27" width="48" height="53" rx="24" fill="url(#${uid}-skin)" />
      <ellipse cx="45" cy="61" rx="4.6" ry="2.4" fill="#c45d3a" opacity="0.16" />
      <ellipse cx="75" cy="61" rx="4.6" ry="2.4" fill="#c45d3a" opacity="0.16" />

      <!-- Haare vorn -->
      ${buildHairFront(p.hairStyle, p.hair)}

      <!-- Brauen, Augen, Nase -->
      <path d="M43 46 Q49 43.5 54 46" fill="none" stroke="${p.hair}" stroke-width="2.1" stroke-linecap="round" />
      <path d="M66 46 Q71 43.5 77 46" fill="none" stroke="${p.hair}" stroke-width="2.1" stroke-linecap="round" />
      <circle cx="49" cy="53" r="3.1" fill="#1e2824" />
      <circle cx="71" cy="53" r="3.1" fill="#1e2824" />
      <circle cx="48" cy="52" r="1" fill="#ffffff" />
      <circle cx="70" cy="52" r="1" fill="#ffffff" />
      <path d="M60 53 L58.5 60 Q60 61.5 62 60" fill="none" stroke="#9b6745" stroke-width="1.6" stroke-linecap="round" opacity="0.65" />

      ${
        p.glasses
          ? `<circle cx="49" cy="53" r="8.2" fill="rgba(255,252,244,0.2)" stroke="${gStroke}" stroke-width="1.9" />
             <circle cx="71" cy="53" r="8.2" fill="rgba(255,252,244,0.2)" stroke="${gStroke}" stroke-width="1.9" />
             <line x1="57.2" y1="53" x2="62.8" y2="53" stroke="${gStroke}" stroke-width="1.8" />`
          : ''
      }
      ${
        p.beard
          ? `<path d="M41 64 C44 79, 76 79, 79 64 C70 68.5, 50 68.5, 41 64 Z" fill="${p.hair}" opacity="0.86" />`
          : ''
      }
      <path d="M53 66 Q60 71 67 66" fill="none" stroke="#7c3620" stroke-width="2.2" stroke-linecap="round" />

      ${buildSealGlyph(p.seal)}
    </svg>
  `;
}

// ==================== ALTERS-ADAPTIVER SPIELER-AVATAR ====================
export function getFounderAgeYears(state) {
  if (!state) return 26;
  if (state.lifecycle?.enabled && typeof state.lifecycle.ageMonths === 'number') {
    return Math.max(14, Math.floor(state.lifecycle.ageMonths / 12));
  }
  return 26 + Math.floor(Math.max(0, (state.month || 1) - 1) / 12);
}

export function getAgeStageInfo(ageYears = 26) {
  if (ageYears < 23) return { id: 'youth', label: 'Jugend', icon: '', seal: 'leaf', border: '#256047', bg: '#e3ede3' };
  if (ageYears < 40) return { id: 'young', label: 'Gründerzeit', icon: '', seal: 'compass', border: '#b74a29', bg: '#f2e6d5' };
  if (ageYears < 55) return { id: 'mature', label: 'Etabliert', icon: '', seal: 'chart', border: '#1d4d3e', bg: '#e3ece6' };
  if (ageYears < 70) return { id: 'senior', label: 'Senior', icon: '', seal: 'star', border: '#9c722c', bg: '#f3ebd8' };
  return { id: 'elder', label: 'Legende', icon: '', seal: 'crown', border: '#8b572a', bg: '#f2e5cb' };
}

export function renderFounderAvatarWithAge(archetypeId, ageYears = 26, sizePx = 44) {
  const stage = getAgeStageInfo(ageYears);
  const base = PRESETS[archetypeId] || PRESETS['serien-profi'];
  const hairColor =
    ageYears >= 70 ? '#e2e8f0'
      : ageYears >= 55 ? '#9c9589'
        : ageYears >= 44 ? '#6e685f'
          : base.hair;
  const outerColor =
    ageYears < 23 ? '#256047'
      : ageYears >= 70 ? '#6b4728'
        : base.outer;
  const showGlasses = base.glasses || ageYears >= 55;
  const showBeard = base.beard && ageYears >= 21;
  const showWrinkles = ageYears >= 45;
  const showDeepWrinkles = ageYears >= 65;
  const uid = `fav-${hashString(`${archetypeId}-${stage.id}-${sizePx}`).toString(36)}`;

  return `
    <div class="founder-age-avatar" style="width:${sizePx}px;height:${sizePx}px;border-radius:10px;overflow:hidden;border:2px solid ${stage.border};flex-shrink:0;position:relative;background:${stage.bg};" title="${stage.label} (${ageYears} Jahre)">
      <svg viewBox="0 0 120 120" class="clay-avatar-svg kontor-portrait-svg" aria-hidden="true" style="width:100%;height:100%;display:block;">
        <defs>
          <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fcf8ef" />
            <stop offset="100%" stop-color="${stage.bg}" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" rx="16" fill="url(#${uid}-bg)" />
        <path d="M18 120 V46 A42 42 0 0 1 102 46 V120 Z" fill="${base.arch || '#e2d4bc'}" opacity="0.48" />
        ${buildHairBack(base.hairStyle, hairColor)}
        <path d="M16 122 C18 86, 102 86, 104 122 Z" fill="${outerColor}" />
        <path d="M44 90 L60 116 L76 90 Z" fill="${base.shirt}" />
        ${ageYears >= 70 ? '<circle cx="60" cy="105" r="3.5" fill="#d9a441" />' : ''}
        <rect x="51" y="71" width="18" height="20" rx="8" fill="${base.skin}" />
        <circle cx="35" cy="56" r="5.6" fill="${base.skin}" />
        <circle cx="85" cy="56" r="5.6" fill="${base.skin}" />
        <rect x="36" y="27" width="48" height="53" rx="24" fill="${base.skin}" />
        ${buildHairFront(base.hairStyle, hairColor)}
        ${ageYears >= 40 && ageYears < 55 ? '<path d="M36 45 L42 42 M84 45 L78 42" stroke="#c8c2b6" stroke-width="2.4" stroke-linecap="round"/>' : ''}
        <path d="M43 46 Q49 43.5 54 46" fill="none" stroke="${hairColor}" stroke-width="2.1" stroke-linecap="round" />
        <path d="M66 46 Q71 43.5 77 46" fill="none" stroke="${hairColor}" stroke-width="2.1" stroke-linecap="round" />
        <circle cx="49" cy="53" r="3.1" fill="#1e2824" />
        <circle cx="71" cy="53" r="3.1" fill="#1e2824" />
        <circle cx="48" cy="52" r="1" fill="#ffffff" />
        <circle cx="70" cy="52" r="1" fill="#ffffff" />
        ${showWrinkles ? '<path d="M48 39 Q60 37 72 39" fill="none" stroke="#9a6b4c" stroke-width="1.2" opacity="0.45" stroke-linecap="round"/>' : ''}
        ${showDeepWrinkles ? '<path d="M40 56 Q38 59 41 62 M80 56 Q82 59 79 62 M46 42 Q60 40 74 42" fill="none" stroke="#9a6b4c" stroke-width="1.2" opacity="0.5" stroke-linecap="round"/>' : ''}
        <path d="M60 53 L58.5 60 Q60 61.5 62 60" fill="none" stroke="#9b6745" stroke-width="1.6" stroke-linecap="round" opacity="0.65" />
        ${
          showGlasses
            ? '<circle cx="49" cy="53" r="8.2" fill="rgba(255,252,244,0.2)" stroke="#323a36" stroke-width="1.9"/><circle cx="71" cy="53" r="8.2" fill="rgba(255,252,244,0.2)" stroke="#323a36" stroke-width="1.9"/><line x1="57.2" y1="53" x2="62.8" y2="53" stroke="#323a36" stroke-width="1.8"/>'
            : ''
        }
        ${showBeard ? `<path d="M41 64 C44 79, 76 79, 79 64 C70 68.5, 50 68.5, 41 64 Z" fill="${hairColor}" opacity="0.86"/>` : ''}
        <path d="M53 66 Q60 71 67 66" fill="none" stroke="#7c3620" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    </div>
  `;
}
