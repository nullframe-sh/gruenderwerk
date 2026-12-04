// Handgefertigtes Kontor- & Indie-Tycoon-SVG-Iconset (20x20, 1.8px Strichstärke, currentColor).
// Ersetzt alle dekorativen System-Emojis im gesamten Interface (Anti-Slop R-04).

const SVG_PATHS = {
  hq: '<path d="M3 17.5h14M5 17.5V5.5L10 3l5 2.5v12M8 8.5h1.5M10.5 8.5H12M8 11.5h1.5M10.5 11.5H12M9 17.5v-3h2v3"/>',
  portfolio: '<path d="M2.5 17.5h15M4 17.5V7l4.5-3L13 7v10.5M13 10.5h3.5v7M7 10h2M7 13h2"/>',
  ledger: '<rect x="4" y="3" width="12" height="14" rx="1.5"/><path d="M7 7h6M7 10.2h6M7 13.4h3.5"/>',
  team: '<circle cx="8" cy="7" r="2.5"/><path d="M3.5 16.5c0-2.4 2-4.2 4.5-4.2s4.5 1.8 4.5 4.2"/><circle cx="13.8" cy="7.8" r="1.9"/><path d="M13.5 12.6c1.8.2 3.1 1.6 3.1 3.9"/>',
  life: '<path d="M3 9.5L10 3.5l7 6"/><path d="M5 8.2v8.8h10V8.2M8.5 17v-4.5h3V17"/>',
  empire: '<path d="M3.5 16.5h13L15.5 7l-3.3 2.8L10 5l-2.2 4.8L4.5 7l-1 9.5Z"/><path d="M3.5 16.5h13"/>',
  world: '<circle cx="10" cy="10" r="7"/><path d="M3.2 10h13.6M10 3c2 2.1 2 11.9 0 14M10 3c-2 2.1-2 11.9 0 14"/>',
  rivals: '<path d="M4 16L16 4M12.5 4H16v3.5M16 16L4 4M4 7.5V4h3.5"/>',
  strategy: '<circle cx="10" cy="10" r="7"/><polygon points="12.8,7.2 11,11 7.2,12.8 9,9"/>',
  tax: '<path d="M10 3v14M5 6h10M5 6l-2 4.5a2.3 2.3 0 0 0 4 0L5 6Zm10 0l-2 4.5a2.3 2.3 0 0 0 4 0L15 6ZM7 17h6"/>',
  notary: '<circle cx="10" cy="8.5" r="4.5"/><path d="M8 12.6L7 17l3-1.6L13 17l-1-4.4"/>',
  cash: '<rect x="2.5" y="5" width="15" height="10" rx="1.6"/><circle cx="10" cy="10" r="2.2"/><path d="M5.2 8v4M14.8 8v4"/>',
  trendUp: '<path d="M3 14.5l4.5-4.5 3.2 3.2L17 7"/><path d="M13 7h4v4"/>',
  trendDown: '<path d="M3 6.5l4.5 4.5 3.2-3.2L17 14"/><path d="M13 14h4v-4"/>',
  calendar: '<rect x="3" y="4.5" width="14" height="12.5" rx="1.6"/><path d="M3 8.5h14M6.5 3v3M13.5 3v3"/>',
  ap: '<circle cx="10" cy="10" r="6.8"/><path d="M10 6.2v4.1l2.8 1.7"/>',
  play: '<polygon points="6.5,4.8 15.5,10 6.5,15.2" fill="currentColor" stroke="none"/>',
  pause: '<rect x="5.5" y="4.8" width="3.2" height="10.4" rx="0.8" fill="currentColor" stroke="none"/><rect x="11.3" y="4.8" width="3.2" height="10.4" rx="0.8" fill="currentColor" stroke="none"/>',
  fastForward: '<polygon points="3.5,5.5 9.8,10 3.5,14.5" fill="currentColor" stroke="none"/><polygon points="10.2,5.5 16.5,10 10.2,14.5" fill="currentColor" stroke="none"/>',
  phone: '<rect x="6" y="2.5" width="8" height="15" rx="1.8"/><path d="M9 14.8h2"/>',
  menu: '<path d="M3.5 6h13M3.5 10h13M3.5 14h13"/>',
  gear: '<circle cx="10" cy="10" r="2.6"/><path d="M10 3.2v1.9M10 14.9v1.9M3.2 10h1.9M14.9 10h1.9M5.2 5.2l1.3 1.3M13.5 13.5l1.3 1.3M14.8 5.2l-1.3 1.3M6.5 13.5l-1.3 1.3"/>',
  book: '<path d="M3.5 4.5h5.2c1 0 1.3.5 1.3 1.3v10.2c0-.8-.5-1.2-1.3-1.2H3.5V4.5Zm13 0h-5.2c-1 0-1.3.5-1.3 1.3v10.2c0-.8.5-1.2 1.3-1.2h5.2V4.5Z"/>',
  trophy: '<path d="M6 4h8v4.5a4 4 0 0 1-8 0V4Z"/><path d="M6 5.5H3.8a1.8 1.8 0 0 0 0 3.6H6M14 5.5h2.2a1.8 1.8 0 0 1 0 3.6H14M10 12.5V16M7 16h6"/>',
  usersGlobe: '<circle cx="10" cy="10" r="6.8"/><path d="M3.5 10h13M10 3.2c1.8 2 1.8 11.6 0 13.6"/>',
  chat: '<path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 16 14H8.5L4.5 17v-3H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5Z"/>',
  sun: '<circle cx="10" cy="10" r="3.4"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"/>',
  moon: '<path d="M14.8 12.8A6 6 0 0 1 7.2 5.2a6.2 6.2 0 1 0 7.6 7.6Z"/>',
  volumeOn: '<path d="M4 8.2h3l3.8-3.2v10L7 11.8H4V8.2Z"/><path d="M13.5 7.5a3.6 3.6 0 0 1 0 5M15.5 5.6a6.2 6.2 0 0 1 0 8.8"/>',
  volumeOff: '<path d="M4 8.2h3l3.8-3.2v10L7 11.8H4V8.2Z"/><path d="M13.2 8l4 4M17.2 8l-4 4"/>',
  home: '<path d="M3.5 9.8L10 4l6.5 5.8"/><path d="M5.5 8.5V16.5h9V8.5"/>',
  refresh: '<path d="M16 9a6 6 0 0 0-10.3-4.2L4 6.5M4 3.5v3h3"/><path d="M4 11a6 6 0 0 0 10.3 4.2L16 13.5M16 16.5v-3h-3"/>',
  check: '<path d="M4.2 10.5l3.8 3.8 7.8-8"/>',
  close: '<path d="M5 5l10 10M15 5L5 15"/>',
  chevronLeft: '<path d="M12.5 4.8L7.2 10l5.3 5.2"/>',
  chevronRight: '<path d="M7.5 4.8L12.8 10l-5.3 5.2"/>',
  chevronDown: '<path d="M4.8 7.5L10 12.8l5.2-5.3"/>',
  arrowLeft: '<path d="M16 10H4.5M9 5.5L4.5 10 9 14.5"/>',
  shield: '<path d="M10 3l6 2.3v4.5c0 3.9-2.5 6.3-6 7.7-3.5-1.4-6-3.8-6-7.7V5.3L10 3Z"/>',
  target: '<circle cx="10" cy="10" r="6.8"/><circle cx="10" cy="10" r="3.4"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/>',
  briefcase: '<rect x="3" y="6.5" width="14" height="10" rx="1.6"/><path d="M7.5 6.5V4.8c0-.7.5-1.3 1.3-1.3h2.4c.8 0 1.3.6 1.3 1.3v1.7M3 10.8h14"/>',
  school: '<path d="M2.5 8L10 4l7.5 4L10 12 2.5 8Z"/><path d="M5.5 9.8v4.2c0 1.3 2 2.4 4.5 2.4s4.5-1.1 4.5-2.4V9.8M17.5 8v5"/>',
  wrench: '<path d="M13.8 4.2a3.8 3.8 0 0 0-4.7 4.7L4 14l2 2 5.1-5.1a3.8 3.8 0 0 0 4.7-4.7l-2.2 2.2-2-2 2.2-2.2Z"/>',
  megaphone: '<path d="M3.5 9v3.2h2.8l6.2 3.3V5.7L6.3 9H3.5Z"/><path d="M15 8.2a3 3 0 0 1 0 5M6.3 12.2l1 3.8"/>',
  heart: '<path d="M10 16.2s-6-3.8-6-8.1a3.4 3.4 0 0 1 6-2.1 3.4 3.4 0 0 1 6 2.1c0 4.3-6 8.1-6 8.1Z"/>',
  leaf: '<path d="M5 15C5 8.5 9.5 4.2 16 4c-.2 6.5-4.5 11-11 11Zm0 0l5.5-5.5"/>',
  building: '<rect x="4.5" y="3" width="11" height="14.5" rx="1"/><path d="M7.5 6.2h1.5M11 6.2h1.5M7.5 9.2h1.5M11 9.2h1.5M7.5 12.2h1.5M11 12.2h1.5M9 17.5v-2.6h2v2.6"/>',
  lock: '<rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/>',
  warning: '<path d="M10 3.5L17.2 16H2.8L10 3.5Z"/><path d="M10 8.2v3.6M10 14h.01"/>',
  nora: '<circle cx="10" cy="6.8" r="2.6"/><path d="M4.5 16.5c0-2.8 2.4-4.6 5.5-4.6s5.5 1.8 5.5 4.6"/><path d="M10 12l1.2 2.2L10 16l-1.2-1.8L10 12Z"/>',
  award: '<circle cx="10" cy="8.2" r="4.2"/><path d="M7.6 11.8L6.5 17l3.5-1.8L13.5 17l-1.1-5.2"/>',
  layers: '<path d="M10 3.5L17 7l-7 3.5L3 7l7-3.5Z"/><path d="M3 10.5l7 3.5 7-3.5M3 13.8l7 3.5 7-3.5"/>',
  info: '<circle cx="10" cy="10" r="7"/><path d="M10 9.2v4.3M10 6.6h.01"/>'
};

export function icon(name, size = 16, extraClass = '') {
  const paths = SVG_PATHS[name] || SVG_PATHS.layers;
  const cls = ['gw-icon', extraClass].filter(Boolean).join(' ');
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

// Entfernt führende System-Emojis und Trennzeichen aus Daten-Labels, damit Texte im UI sauber bleiben.
const LEADING_EMOJI_RE = /^(?:[\p{Extended_Pictographic}\p{Emoji_Presentation}\u2600-\u27BF\uFE0F\u200D]+\s*[·•:\-]?\s*)+/u;
const ALL_EMOJI_RE = /[\p{Extended_Pictographic}\uFE0F\u200D]/gu;

export function stripLeadingEmoji(str) {
  if (!str) return '';
  return String(str).replace(LEADING_EMOJI_RE, '').trim();
}

export function stripEmojis(str) {
  if (!str) return '';
  return String(str)
    .replace(ALL_EMOJI_RE, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s*[·•]\s*/, '')
    .trim();
}

// Übersetzt Raum-IDs oder typische Spielkategorien in passende Kontor-SVG-Icons.
const ROOM_ICON_MAP = {
  chef: 'briefcase',
  scale: 'world',
  studio: 'megaphone',
  lab: 'wrench',
  hype: 'trendUp',
  people: 'team',
  cafe: 'heart',
  impact: 'leaf',
  bank: 'tax',
  tower: 'hq',
  'immo-hub': 'portfolio',
  costs: 'ledger',
  penthouse: 'empire',
  privatelife: 'life',
  'life-hub': 'life',
  school: 'school',
  education: 'school',
  job: 'briefcase'
};

export function roomIcon(id, size = 16) {
  return icon(ROOM_ICON_MAP[id] || 'building', size);
}
