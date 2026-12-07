import {
  FOUNDER_ARCHETYPES,
  STARTUP_IDEAS,
  HQ_PROPERTIES,
  BUILDING_UPGRADES,
  INVESTMENT_PROPERTIES,
  TAX_ADVISOR_TIERS,
  STAFF_ROLES,
  SENIORITY_LEVELS,
  EMPLOYEE_GOALS,
  WORK_MODELS,
  TOWER_ROOMS,
  ESG_MEASURES,
  MILESTONES,
  RIVAL_RACES,
  ANGEL_STARTUPS,
  LEGACY_PROJECTS,
  ACHIEVEMENTS,
  GLOSSARY,
  WEEKLY_CHALLENGE
} from './data.js';
import {
  PRIVATE_HOMES,
  PRIVATE_CARS,
  RELATIONSHIP_STAGES,
  MARKETING_CHANNELS,
  ASSISTANT_TASKS
} from './life_and_proptech.js';
import {
  FINANCING_MODES,
  DEV_PLOT_TEMPLATES,
  BAUTRAEGER_PHASES
} from './realestate_company.js';
import {
  getSectorType,
  isRealEstateSector,
  getSectorBusinessPlanSteps,
  getSectorLabels
} from './sector_profiles.js';
import {
  INVESTOR_SEARCH_PROFILES,
  getTrainingCoursesForEmployee,
  AP_RD_TIERS,
  COST_RD_UPGRADES
} from './operations_and_growth.js';
import {
  ensureV6State,
  createNewGame,
  incorporateCompany,
  computeMetrics,
  getEmployeePower,
  getProductStageName,
  getNextStageInfo,
  refreshApplicantPool,
  hireApplicant,
  getApplicantContracts,
  updateEmployeeProfile,
  careForEmployee,
  trainEmployee,
  promoteEmployee,
  dismissEmployee,
  triggerTeamIdeaWorkshop,
  resolveEmployeeIdea,
  sellSpinoffStake,
  developApUpgrade,
  runAutomationApSprint,
  getAutomationSprint,
  developCostUpgrade,
  searchForInvestors,
  setTaxAdvisorTier,
  toggleAutoTaxReserve,
  formIabTaxReserve,
  claimResearchTaxCredit,
  upgradeToHoldingOrVvGmbh,
  rentHqProperty,
  buyHqProperty,
  refinanceRealEstate,
  installBuildingUpgrade,
  toggleSubleaseDesks,
  buyInvestmentProperty,
  repayMortgageChunk,
  refreshPropertyMarket,
  inspectPropertyDeal,
  negotiatePropertyDeal,
  acquirePortfolioBuilding,
  managePortfolioBuilding,
  startBautraegerProject,
  stepBautraegerProject,
  notifyEmployer,
  setJobHours,
  performEmployerDuty,
  quitDayJob,
  negotiateSeveranceExit,
  setCeoSalary,
  payDividendToPrivate,
  changePrivateHome,
  selectPrivateCar,
  advanceRelationshipAction,
  updateMarketingConfig,
  upgradeAssistant,
  toggleAssistantAutopilot,
  runAssistantDirectTask,
  getAssistantAdvice,
  adjustPriceByPct,
  toggleEsgMeasure,
  takeCreditLine,
  repayCreditLine,
  executeRoomAction,
  launchSectorRelease,
  getDevelopmentCosts,
  getIntroCampaignCost,
  resolveInvestorOffer,
  executeIpo,
  investAsBusinessAngel,
  launchVcFund,
  setLegacyPledgePct,
  fundLegacyProject,
  triggerCompanyExit,
  resolveWorldEvent,
  buildFounderDiploma,
  performSchoolStudy,
  performSchoolExtraTask,
  joinSchoolClub,
  chooseSchoolGraduation,
  interactWithParents,
  selectYouthSideJob,
  doHolidayJob,
  foundYouthStartup,
  runYouthStartupAction,
  transitionYouthStartup,
  setDreamCareer,
  takeTmsExam,
  startSecondChanceSchool,
  startCareerEducation,
  doEducationAction,
  startCareerJob,
  promoteCareerJob,
  launchBigCompanyFromLifecycle,
  doLifeWellnessAction,
  toggleCivicRole,
  enterRetirement,
  finishLifeLegacy,
  toggleSmartphoneOpen,
  switchSmartphoneApp,
  togglePhoneNightMode,
  interactPhoneContact,
  resolvePhoneChatPrompt,
  publishSocialPost,
  resolveSponsorDeal,
  runOnlineHustleAction,
  buySmartphoneOrGear,
  manageNeoDepot
} from './engine.js';
import {
  LIFECYCLE_DIFFICULTIES,
  formatAgeLabel,
  getAgeYears,
  computeGpa
} from './youth_and_lifecycle.js';
import {
  renderFloatingControlDock,
  renderLifeHubView,
  renderSchoolAndJobsView,
  renderCareerAndEduView
} from './lifecycle_views.js?v=24.0.0';
import { renderSmartphoneDrawer } from './smartphone_views.js?v=24.0.0';
import { formatEUR, formatCompactEUR, formatNumber } from './prng.js';
import { renderCharacterAvatar, getFounderAgeYears, getAgeStageInfo, renderFounderAvatarWithAge } from './avatars.js?v=24.0.0';
import {
  renderPrivateLifeSceneSVG,
  renderEmploymentSceneSVG,
  renderRealEstatePortfolioSceneSVG,
  renderClayDioramaBanner,
  getSeasonTheme
} from './scenes.js';
import { renderCapTablePieSVG, renderHistoryChartSVG, computeCashVisualModel, renderCashForecastSVG } from './charts.js';
import { playTone, isSoundEnabled, toggleSound } from './audio.js';
import {
  ONBOARDING_STEPS,
  initEngagement,
  markEngagementFlag,
  isOnboardingDone,
  getCharacterTicker,
  goalProgress,
  getFlowMultiplier,
  buildKontorLiveFeed,
  classifyNewsEntry,
  getNoraCompanionGuide
} from './engagement.js';
import { endMonth, endMonths, getMonthForecast } from './month_flow.js';
import { describeFx } from './drama.js';
import {
  COMPANY_PHASES,
  PERK_TAGS,
  PERK_CATALOG,
  SYNERGIES,
  getActiveTagCounts,
  getActiveSynergies,
  getMentorAdvice,
  buyPerkWithFame
} from './progression.js';
import {
  LEGACY_UPGRADES,
  ALBUM_TROPHIES,
  loadDynasty,
  saveDynasty,
  buyLegacyUpgrade,
  applyDynastyBonusesToNewGame,
  recordRunInHallOfFame,
  syncAlbumFromState,
  getAlbumStats,
  getWeeklyChallenge,
  buildWelcomeBackNote,
  buildShareSummaryText,
  renderCareerCardDataUrl
} from './dynasty.js';
import {
  VICTORY_GOALS,
  getCalendarYear,
  getCurrentEra,
  recordFamilyTreeMember,
  evaluateVictoryGoal,
  ensureSectorOps,
  computeLogisticsMonthly,
  computeMiningMonthly,
  getLogisticsOpCosts,
  getMiningOpCosts,
  performSectorOpAction,
  getMarketCycle,
  getPrestigeLeague,
  claimFlashDeal,
  claimDailyCheckin
} from './expansions.js';
import {
  CURRENT_APP_VERSION,
  RELEASE_NOTES,
  shouldShowChangelogModal,
  isReturningVisitor,
  markChangelogSeen
} from './changelog.js';
import {
  computeCreditRating,
  ensureMasterplan,
  toggleInsurance,
  activateEsop,
  toggleAutopilot,
  foundSubsidiary,
  getRivalTakeoverCost,
  executeHostileTakeover,
  runHighRiskDeal,
  claimWeeklyMission,
  localMpRequest
} from './masterplan.js';
import {
  installCrashGuard,
  recordCrashReport,
  getCrashLog,
  clearCrashLog,
  formatCrashReportForChat
} from './crashguard.js';
import {
  LIFESTYLES,
  HOME_UPGRADES,
  ROUTINES,
  PETS,
  HOBBIES,
  VACATIONS,
  LUXURY_ASSETS,
  BUCKET_LIST,
  PARENTING_STYLES,
  ensurePrivateDeep,
  computeHouseholdBudget,
  getPrivateAssetsValue,
  getHeirInheritanceBonuses,
  performPrivateDeepAction
} from './privatelife_deep.js';
import {
  WORLD_COUNTRIES,
  resolveCountryAndCity,
  WORLD_PROP_TYPES,
  TARGET_COMPANIES,
  MEGA_PROJECTS,
  ensureGlobalEmpire,
  buyWorldProperty,
  manageWorldProperty,
  investInCompany,
  mergeCompany,
  fundMegaProject,
  performFamilyInteraction
} from './global_empire.js';
import {
  LEGAL_FORMS_CATALOG,
  getLegalFormDef,
  isUnlimitedLiabilityForm,
  isNonProfitForm,
  switchLegalForm,
  ensureTaxOffice,
  runTaxOfficeAction,
  getNoraLegalFormAdvice
} from './legal_and_tax.js?v=22.0.0';
import {
  LIFE_RIBBONS,
  LICENSES_CATALOG,
  ensureBitlife,
  evaluateLifeRibbons,
  performBitlifeAction,
  ensureCraftOps,
  computeCraftMonthly,
  getCraftOpCosts,
  performCraftOpAction
} from './bitlife_pack.js?v=22.0.0';
import {
  getCountryProfile,
  ensureEmigrationState,
  calculateExitTax,
  startEmigrationCouncil,
  convinceFamilyEmigration,
  executeEmigration,
  cancelEmigrationPlan,
  ensureChildrenRoster,
  buildParentLegacyFromState,
  requestParentAllowance,
  hireTempWorker,
  endTempWorker,
  HARDWARE_TIERS,
  SOFTWARE_TIERS,
  SCALING_CAPS,
  getHardwareTier,
  getSoftwareTier,
  upgradeHardwareTier,
  upgradeSoftwareTier
} from './v18_realism.js?v=22.0.0';
import {
  RETRAINING_CATALOG,
  FORTBILDUNG_CATALOG,
  ensureQualifications,
  getQualificationInfo,
  checkSectorQualification,
  performRetraining,
  performFortbildung,
  switchSectorWithQualification,
  buildLiveLeaderboard
} from './v19_features.js?v=22.0.0';
import {
  FEEDBACK_CATEGORIES,
  loadSubmittedFeedback,
  saveFeedbackEntry,
  formatFeedbackText,
  submitFeedbackToServer
} from './feedback.js?v=22.0.0';
import {
  ensureDeskState,
  acceptDeskOrder,
  dismissDeskOrder,
  workOnDeskOrder,
  advanceDeskOrdersWeek,
  getLaunchShowdownReadiness,
  executeLaunchShowdown
} from './desk_orders.js';
import {
  FINANCE_GLOSSARY,
  TUTORIAL_STEPS,
  STORY_CHAPTERS,
  RIVAL_ATTACKS,
  RIVAL_DEFENSES,
  GUILD_CATALOG,
  ensureV22State,
  isPlainMode,
  isBeginnerMode,
  labelPlain,
  getGuildBonuses,
  getCurrentStoryChapter,
  getRoomUnlockChapter,
  claimStoryChapter,
  runRivalAttack,
  activateRivalDefense,
  joinGuild,
  contributeGuildProject
} from './v22_onboarding_rivals.js?v=22.0.0';
import { icon, roomIcon, stripLeadingEmoji, stripEmojis } from './ui/icons.js';
const THEME_KEY = 'gruenderwerk_theme_v1';
function loadDarkMode() {
  try { return localStorage.getItem(THEME_KEY) === 'dark'; } catch { return false; }
}
function saveDarkMode(val) {
  try { localStorage.setItem(THEME_KEY, val ? 'dark' : 'light'); } catch {}
}

const STORAGE_KEY = 'gruenderwerk_save_v6';
const urlParams = new URLSearchParams(window.location.search);

const ui = {
  screen: 'start',
  archIndex: 0,
  ideaSectorFilter: 'all',
  selectedFinancingMode: 'balanced',
  showGroupBox: Boolean(urlParams.get('gruppe')),
  showMoreOptions: Boolean(urlParams.get('gruppe')), // UX-Demo: Gruppen-Link öffnet die Optionen gleich mit
  serialBonusNext: 0,
  emigrateTarget: 'ch',
  emigrateCompanyMode: 'move',
  feedbackDraft: { category: 'extension', rating: 5, author: '', text: '' },
  setup: {
    founderName: 'Alex',
    mode: 'casual', // UX-Demo: Direktstart als Standard, die Werkstatt bleibt unter „Weitere Optionen“
    sideHustle: false,
    ultimateLifePath: false,
    lifecycleDifficulty: 'realistic',
    groupCode: (urlParams.get('gruppe') || '').trim().toUpperCase(),
    // UX-Demo: einsteigerfreundliche Standard-Branche statt der vvGmbH (STARTUP_IDEAS[0])
    ideaId: 'gaming-studio',
    companyName: (STARTUP_IDEAS.find((i) => i.id === 'gaming-studio') || STARTUP_IDEAS[0]).defaultCompany,
    hardwareTier: 0,
    softwareTier: 0,
    bpStepIdx: 0,
    bpScore: 0,
    bpFeedback: null,
    bpEffects: {
      chosenPrice: null,
      bpDemandBonus: 0,
      bpKnowledge: 0,
      bpHype: 0,
      bpDevPenalty: 0,
      bpChurnBonus: 0,
      sixMonthGoal: 45
    },
    victoryGoal: 'market_king',
    planGrade: 'A',
    bankGrant: 12000
  },
  game: null,
  activeRoomId: 'lab',
  mobileDockOpen: false,
  ledgerExpanded: false,
  lastQuietMonthBanner: null,
  alwaysShowMonthReport: (() => { try { return localStorage.getItem('gw_always_month_dialog') === '1'; } catch { return false; } })(),
  simSpeed: 0,
  weekInMonth: 1,
  roomBubbles: {},
  launchShowdown: null,
  elevatorFloor: 1,
  elevatorMoving: false,
  peopleRoleFilter: 'all',
  marketingOptionsOpen: false,
  selectedEmpId: null,
  showNovaModal: false,
  showQuitConfirmModal: false,
  editingProfile: false,
  roomBubbleOverride: null,
  hideBubble: false,
  inspectContractDeal: null,
  modal: null,
  newsFilter: 'all',
  tickerIndex: 0,
  tickerPaused: false,
  tickerCycleVersion: 0,
  noraDockOpen: true,
  hudMenuOpen: false,
  speedMenuOpen: false,
  treasuryMenuOpen: false,
  glossaryKey: 'startup',
  leaderboardEntries: [],
  scoreSubmitted: false,
  dynasty: loadDynasty(),
  welcomeBack: null,
  lastEarnedLegacy: 0,
  darkMode: loadDarkMode(),
  lbFilter: 'global',
  lastCrash: null,
  privTab: 'home',
  worldTab: 'map',
  worldRegion: 'de',
  worldCity: 'berlin',
  mp: {
    token: (() => { try { return localStorage.getItem('gruenderwerk_mp_token_v1') || ''; } catch { return ''; } })(),
    user: null,
    coops: [],
    users: [],
    activeChannel: 'global',
    messages: [],
    authMode: 'login',
    error: '',
    mode: 'checking',
    serverUrl: (() => { try { return localStorage.getItem('gruenderwerk_mp_server_v1') || ''; } catch { return ''; } })()
  },
  deferredInstallPrompt: null,
  update: {
    checking: false,
    applying: false,
    checkedOnce: false,
    serverSupported: false,
    online: false,
    installMode: 'pwa',
    currentVersion: '22.0.0',
    latestVersion: '22.0.0',
    localSha: null,
    latestSha: null,
    latestCommitMsg: null,
    updateAvailable: false,
    updateCommand: 'npm.cmd install -g https://github.com/nullframe-sh/gruenderwerk/archive/refs/heads/main.tar.gz --force',
    statusMessage: null
  },
  customModels: {
    scanning: false,
    exists: false,
    dir: 'C:\\Users\\nicol\\Gruenderwerk-3D',
    zipsExtracted: 0,
    models: [],
    error: ''
  },
  toast: null,
  toastTimer: null
};

async function scanCustom3DModels() {
  ui.customModels.scanning = true;
  ui.customModels.error = '';
  render();
  try {
    const res = await fetch('./api/models/scan', { cache: 'no-store' });
    if (!res.ok) throw new Error('Lokaler Modell-Server nicht erreichbar (nur über Desktop-App/Node-Server verfügbar).');
    const data = await res.json();
    Object.assign(ui.customModels, {
      scanning: false,
      exists: Boolean(data.exists),
      dir: data.dir || ui.customModels.dir,
      zipsExtracted: Number(data.zipsExtracted || 0),
      models: Array.isArray(data.models) ? data.models : [],
      error: data.exists ? '' : `Ordner "${data.dir}" wurde nicht gefunden.`
    });
  } catch (err) {
    ui.customModels.scanning = false;
    ui.customModels.error = err.message;
  }
  render();
}

async function clearAppCachesAndReload() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
  } catch {
    // ignore
  }
  const url = new URL(window.location.href);
  url.searchParams.set('updated', String(Date.now()));
  window.location.replace(url.toString());
}

async function checkForAppUpdates(silent = false) {
  if (ui.update.checking) return;
  ui.update.checking = true;
  if (!silent) {
    ui.update.statusMessage = 'Prüfe auf neue Version auf GitHub...';
    render();
  }
  try {
    const res = await fetch('./api/update/status', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      Object.assign(ui.update, {
        checkedOnce: true,
        serverSupported: true,
        online: Boolean(data.online),
        installMode: data.installMode || 'npm',
        currentVersion: data.currentVersion || '7.0.0',
        latestVersion: data.latestVersion || data.currentVersion || '7.0.0',
        localSha: data.localSha || null,
        latestSha: data.latestSha || null,
        latestCommitMsg: data.latestCommitMsg || null,
        updateAvailable: Boolean(data.updateAvailable),
        updateCommand: data.updateCommand || 'npm install -g github:nullframe-sh/gruenderwerk',
        statusMessage: !data.online
          ? 'Keine Internetverbindung zur Update-Prüfung.'
          : data.updateAvailable
            ? `Neue Version verfügbar: v${data.latestVersion}${data.latestSha ? ` (${data.latestSha})` : ''}.`
            : `Du nutzt bereits die aktuelle Version (v${data.currentVersion}).`
      });
      ui.update.checking = false;
      render();
      return;
    }
  } catch {
    // Fallback für statisches Hosting (GitHub Pages / PWA)
  }

  try {
    const remoteRes = await fetch(
      `https://raw.githubusercontent.com/nullframe-sh/gruenderwerk/main/package.json?t=${Date.now()}`,
      { cache: 'no-store' }
    );
    if (remoteRes.ok) {
      const pkg = await remoteRes.json();
      const latest = String(pkg.version || ui.update.currentVersion);
      const avail = latest !== ui.update.currentVersion;
      Object.assign(ui.update, {
        checkedOnce: true,
        serverSupported: false,
        online: true,
        installMode: 'pwa',
        latestVersion: latest,
        updateAvailable: avail,
        statusMessage: avail
          ? `Neue Version v${latest} verfügbar. Klicke auf „Cache leeren und neu laden“.`
          : `Du spielst bereits auf dem aktuellen Stand (v${ui.update.currentVersion}).`
      });
    } else {
      ui.update.checkedOnce = true;
      ui.update.statusMessage = 'GitHub konnte gerade nicht erreicht werden.';
    }
  } catch {
    ui.update.checkedOnce = true;
    ui.update.statusMessage = 'Offline: Update-Prüfung aktuell nicht möglich.';
  }
  ui.update.checking = false;
  render();
}

async function applyAppUpdate() {
  if (ui.update.applying) return;
  saveGame();
  ui.update.applying = true;
  ui.update.statusMessage = 'Lade und installiere Update von GitHub... (kann einige Sekunden dauern)';
  render();

  if (ui.update.serverSupported) {
    try {
      const res = await fetch('./api/update/apply', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.ok) {
        ui.update.statusMessage = data.message || 'Update installiert, Spiel wird neu geladen...';
        showToast('Update erfolgreich. App wird neu geladen...');
        render();
        setTimeout(() => clearAppCachesAndReload(), 1100);
        return;
      }
      ui.update.applying = false;
      ui.update.statusMessage = data.output
        ? `${data.message || 'Update fehlgeschlagen.'} (${String(data.output).slice(0, 220)})`
        : data.message || 'Update fehlgeschlagen. Nutze bitte den Terminal-Befehl unten.';
      render();
      return;
    } catch {
      ui.update.applying = false;
      ui.update.statusMessage = 'Verbindung zum lokalen Server unterbrochen. Führe im Terminal aus: ' + ui.update.updateCommand;
      render();
      return;
    }
  }

  // PWA / GitHub Pages: Cache leeren & neueste Version neu laden
  showToast('Cache wird geleert, neueste Version wird geladen...');
  setTimeout(() => clearAppCachesAndReload(), 500);
}

const isEmbeddedItch = (() => {
  try { return window.self !== window.top || /itch\.zone|itch\.io/i.test(location.hostname || ''); } catch { return true; }
})();
if (!isEmbeddedItch && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const MP_TOKEN_KEY = 'gruenderwerk_mp_token_v1';
const MP_SERVER_KEY = 'gruenderwerk_mp_server_v1';
async function mpApi(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (ui.mp.token) headers['X-Auth-Token'] = ui.mp.token;
  const base = ui.mp.serverUrl ? `${ui.mp.serverUrl.replace(/\/+$/, '')}/api/mp` : './api/mp';
  try {
    const res = await fetch(`${base}${path}`, { ...opts, headers });
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const data = await res.json();
      ui.mp.mode = 'online';
      return data;
    }
  } catch {
    // Kein Online-Server aktiv -> nahtloser lokaler Mehrspieler-Modus (Multi-Tab / Offline)
  }
  ui.mp.mode = 'local';
  return localMpRequest(path, { method: opts.method || 'GET', body: opts.body, token: ui.mp.token });
}
async function syncMpProfile() {
  if (!ui.mp.token) return;
  const data = await mpApi('/me');
  if (data.ok) {
    ui.mp.user = data.user;
    ui.mp.coops = data.coops || [];
    ui.mp.users = data.users || [];
    render();
  } else if (data.status === 401) {
    ui.mp.token = '';
    try { localStorage.removeItem(MP_TOKEN_KEY); } catch {}
  }
}
async function loadMpMessages(channel = ui.mp.activeChannel || 'global') {
  if (!ui.mp.token) return;
  ui.mp.activeChannel = channel;
  const data = await mpApi(`/messages?channel=${encodeURIComponent(channel)}`);
  if (data.ok) {
    ui.mp.messages = data.messages || [];
    render();
  }
}

installCrashGuard({
  getContext: () => ({ version: CURRENT_APP_VERSION, screen: ui.screen, view: ui.game?.view || '' }),
  onCrash: (rep) => {
    ui.lastCrash = rep;
    try { showToast(`Fehler abgefangen: ${rep.message.slice(0, 70)}`); } catch {}
  }
});

window.addEventListener('load', () => {
  checkForAppUpdates(true);
  syncMpProfile();
  if (shouldShowChangelogModal()) {
    // Erstbesucher sehen zuerst das Spiel; das Änderungsprotokoll erscheint für Wiederkehrende.
    const returning = isReturningVisitor() || Boolean(loadGame());
    markChangelogSeen();
    if (returning) {
      ui.modal = 'changelog';
      render();
    }
  }
  setTimeout(() => {
    if (ui.screen === 'play') showToast('Kurze Pause? Du spielst schon 45 Minuten. Trink gern einen Schluck Wasser.');
  }, 45 * 60 * 1000);
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  ui.deferredInstallPrompt = e;
  render();
});

function saveGame() {
  if (!ui.game) return;
  ui.game.lastSavedAt = Date.now();
  syncAlbumFromState(ui.game, ui.dynasty);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ui.game));
  } catch {
    // ignore
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('gruenderwerk_save_v5');
    if (!raw) return null;
    const g = JSON.parse(raw);
    if (g && (g.version === 6 || g.version === 5) && g.companyName) return ensureV6State(g);
  } catch {
    return null;
  }
  return null;
}

function clearSavedGame() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('gruenderwerk_save_v5');
  } catch {
    // ignore
  }
}

function cleanPlainText(value) {
  return stripEmojis(value).replace(/\s*—\s*/g, ': ');
}

function showToast(msg) {
  const clean = cleanPlainText(msg);
  ui.toast = clean;
  const live = document.getElementById('live-announcer');
  if (live) live.textContent = clean;
  if (ui.toastTimer) clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => {
    ui.toast = null;
    ui.toastTimer = null;
    document.querySelector('.floating-toast')?.remove();
  }, 3400);
}

let floatTextSeq = 0;

function spawnConfetti(isMilestone = false) {
  if (!isMilestone) return;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
  const tones = ['confetti-piece--gold', 'confetti-piece--good', 'confetti-piece--accent'];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    el.className = `confetti-piece ${tones[i % tones.length]}`;
    const leftPct = 10 + ((i * 37) % 80);
    const durationSec = (1.35 + ((i * 19) % 7) * 0.11).toFixed(2);
    el.style.left = `${leftPct}vw`;
    el.style.animationDuration = `${durationSec}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2300);
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function lex(key, label) {
  return `<button type="button" class="lex-term" data-action="open-lex" data-key="${esc(key)}">${esc(label)}</button>`;
}

const LOCAL_LB_KEY = 'gruenderwerk_local_leaderboard_v1';

function readLocalLeaderboard(groupCode = '') {
  try {
    const arr = JSON.parse(localStorage.getItem(LOCAL_LB_KEY) || '[]');
    if (!Array.isArray(arr)) return [];
    const filtered = groupCode ? arr.filter((e) => (e.groupCode || '') === groupCode) : arr;
    return filtered.sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0)).slice(0, 25);
  } catch {
    return [];
  }
}

async function fetchLeaderboard(groupCode = '') {
  try {
    const q = groupCode ? `?gruppe=${encodeURIComponent(groupCode)}` : '';
    const res = await fetch(`./api/leaderboard${q}`);
    if (res.ok) {
      const data = await res.json();
      ui.leaderboardEntries = data.entries || [];
      return;
    }
  } catch {
    // Statisches Hosting (z. B. GitHub Pages): Lokale Bestenliste nutzen!
  }
  ui.leaderboardEntries = readLocalLeaderboard(groupCode);
}

async function submitScoreOnce(force = false) {
  if (!ui.game || (ui.scoreSubmitted && !force)) return;
  ui.scoreSubmitted = true;
  const m = computeMetrics(ui.game);
  const dip = buildFounderDiploma(ui.game);
  const payload = {
    companyName: ui.game.companyName,
    founderName: ui.game.founderName,
    archetype: ui.game.archetypeId,
    mode: ui.game.mode,
    groupCode: ui.game.groupCode,
    monthsSurvived: ui.game.month,
    founderWealth: m.totalFounderWealth,
    impactMultiplier: m.impactMultiplier,
    finalScore: m.gruenderWerkIndex,
    rankTitle: dip.rankTitle,
    username: ui.mp.user?.displayName || ui.game.founderName,
    ideaId: ui.game.ideaId,
    league: getPrestigeLeague(m.gruenderWerkIndex).label
  };
  try {
    const arr = readLocalLeaderboard('');
    arr.push(payload);
    localStorage.setItem(LOCAL_LB_KEY, JSON.stringify(arr.slice(0, 50)));
  } catch {
    // ignore
  }
  try {
    await fetch('./api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    // ignore in static hosting
  }
  await fetchLeaderboard(ui.game.groupCode);
  render();
}

// ==================== 1. START SCREEN ====================
// UX-Demo (Branch ux-vorschlag-demo): drei einsteigerfreundliche Branchen ohne Qualifikations-Hürde
// (der Frisör-Salon braucht z. B. einen Meisterbrief). Alle 25 bleiben über „Alle 25 Branchen“ erreichbar.
const STARTER_SECTORS = [
  {
    id: 'gaming-studio',
    title: 'Indie-Gaming-Studio',
    hint: 'Spiele entwickeln, Fans gewinnen',
    img: './assets/room_hype.jpg',
    art: 'hype',
    pitch: 'Du entwickelst eigene PC- und Konsolenspiele, baust eine Community auf und verdienst an Verkäufen und Erweiterungen.'
  },
  {
    id: 'ecom-marke',
    title: 'Eigene Online-Marke',
    hint: 'Produkte direkt verkaufen',
    img: './assets/room_studio.jpg',
    art: 'studio',
    pitch: 'Du baust eine eigene Produktmarke auf und verkaufst direkt an deine Kundschaft: Shop, Lager, Versand und Werbung.'
  },
  {
    id: 'immo-bestand',
    title: 'Immobilien',
    hint: 'Häuser kaufen und vermieten',
    img: './assets/scene_kontor_city.svg',
    art: 'kiez',
    pitch: 'Du kaufst Mehrfamilienhäuser, sanierst sie und vermietest die Wohnungen. Langsamer, aber solider Start.'
  }
];

// UX-Demo: Startscreen mit genau einer Hauptaktion. „Weiterspielen“ steht oben, ein neues Spiel braucht
// zwei Klicks (Branche, „Firma gründen“). Alles mit sinnvollem Standardwert wandert in „Weitere Optionen“.
// Alle data-action-Werte sind deine bestehenden Handler; neu ist nur 'toggle-more-options'.
function renderStartScreen() {
  const saved = loadGame();
  const canResume = Boolean(saved && !saved.gameOver);
  const setup = ui.setup;
  const lifePath = Boolean(setup.ultimateLifePath);
  const idea = STARTUP_IDEAS.find((i) => i.id === setup.ideaId) || STARTUP_IDEAS[0];
  const starter = STARTER_SECTORS.find((s) => s.id === idea.id);
  const arch = FOUNDER_ARCHETYPES[ui.archIndex];
  const goal = VICTORY_GOALS.find((g) => g.id === setup.victoryGoal) || VICTORY_GOALS[0];
  const album = getAlbumStats(ui.dynasty);
  const hasDynasty = album.done > 0 || (ui.dynasty.legacyPoints || 0) > 0;
  const art = lifePath ? 'teen' : starter?.art || 'city';
  const caption = lifePath
    ? { title: 'Ein ganzes Leben ab 14', text: 'Schule, Nebenjobs, Ausbildung oder Studium, Familie und irgendwann die eigene Firma.' }
    : { title: idea.name, text: starter?.pitch || idea.desc };

  return `
    <div class="start">
      <div class="start__art" data-art="${art}">
        <p class="start__caption"><strong>${esc(caption.title)}</strong><span class="start__caption-text">${esc(caption.text)}</span></p>
      </div>

      <main class="start__panel">
        <header class="start__brand">
          <img src="./assets/app-icon.svg" alt="" class="start__logo" width="48" height="48" />
          <div>
            <h1 class="start__title">GründerWerk</h1>
            <p class="start__claim">Gründe deine Firma. Bau dir ein Leben auf.</p>
          </div>
        </header>

        ${
          canResume
            ? `
        <button type="button" class="continue-card" data-action="resume-saved">
          <span class="continue-card__label">Weiterspielen</span>
          <strong class="continue-card__title">${esc(saved.companyName)}</strong>
          <span class="continue-card__meta">Monat ${saved.month} · Firmenkonto ${formatEUR(saved.cash)}</span>
          <span class="continue-card__go" aria-hidden="true">Weiter</span>
        </button>`
            : ''
        }

        <section class="new-game" aria-labelledby="new-game-title">
          <div class="new-game__head">
            <h2 id="new-game-title" class="new-game__title">${canResume ? 'Oder neu gründen' : 'Was willst du gründen?'}</h2>
            ${ui.serialBonusNext > 0 ? `<span class="new-game__bonus">+${formatEUR(ui.serialBonusNext)} Erfahrungs-Bonus</span>` : ''}
          </div>

          ${
            lifePath
              ? '<p class="option-hint">Du startest mit 14 im Elternhaus. Deine Firma gründest du später im Spiel.</p>'
              : `
          <div class="sector-picker">
            ${STARTER_SECTORS.map(
              (s, idx) => `
            <button type="button" class="sector-tile" aria-pressed="${idea.id === s.id}" data-action="select-idea" data-id="${s.id}">
              <img src="${s.img}" alt="" width="240" height="180" class="sector-tile__img" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
              <span class="sector-tile__title">${s.title}</span>
              <span class="sector-tile__hint">${s.hint}</span>
            </button>`
            ).join('')}
          </div>
          <p class="sector-note">
            <span>Gewählt: <strong>${esc(idea.name)}</strong></span>
            <button type="button" class="link" data-action="go-ideas">Alle ${STARTUP_IDEAS.length} Branchen</button>
          </p>`
          }

          <div class="field-row">
            <label class="field">
              <span class="field__label">Dein Name</span>
              <input id="inp-boss-name" class="field__input" value="${esc(setup.founderName)}" maxlength="26" autocomplete="off" />
            </label>
            ${
              lifePath
                ? ''
                : `
            <label class="field">
              <span class="field__label">Name der Firma</span>
              <input id="inp-company-name" class="field__input" value="${esc(setup.companyName)}" maxlength="40" autocomplete="off" />
            </label>`
            }
          </div>

          <button type="button" class="more-toggle" aria-expanded="${Boolean(ui.showMoreOptions)}" aria-controls="more-options" data-action="toggle-more-options">Weitere Optionen</button>
          ${ui.showMoreOptions ? renderStartMoreOptions(arch, goal, lifePath) : ''}

          ${
            lifePath
              ? '<button type="button" class="btn btn--primary btn--lg btn--block" data-action="start-ultimate-life">Leben mit 14 starten</button>'
              : `<button type="button" class="btn btn--primary btn--lg btn--block" data-action="confirm-idea">${setup.mode === 'ceo' ? 'Weiter zur Businessplan-Werkstatt' : 'Firma gründen'}</button>`
          }
          <p class="start__summary">${lifePath
            ? 'Dein Lebensweg beginnt mit 14 Jahren.'
            : setup.mode === 'ceo'
              ? 'Vor der Gründung arbeitest du deinen Businessplan aus.'
              : 'Dein erstes Ziel ist der Abschluss des ersten Monats.'} ${esc(stripEmojis(goal.desc))}</p>
        </section>

        <nav class="start__links" aria-label="Weiteres">
          <button type="button" class="link" data-action="open-leaderboard">Bestenliste</button>
          <button type="button" class="link" data-action="open-modal" data-modal="multiplayer">${ui.mp.user ? `Konto: ${esc(ui.mp.user.displayName)}` : 'Mit Freunden spielen'}</button>
          ${hasDynasty ? `<button type="button" class="link" data-action="open-modal" data-modal="dynasty">Dynastie &amp; Album (${album.done}/${album.total})</button>` : ''}
          <button type="button" class="link" data-action="open-modal" data-modal="changelog">Neu in v${CURRENT_APP_VERSION}</button>
          <button type="button" class="link" data-action="open-modal" data-modal="feedback">Feedback</button>
          <button type="button" class="link" data-action="toggle-theme">${ui.darkMode ? 'Helles Design' : 'Dunkles Design'}</button>
          ${ui.update.updateAvailable ? `<button type="button" class="link link--good" data-action="open-update-modal">Update auf v${esc(ui.update.latestVersion)}</button>` : ''}
          ${ui.deferredInstallPrompt ? '<button type="button" class="link" data-action="install-pwa">Als App installieren</button>' : ''}
        </nav>
      </main>
    </div>
  `;
}

// UX-Demo: alles, was vorher gleichrangig auf dem Startscreen lag, mit Standardwerten vorbelegt.
function renderStartMoreOptions(arch, goal, lifePath) {
  const setup = ui.setup;
  const diff = LIFECYCLE_DIFFICULTIES.find((d) => d.id === setup.lifecycleDifficulty) || LIFECYCLE_DIFFICULTIES[0];
  const chip = (pressed, attrs, label) => `<button type="button" class="chip" aria-pressed="${pressed}" ${attrs}>${label}</button>`;

  return `
    <div class="more-options" id="more-options">
      ${
        lifePath
          ? ''
          : `
      <div class="option-group">
        <span class="option-group__label">Spielstil</span>
        <div class="chip-row">
          ${chip(setup.mode !== 'ceo', 'data-action="pick-mode" data-mode="casual"', 'Direkt loslegen')}
          ${chip(setup.mode === 'ceo', 'data-action="pick-mode" data-mode="ceo"', 'Mit Businessplan-Werkstatt')}
        </div>
        <p class="option-hint">${
          setup.mode === 'ceo'
            ? 'Vorher planst du in sechs Schritten Preis, Finanzen und Förderkredit und meldest die Firma beim Handelsregister an.'
            : 'Deine Firma ist sofort gegründet und du kannst direkt loslegen.'
        }</p>
      </div>`
      }

        <div class="option-group">
        <span class="option-group__label">Gründer-Persönlichkeit · ${ui.archIndex + 1} von ${FOUNDER_ARCHETYPES.length}</span>
        <div class="persona">
          <button type="button" class="icon-btn" data-action="prev-arch" aria-label="Vorherige Persönlichkeit">${icon('arrowLeft', 14)}</button>
          <div class="persona__avatar">${renderCharacterAvatar(arch.id)}</div>
          <div>
            <span class="persona__name">${esc(stripEmojis(arch.name))}</span>
            <span class="persona__tagline">${esc(stripEmojis(arch.tagline))}</span>
            <span class="persona__perk">${esc(stripEmojis(arch.perks[0]))} · ${esc(stripEmojis(arch.perks[1]))}</span>
          </div>
          <button type="button" class="icon-btn" data-action="next-arch" aria-label="Nächste Persönlichkeit">${icon('chevronRight', 14)}</button>
        </div>
      </div>

      <div class="option-group">
        <span class="option-group__label">Spielziel</span>
        <div class="chip-row">
          ${VICTORY_GOALS.map((vg) => chip(goal.id === vg.id, `data-action="select-victory-goal" data-goal="${vg.id}"`, esc(vg.name))).join('')}
        </div>
        <p class="option-hint">${esc(goal.desc)}</p>
      </div>

      <div class="option-group">
        <span class="option-group__label">Startsituation</span>
        ${
          lifePath
            ? ''
            : `
        <button type="button" class="switch" role="switch" aria-checked="${Boolean(setup.sideHustle)}" data-action="toggle-sidehustle">
          <span class="switch__track" aria-hidden="true"></span>
          <span class="switch__text">Nebenberuflich gründen<small>Du behältst erst mal deinen Job: festes Gehalt und 15.000 € Erspartes.</small></span>
        </button>`
        }
        <button type="button" class="switch" role="switch" aria-checked="${lifePath}" data-action="toggle-ultimate-life">
          <span class="switch__track" aria-hidden="true"></span>
          <span class="switch__text">Ganzes Leben ab 14 spielen<small>Schule, Nebenjobs, Ausbildung, Familie und Rente. Die Firma kommt später.</small></span>
        </button>
        ${
          lifePath
            ? `
        <div class="chip-row">
          ${LIFECYCLE_DIFFICULTIES.map((d) => chip(diff.id === d.id, `data-action="pick-lc-diff" data-diff="${d.id}"`, esc(d.short))).join('')}
        </div>
        <p class="option-hint">${esc(diff.desc)}</p>`
            : ''
        }
      </div>

      <div class="option-group">
        <span class="option-group__label">Mit anderen spielen</span>
        <div class="challenge">
          <div>
            <span class="challenge__title">${esc(WEEKLY_CHALLENGE.title.replace(/^Wochen-Meisterschaft:\s*/, ''))}</span>
            <span class="challenge__meta">Wochen-Meisterschaft · gleiche Startbedingungen für alle</span>
          </div>
          <button type="button" class="btn btn--secondary" data-action="start-weekly-challenge">Mitspielen</button>
        </div>
        <div class="inline-form">
          <input id="inp-group-code" class="field__input" placeholder="Gruppen-Code, z. B. GW-2026" value="${esc(setup.groupCode)}" aria-label="Gruppen-Code" />
          <button type="button" class="btn btn--secondary" data-action="random-group">Zufällig</button>
        </div>
        <p class="option-hint">Mit demselben Code landet ihr gemeinsam in einer Rangliste, z. B. als Kurs oder Klasse.</p>
      </div>
    </div>
  `;
}

// ==================== 2. GESCHÄFTSMODELL-AUSWAHL ====================
function renderDots(count) {
  return `<span class="dots" aria-label="${count} von 5">${[1, 2, 3, 4, 5].map((n) => `<span class="dot-pip ${n <= count ? 'filled' : ''}"></span>`).join('')}</span>`;
}

function renderIdeasScreen() {
  const isIndustryOrCraft = (id) =>
    ['hardware_green', 'logistics', 'bitcoin_mining', 'frisoer-salon', 'autohandel', 'taxi-zentrale', 'landwirtschaft'].includes(getSectorType(id));
  const filteredIdeas = STARTUP_IDEAS.filter((idea) => {
    if (ui.ideaSectorFilter === 'immo') return isRealEstateSector(idea.id);
    if (ui.ideaSectorFilter === 'hw') return isIndustryOrCraft(idea.id);
    if (ui.ideaSectorFilter === 'saas') return !isRealEstateSector(idea.id) && !isIndustryOrCraft(idea.id);
    return true;
  });

  const sectorBadgeFor = (idea) => {
    const st = getSectorType(idea.id);
    if (idea.id === 'immo-bestand') return 'vvGmbH · Bestands-Portfolio & AfA';
    if (idea.id === 'immo-dev') return '5-Phasen-Bauträger · MaBV & KfW';
    if (idea.id === 'proptech-living') return 'Gewerbe-Konversion & Quartier';
    if (idea.id === 'gaming-studio') return `Spiele-Studio · ${idea.fairPrice} €/Titel`;
    if (idea.id === 'ecom-marke') return `D2C-Handel · ${idea.fairPrice} € Warenkorb`;
    if (st === 'logistics') return `Spedition & Flotte · ${idea.fairPrice} €/M.`;
    if (st === 'bitcoin_mining') return `Rechenzentrum & Energie · ${idea.fairPrice} €/M.`;
    if (st === 'frisoer-salon') return `Meister-Salon · ${idea.fairPrice} €/Termin`;
    if (st === 'autohandel') return `Fahrzeughandel · ${idea.fairPrice} €/M.`;
    if (st === 'taxi-zentrale') return `Mobilität & Flotte · ${idea.fairPrice} €/M.`;
    if (st === 'landwirtschaft') return `Agrar & Hofbetrieb · ${idea.fairPrice} €/M.`;
    if (st === 'hardware_green') return `Serienfertigung · ${idea.fairPrice} €/M.`;
    return `Plattform & Dienstleistung · ${idea.fairPrice} €/M.`;
  };

  const selectedIdea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  const selLabels = getSectorLabels(selectedIdea.id);

  return `
    <main class="wizard-wrap">
      <div class="wizard-card">
        <div class="u-between">
          <div>
            <h1 class="u-m-0 u-text-xl">Welches Unternehmen gründest du, ${esc(ui.setup.founderName)}?</h1>
            <p class="u-mt-1 u-mb-0 txt-muted u-text-sm">
              Gründungsschritte, Rechtsformen, Räume, Fachrollen und Kennzahlen passen sich an deine Branche an.
            </p>
          </div>
          <button type="button" class="btn-soft" data-action="back-start">${icon('arrowLeft', 14)}<span>Zurück</span></button>
        </div>

        <div class="sector-filter-bar" role="tablist" aria-label="Branchenfilter">
          <button type="button" class="btn-soft ${ui.ideaSectorFilter === 'all' ? 'is-selected' : ''}" data-action="filter-idea-sector" data-sec="all">Alle (${STARTUP_IDEAS.length})</button>
          <button type="button" class="btn-soft ${ui.ideaSectorFilter === 'immo' ? 'is-selected' : ''}" data-action="filter-idea-sector" data-sec="immo">${icon('portfolio', 14)}<span>Immobilien</span></button>
          <button type="button" class="btn-soft ${ui.ideaSectorFilter === 'hw' ? 'is-selected' : ''}" data-action="filter-idea-sector" data-sec="hw">${icon('wrench', 14)}<span>Produktion &amp; Handwerk</span></button>
          <button type="button" class="btn-soft ${ui.ideaSectorFilter === 'saas' ? 'is-selected' : ''}" data-action="filter-idea-sector" data-sec="saas">${icon('layers', 14)}<span>Software &amp; Dienste</span></button>
        </div>

        <div class="gw-callout u-mt-3 u-between">
          <div class="u-row">
            <label for="inp-company-name" class="u-fw-700 u-text-sm">Firmenname:</label>
            <input id="inp-company-name" class="clean-input" value="${esc(ui.setup.companyName)}" maxlength="28" />
          </div>
          <div class="u-text-xs txt-body">
            <strong>Branchenprofil (${esc(stripEmojis(selectedIdea.name))})</strong>
            <span class="rank-badge">${esc(stripEmojis(getQualificationInfo(selectedIdea.id).badge))}</span>:
            ${
              selLabels.isImmo
                ? 'Immobilienkalkulation (Faktor/DSCR), Rechtsformwahl (vvGmbH / Holding / Bauträger-GmbH) und +235.000 € Objektkreditrahmen'
                : getSectorType(selectedIdea.id) === 'hardware_green'
                  ? 'Stücklisten- & Fertigungskalkulation, Ingenieur- & Serviceteam sowie Forschungszulage'
                  : 'Stückdeckungsbeitrag, Produktlabor, Kanal-Steuerung und Wachstumskapital'
            }
          </div>
        </div>

        <div class="ideas-grid">
          ${filteredIdeas
            .map(
              (idea) => `
            <button type="button" class="idea-card ${ui.setup.ideaId === idea.id ? 'selected' : ''}" data-action="select-idea" data-id="${idea.id}">
              <div class="u-between-start">
                <strong class="u-text-md">${esc(stripEmojis(idea.name))}</strong>
                <span class="gw-badge ${idea.isRealEstateStartup ? 'gw-badge--good' : 'gw-badge--accent'}">
                  ${esc(sectorBadgeFor(idea))}
                </span>
              </div>
              <p class="u-text-xs txt-body u-mt-2 u-mb-2">${esc(stripEmojis(idea.desc))}</p>
              <div class="dot-row"><span>Kapitalbedarf</span> ${renderDots(idea.ratings.kosten)}</div>
              <div class="dot-row"><span>Skalierbarkeit</span> ${renderDots(idea.ratings.wachstum)}</div>
              <div class="dot-row"><span>Gemeinwohl</span> ${renderDots(idea.ratings.impact)}</div>
              <div class="dot-row"><span>Marktrisiko</span> ${renderDots(idea.ratings.risiko)}</div>
            </button>`
            )
            .join('')}
        </div>

        <div class="u-between u-mt-4">
          <span class="u-text-xs txt-muted">Auswahl: <strong>${esc(stripEmojis(selectedIdea.name))}</strong></span>
          <button type="button" class="btn btn--primary btn--lg" data-action="confirm-idea">
            ${
              ui.setup.mode === 'ceo'
                ? isRealEstateSector(selectedIdea.id)
                  ? 'Zur Immobilien-Prüfung (6 Schritte)'
                  : 'Zur Branchen-Werkstatt (6 Schritte)'
                : 'Unternehmen jetzt gründen'
            }
          </button>
        </div>
      </div>
    </main>
  `;
}

// ==================== 3. BRANCHENSPEZIFISCHE WERKSTATT ====================
function renderWorkshopScreen() {
  const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  const steps = getSectorBusinessPlanSteps(idea);
  const current = steps[ui.setup.bpStepIdx];
  const sectorTitle = isRealEstateSector(idea.id)
    ? 'Immobilien-Ankaufs- & Bankenprüfung'
    : getSectorType(idea.id) === 'hardware_green'
      ? 'Serien- & Fertigungswerkstatt'
      : 'Geschäftsmodell-Werkstatt';

  return `
    <main class="wizard-wrap">
      <div class="wizard-card">
        <div class="u-between">
          <span class="gw-badge ${isRealEstateSector(idea.id) ? 'gw-badge--good' : 'gw-badge--accent'}">
            ${sectorTitle} · ${esc(stripEmojis(current.title))}
          </span>
          <span class="u-text-xs txt-muted">
            ${
              isRealEstateSector(idea.id)
                ? '+235.000 € Objekt-Eigenkapitalrahmen bei Freigabe'
                : ui.setup.sideHustle
                  ? 'Gründung im Nebenerwerb'
                  : 'Eigenes Startkapital: 5.000 €'
            }
          </span>
        </div>
        <div class="mini-progress u-mt-2">
          <span style="width:${((ui.setup.bpStepIdx + 1) / steps.length) * 100}%;"></span>
        </div>
        <div class="advisor-banner">
          <div class="advisor-portrait">${renderCharacterAvatar('kanzlei')}</div>
          <div>
            <strong class="u-text-sm">Dr. Henrik Thaler · ${isRealEstateSector(idea.id) ? 'Immobilienfinanzierung, Steuerrecht & Kreditausschuss' : 'Kanzlei & Förderbank'}</strong>
            <p class="u-mt-1 u-mb-0 u-text-md">${esc(stripEmojis(current.question))}</p>
          </div>
        </div>
        ${
          ui.setup.bpFeedback
            ? `
          <div class="gw-callout gw-callout--good u-stack-sm">
            <strong>Einschätzung der Kanzlei</strong>
            <p class="u-m-0">${esc(stripEmojis(ui.setup.bpFeedback))}</p>
            <div>
              <button type="button" class="btn btn--primary" data-action="next-bp-step">Nächster Schritt</button>
            </div>
          </div>`
            : `<div class="bp-options-stack">${current.options.map((opt, idx) => `<button type="button" class="bp-option-btn u-stack-xs" data-action="answer-bp" data-idx="${idx}"><strong class="u-text-md">${esc(stripEmojis(opt.label))}</strong><span class="u-text-sm txt-body">${esc(stripEmojis(opt.desc))}</span></button>`).join('')}</div>`
        }
      </div>
    </main>
  `;
}

function renderBankResultScreen() {
  const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  return `
    <main class="wizard-wrap">
      <div class="wizard-card u-stack-md">
        <div class="u-row">
          <div class="advisor-portrait">
            ${renderCharacterAvatar('kanzlei')}
          </div>
          <div>
            <span class="gw-badge gw-badge--warn">Konzeptbewertung: Note ${esc(ui.setup.planGrade)}</span>
            <h1 class="u-mt-1 u-mb-1 u-text-xl">Freigabe für ${esc(ui.setup.companyName)}, ${esc(ui.setup.founderName)}</h1>
            <p class="txt-body u-m-0 u-text-sm">
              ${
                isRealEstateSector(idea.id)
                  ? `Der Kreditausschuss erteilt die Freigabe: ${esc(ui.setup.companyName)} startet mit +235.000 € Objekt-Eigenkapital und +${formatEUR(ui.setup.bankGrant)} Förderzuschuss.`
                  : ui.setup.sideHustle
                    ? 'Du startest abgesichert neben deinem Hauptberuf mit 10.000 € Betriebskapital und 15.000 € privater Rücklage.'
                    : `Zusätzlich zu den 5.000 € Eigenmitteln erhält ${esc(ui.setup.companyName)} +${formatEUR(ui.setup.bankGrant)} Gründerzuschuss.`
              }
            </p>
          </div>
        </div>

        <div class="gw-card gw-card--sunk u-stack-sm">
          <strong class="u-text-sm">Erstausstattung für Büro &amp; IT (später jederzeit erweiterbar)</strong>
          <div class="u-text-xs txt-muted">Arbeitsplatz-Hardware (einmalig, steuerlich abschreibbar):</div>
          <div class="u-row-tight">
            ${HARDWARE_TIERS.slice(0, 3).map((t) => `<button type="button" class="btn-soft u-text-xs ${ui.setup.hardwareTier === t.id ? 'is-selected' : ''}" data-action="select-start-hw" data-tier="${t.id}">${esc(stripEmojis(t.name))} (${t.cost === 0 ? '0 €' : formatCompactEUR(t.cost)})</button>`).join('')}
          </div>
          <div class="u-text-xs txt-muted">Betriebs-Software (Einrichtung + Monatslizenz):</div>
          <div class="u-row-tight">
            ${SOFTWARE_TIERS.slice(0, 3).map((t) => `<button type="button" class="btn-soft u-text-xs ${ui.setup.softwareTier === t.id ? 'is-selected' : ''}" data-action="select-start-sw" data-tier="${t.id}">${esc(stripEmojis(t.name))} (${t.setupCost === 0 ? 'Kostenfrei' : `${formatCompactEUR(t.setupCost)} + ${t.monthlyCost} €/M.`})</button>`).join('')}
          </div>
        </div>

        <div class="u-between">
          <button type="button" class="btn-soft" data-action="back-start">${icon('arrowLeft', 14)}<span>Zurück</span></button>
          <button type="button" class="btn btn--primary btn--lg" data-action="launch-from-workshop">
            Notariat &amp; Zentrale öffnen
          </button>
        </div>
      </div>
    </main>
  `;
}

// ==================== 4. INDIE-TYCOON HUD & HAUPTQUARTIER ====================
function formatLegalFormBadge(g) {
  if (g.isPublicIpo) return 'REIT / AG';
  if (!g.legalForm) return '';
  return getLegalFormDef(g.legalForm).short;
}

function renderTopGameBar(g, m) {
  const lc = g.lifecycle;
  const isLc = Boolean(lc?.enabled);
  const hasBigCo = !isLc || Boolean(lc.hasBigCompany);
  const netFlow = m.monthForecast.net;
  const unreadPhone = g.smartphone?.unreadCount || 0;
  const roomSet = new Set(['tower', 'chef', 'scale', 'studio', 'lab', 'hype', 'cafe', 'impact', 'bank']);
  const lifeViews = new Set(['life-hub', 'school', 'education', 'privatelife', 'job']);
  const inHq = roomSet.has(g.view) && !(g.view === 'tower' && ui.activeRoomId === 'people');
  const inTeam = g.view === 'people' || (g.view === 'tower' && ui.activeRoomId === 'people');
  const inLife = lifeViews.has(g.view);

  const beginner = isBeginnerMode(g);
  const plain = isPlainMode(g);
  const founderAge = getFounderAgeYears(g);
  const ageStage = getAgeStageInfo(founderAge);
  const yr = getCalendarYear(g);
  const era = getCurrentEra(yr);
  const liveLb = buildLiveLeaderboard(ui.leaderboardEntries, g, m, ui.mp.user);
  const showPortfolio = hasBigCo && (g.isRealEstateStartup || m.pf.buildingCount > 0 || g.realEstate.devProjects.length > 0);
  const showNora = !isLc || Boolean(lc.hasBigCompany);
  const noraReady = showNora && g.assistant?.directTaskUsedMonth !== g.month;

  // Welt-Navigation: ausschließlich echte Hauptansichten (keine Pop-up-Modals gem. Anti-Slop R-24)
  const worldTabs = [];
  if (hasBigCo) {
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${inHq ? 'is-active' : ''}" data-action="open-view" data-view="tower" ${inHq ? 'aria-current="page"' : ''}>${icon('hq', 15)}<span>Zentrale</span></button>`
    );
    if (showPortfolio) {
      worldTabs.push(
        `<button type="button" class="hud-world-btn ${g.view === 'immo-hub' ? 'is-active' : ''}" data-action="open-immo-hub" ${g.view === 'immo-hub' ? 'aria-current="page"' : ''}>${icon('portfolio', 15)}<span>Portfolio</span><span class="hud-world-count">${m.pf.totalUnits}</span></button>`
      );
    }
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${g.view === 'costs' ? 'is-active' : ''}" data-action="open-view" data-view="costs" ${g.view === 'costs' ? 'aria-current="page"' : ''}>${icon('ledger', 15)}<span>${labelPlain(g, 'Finanzen', 'Ausgaben')}</span></button>`
    );
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${inTeam ? 'is-active' : ''}" data-action="quick-nav" data-room="people" ${inTeam ? 'aria-current="page"' : ''}>${icon('team', 15)}<span>Team</span><span class="hud-world-count">${g.employees.length}</span></button>`
    );
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${inLife ? 'is-active' : ''}" data-action="open-view" data-view="${isLc ? 'life-hub' : 'privatelife'}" ${inLife ? 'aria-current="page"' : ''}>${icon('life', 15)}<span>Privat</span></button>`
    );
    if (!beginner || m.valuation >= 1000000) {
      worldTabs.push(
        `<button type="button" class="hud-world-btn ${g.view === 'penthouse' ? 'is-active' : ''}" data-action="open-view" data-view="penthouse" ${g.view === 'penthouse' ? 'aria-current="page"' : ''}>${icon('empire', 15)}<span>Imperium</span></button>`
      );
    }
  } else {
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${g.view === 'life-hub' ? 'is-active' : ''}" data-action="open-view" data-view="life-hub" ${g.view === 'life-hub' ? 'aria-current="page"' : ''}>${icon('life', 15)}<span>Übersicht</span></button>`
    );
    if (lc?.school?.inSchool) {
      worldTabs.push(
        `<button type="button" class="hud-world-btn ${g.view === 'school' ? 'is-active' : ''}" data-action="open-view" data-view="school" ${g.view === 'school' ? 'aria-current="page"' : ''}>${icon('school', 15)}<span>Schule</span><span class="hud-world-count">${computeGpa(lc.school.grades).toFixed(1)}</span></button>`
      );
    }
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${g.view === 'education' ? 'is-active' : ''}" data-action="open-view" data-view="education" ${g.view === 'education' ? 'aria-current="page"' : ''}>${icon('award', 15)}<span>Karriere</span></button>`
    );
    if (g.job?.employed) {
      worldTabs.push(
        `<button type="button" class="hud-world-btn ${g.view === 'job' ? 'is-active' : ''}" data-action="open-view" data-view="job" ${g.view === 'job' ? 'aria-current="page"' : ''}>${icon('briefcase', 15)}<span>Beruf</span></button>`
      );
    }
    worldTabs.push(
      `<button type="button" class="hud-world-btn ${g.view === 'privatelife' ? 'is-active' : ''}" data-action="open-view" data-view="privatelife" ${g.view === 'privatelife' ? 'aria-current="page"' : ''}>${icon('home', 15)}<span>Haushalt</span></button>`
    );
  }

  // Schlanke Unterleiste nur, wenn man im Lebensbereich mehrere Stationen hat (z. B. Nebenjob + Privatleben)
  const lifeSubLinks = [];
  if (hasBigCo && inLife) {
    if (isLc) {
      lifeSubLinks.push(`<button type="button" class="life-subnav__btn ${g.view === 'life-hub' ? 'is-active' : ''}" data-action="open-view" data-view="life-hub">${icon('layers', 14)}<span>Lebensweg</span></button>`);
      if (lc.school.inSchool) {
        lifeSubLinks.push(`<button type="button" class="life-subnav__btn ${g.view === 'school' ? 'is-active' : ''}" data-action="open-view" data-view="school">${icon('school', 14)}<span>Schule (${computeGpa(lc.school.grades).toFixed(1)})</span></button>`);
      }
      lifeSubLinks.push(`<button type="button" class="life-subnav__btn ${g.view === 'education' ? 'is-active' : ''}" data-action="open-view" data-view="education">${icon('award', 14)}<span>Ausbildung &amp; Karriere</span></button>`);
    }
    if (g.job.employed) {
      lifeSubLinks.push(`<button type="button" class="life-subnav__btn ${g.view === 'job' ? 'is-active' : ''}" data-action="open-view" data-view="job">${icon('briefcase', 14)}<span>Hauptberuf</span></button>`);
    }
    lifeSubLinks.push(`<button type="button" class="life-subnav__btn ${g.view === 'privatelife' ? 'is-active' : ''}" data-action="open-view" data-view="privatelife">${icon('home', 14)}<span>Privatleben (${formatCompactEUR(g.privateLife.savings)})</span></button>`);
  }

  const welcomeBanner = ui.welcomeBack
    ? `<div class="gw-callout gw-callout--info u-between u-mb-3">
        <span><strong>${esc(stripEmojis(ui.welcomeBack.title))}</strong> ${esc(stripEmojis(ui.welcomeBack.detail))}</span>
        <button type="button" class="btn-soft" data-action="dismiss-welcome">Verstanden</button>
      </div>`
    : '';

  return `
    <header class="tycoon-hud">
      <div class="tycoon-hud__brand">
        <button
          type="button"
          class="tycoon-hud__avatar-btn"
          data-action="back-to-tower"
          aria-label="Zur Übersicht: ${esc(g.founderName)}, ${founderAge} Jahre (${esc(ageStage.label)})"
          title="${esc(g.founderName)} · ${founderAge} J. (${esc(ageStage.label)})"
        >
          ${renderFounderAvatarWithAge(g.archetypeId, founderAge, 36)}
        </button>
        <div class="tycoon-hud__identity">
          <div class="tycoon-hud__title-row">
            <span class="tycoon-hud__company">${esc(hasBigCo ? g.companyName : g.founderName)}</span>
            <span class="tycoon-hud__meta" title="${esc(stripEmojis(era.name))}: ${esc(stripEmojis(era.bonus))}">${yr} · Mon. ${g.month} · ${founderAge} J.</span>
          </div>
          ${
            hasBigCo
              ? (() => {
                  const vm = computeCashVisualModel(g.cash, m.monthForecast || { inflow: 0, outflow: 0, net: netFlow, entries: [] });
                  const statusLabel =
                    vm.net >= 0
                      ? `Im Plus · ${vm.coveragePct} % Deckung`
                      : `Puffer ca. ${String(vm.runwayMonths ?? 0).replace('.', ',')} Mon.`;
                  return `<div class="hud-popover-anchor hud-popover-anchor--treasury">
                    <button
                      type="button"
                      class="tycoon-hud__treasury hud-treasury-btn ${ui.treasuryMenuOpen ? 'is-active' : ''}"
                      data-action="toggle-treasury-menu"
                      aria-expanded="${ui.treasuryMenuOpen ? 'true' : 'false'}"
                      aria-label="Kasse und erwartete Kassenänderung öffnen"
                      title="Kasse, Geldfluss und Prognose im Detail anzeigen"
                    >
                      <span class="hud-treasury-btn__row">
                        <span class="tycoon-hud__cash">
                          ${icon('cash', 14)}
                          <span>${plain ? 'Kasse: ' : ''}${formatEUR(g.cash)}</span>
                        </span>
                        <span class="tycoon-hud__flow ${netFlow >= 0 ? 'is-pos' : 'is-neg'}">
                          ${icon(netFlow >= 0 ? 'trendUp' : 'trendDown', 13)}
                          <span>${netFlow > 0 ? '+' : ''}${formatEUR(netFlow)}/M.</span>
                        </span>
                      </span>
                      <span class="hud-treasury-meter" aria-hidden="true">
                        <span class="hud-treasury-meter__fill is-${vm.healthTone}" style="width:${vm.statusBarPct}%;"></span>
                      </span>
                    </button>
                    ${
                      ui.treasuryMenuOpen
                        ? `<div class="hud-popover hud-popover--treasury" role="region" aria-label="Kassenlage und Prognose">
                            <div class="u-between u-mb-2">
                              <span class="hud-popover__section-lbl u-m-0">Kassenlage &amp; Prognose</span>
                              <span class="treasury-pill treasury-pill--${vm.healthTone}">${statusLabel}</span>
                            </div>
                            <div class="treasury-pop-summary">
                              <div>
                                <span class="u-text-xs txt-muted">Aktuell</span>
                                <strong class="num">${formatEUR(vm.cash)}</strong>
                              </div>
                              <div class="treasury-pop-summary__end">
                                <span class="u-text-xs txt-muted">Erwartet Monatsende</span>
                                <strong class="num ${vm.projectedCash < 0 ? 'txt-bad' : vm.net >= 0 ? 'txt-good' : ''}">${formatEUR(vm.projectedCash)}</strong>
                              </div>
                            </div>
                            ${renderCashFlowBars(vm)}
                            ${
                              vm.topEntries.length > 0
                                ? `<div class="treasury-entries">
                                    <div class="u-text-xs txt-muted u-fw-700">Größte erwartete Buchungen</div>
                                    ${vm.topEntries
                                      .slice(0, 4)
                                      .map(
                                        (ent) => `<div class="treasury-entry-row">
                                          <span>${decisionText(ent.label)}</span>
                                          <strong class="num ${ent.amount >= 0 ? 'txt-good' : 'txt-bad'}">${ent.amount > 0 ? '+' : ''}${formatEUR(ent.amount)}</strong>
                                        </div>`
                                      )
                                      .join('')}
                                  </div>`
                                : ''
                            }
                            <button type="button" class="btn btn--secondary u-w-full u-mt-2" data-action="open-view" data-view="costs">
                              Ausgaben &amp; Verlauf öffnen
                            </button>
                          </div>`
                        : ''
                    }
                  </div>`;
                })()
              : `<div class="tycoon-hud__treasury">
                  <span class="tycoon-hud__cash" title="Verfügbares Guthaben">
                    ${icon('cash', 14)}
                    <span>${plain ? 'Kasse: ' : ''}${formatEUR(g.privateLife.savings)}</span>
                  </span>
                </div>`
          }
        </div>
      </div>

      <nav class="tycoon-hud__worlds" aria-label="Hauptbereiche">
        ${worldTabs.join('')}
      </nav>

      <div class="tycoon-hud__controls">
        ${
          hasBigCo
            ? `<div class="hud-pulse-group" role="group" aria-label="Wochen-Takt und Spieltempo">
                <button type="button" class="hud-pulse-btn ${ui.simSpeed === 0 ? 'is-active' : ''}" data-action="set-sim-speed" data-speed="0" aria-pressed="${ui.simSpeed === 0}" title="Pausieren (Leertaste)">${icon('pause', 12)}</button>
                <button type="button" class="hud-pulse-btn ${ui.simSpeed === 1 ? 'is-active' : ''}" data-action="set-sim-speed" data-speed="1" aria-pressed="${ui.simSpeed === 1}" title="Normaler Wochen-Puls 1× (Leertaste)">1×</button>
                <button type="button" class="hud-pulse-btn ${ui.simSpeed === 2 ? 'is-active' : ''}" data-action="set-sim-speed" data-speed="2" aria-pressed="${ui.simSpeed === 2}" title="Schneller Wochen-Puls 2×">2×</button>
                <span class="hud-week-pips" title="Woche ${ui.weekInMonth || 1} von 4 im Monat ${g.month}" aria-label="Woche ${ui.weekInMonth || 1} von 4">
                  ${[1, 2, 3, 4].map((w) => `<i class="hud-week-pip ${w <= (ui.weekInMonth || 1) ? 'is-lit' : ''}"></i>`).join('')}
                </span>
              </div>`
            : ''
        }

        <span class="hud-ap-box" title="Verfügbare Aktionspunkte in diesem Monat">
          ${icon('ap', 14)}
          <span>${g.actionsLeft}/${m.maxAp} AP</span>
        </span>

        <div class="hud-popover-anchor">
          <button
            type="button"
            class="hud-tool-btn ${ui.speedMenuOpen ? 'is-active' : ''}"
            data-action="toggle-speed-menu"
            aria-expanded="${ui.speedMenuOpen ? 'true' : 'false'}"
            aria-label="Zeit vorspulen"
            title="Mehrere Monate oder Jahre vorspulen (stoppt automatisch bei wichtigen Ereignissen)"
          >
            ${icon('fastForward', 14)}
            <span class="hud-tool-lbl">Tempo</span>
          </button>
          ${
            ui.speedMenuOpen
              ? `<div class="hud-popover hud-popover--speed" role="region" aria-label="Zeitraffer">
                  <div class="hud-popover__section-lbl">Automatischer Zeitraffer</div>
                  <div class="u-text-xs txt-muted u-mb-2">Pausiert selbstständig bei Krisen, Prüfungen und Angeboten.</div>
                  <div class="hud-speed-grid">
                    ${isLc ? `<button type="button" class="btn btn--secondary" data-action="fast-forward" data-months="3">+3 Monate</button>` : ''}
                    <button type="button" class="btn btn--secondary" data-action="fast-forward" data-months="12">1 Jahr</button>
                    <button type="button" class="btn btn--secondary" data-action="fast-forward" data-months="24">2 Jahre</button>
                    <button type="button" class="btn btn--secondary" data-action="fast-forward" data-months="60">5 Jahre</button>
                    <button type="button" class="btn btn--secondary" data-action="fast-forward" data-months="120">10 Jahre</button>
                  </div>
                </div>`
              : ''
          }
        </div>

        <button
          type="button"
          class="hud-end-month-btn ${g.actionsLeft > 0 ? 'hud-end-month-btn--has-ap' : ''}"
          data-action="end-month"
          title="${g.actionsLeft > 0 ? `Monat abschließen (${g.actionsLeft} AP noch offen)` : 'Monat abschließen'}"
        >
          ${icon('play', 13)}
          <span>Monat beenden</span>
          ${g.actionsLeft > 0 ? `<span class="hud-ap-warn-pill">${g.actionsLeft} AP frei</span>` : ''}
        </button>

        ${
          showNora
            ? `<button
                type="button"
                class="hud-tool-btn ${ui.showNovaModal ? 'is-active' : ''}"
                data-action="open-nova"
                aria-label="Stabschefin Nora öffnen"
                title="Stabschefin Nora: Rat & Direktaufträge"
              >
                ${icon('nora', 15)}
                <span class="hud-tool-lbl">Nora</span>
                ${noraReady ? '<span class="hud-ready-pip" aria-hidden="true"></span>' : ''}
              </button>`
            : ''
        }

        <button
          type="button"
          class="hud-tool-btn ${g.smartphone?.isOpen ? 'is-active' : ''}"
          data-action="toggle-phone"
          aria-label="GründerPhone öffnen${unreadPhone > 0 ? ` (${unreadPhone} ungelesen)` : ''}"
          title="GründerPhone: Kontakte, Nachrichten, Depot & Stadtkarte"
        >
          ${icon('phone', 15)}
          ${unreadPhone > 0 ? `<span class="hud-badge-dot">${unreadPhone}</span>` : ''}
        </button>

        <div class="hud-popover-anchor">
          <button
            type="button"
            class="hud-tool-btn ${ui.hudMenuOpen ? 'is-active' : ''}"
            data-action="toggle-hud-menu"
            aria-expanded="${ui.hudMenuOpen ? 'true' : 'false'}"
            aria-label="Kontor-Menü öffnen"
            title="Akten, Einstellungen & Übersicht"
          >
            ${icon('menu', 15)}
            <span class="hud-tool-lbl">Menü</span>
            ${ui.update.updateAvailable ? '<span class="hud-ready-pip" aria-hidden="true"></span>' : ''}
          </button>
          ${
            ui.hudMenuOpen
              ? `<div class="hud-popover" role="menu" aria-label="Kontor-Menü">
                  <div class="hud-popover__section-lbl">Akten &amp; Wettbewerb</div>
                  <div class="hud-menu-list">
                    ${
                      hasBigCo
                        ? `<button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="rivals">
                            <span class="hud-menu-item__left">${icon('rivals', 15)}<span>Rivalen &amp; Verband</span></span>
                          </button>
                          <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="legal-tax">
                            <span class="hud-menu-item__left">${icon('tax', 15)}<span>Rechtsform &amp; Steuern</span></span>
                            <span class="hud-menu-item__meta">${(m.effectiveTaxRate * 100).toFixed(0)} %</span>
                          </button>
                          <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="strategy">
                            <span class="hud-menu-item__left">${icon('strategy', 15)}<span>Strategie &amp; Synergien</span></span>
                          </button>
                          <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="world-empire">
                            <span class="hud-menu-item__left">${icon('world', 15)}<span>Weltkarte &amp; Zukäufe</span></span>
                          </button>`
                        : ''
                    }
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="dynasty">
                      <span class="hud-menu-item__left">${icon('award', 15)}<span>Dynastie &amp; Chronik</span></span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-leaderboard">
                      <span class="hud-menu-item__left">${icon('trophy', 15)}<span>Rangliste</span></span>
                      <span class="hud-menu-item__meta">#${liveLb.myRank || '-'}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="multiplayer">
                      <span class="hud-menu-item__left">${icon('usersGlobe', 15)}<span>Mehrspieler &amp; Koop</span></span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-lex">
                      <span class="hud-menu-item__left">${icon('book', 15)}<span>Finanz-Lexikon (Klartext)</span></span>
                    </button>
                  </div>

                  <div class="hud-popover__section-lbl">Ansicht &amp; System</div>
                  <div class="hud-menu-list">
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="toggle-ui-mode">
                      <span class="hud-menu-item__left">${icon('layers', 15)}<span>Detailtiefe</span></span>
                      <span class="hud-menu-item__meta">${beginner ? 'Einsteiger' : 'Profi'}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="toggle-theme">
                      <span class="hud-menu-item__left">${icon(ui.darkMode ? 'sun' : 'moon', 15)}<span>Darstellung</span></span>
                      <span class="hud-menu-item__meta">${ui.darkMode ? 'Abend-Kontor' : 'Tageslicht'}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="toggle-always-month-report">
                      <span class="hud-menu-item__left">${icon('ledger', 15)}<span>Monatsbericht</span></span>
                      <span class="hud-menu-item__meta">${ui.alwaysShowMonthReport ? 'Jeden Monat' : 'Quartal &amp; Krise'}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="toggle-sound">
                      <span class="hud-menu-item__left">${icon(isSoundEnabled() ? 'volumeOn' : 'volumeOff', 15)}<span>Spielton</span></span>
                      <span class="hud-menu-item__meta">${isSoundEnabled() ? 'Ein' : 'Aus'}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="start-tutorial">
                      <span class="hud-menu-item__left">${icon('info', 15)}<span>Kurze Einführung</span></span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-modal" data-modal="feedback">
                      <span class="hud-menu-item__left">${icon('chat', 15)}<span>Feedback &amp; Vorschläge</span></span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="open-update-modal">
                      <span class="hud-menu-item__left">${icon('refresh', 15)}<span>Versionsprüfung</span></span>
                      <span class="hud-menu-item__meta">v${esc(ui.update.currentVersion)}</span>
                    </button>
                    <button type="button" class="hud-menu-item" role="menuitem" data-action="go-home">
                      <span class="hud-menu-item__left">${icon('home', 15)}<span>Zum Startbildschirm</span></span>
                    </button>
                  </div>
                </div>`
              : ''
          }
        </div>
      </div>
    </header>
    ${hasBigCo ? renderBroadcastTickerBar(g, m) : ''}
    ${lifeSubLinks.length > 1 ? `<nav class="life-subnav" aria-label="Lebensbereiche">${lifeSubLinks.join('')}</nav>` : ''}
    ${welcomeBanner}
  `;
}

// Kompakte Auftrags- & Kapitelkarte für das linke Kontor-Hauptbuch
function renderKontorQuestCard(g, m, story) {
  const e = g.engagement;
  const tutBar = '';

  const flashHtml = e?.flashDeal
    ? `<div class="gw-callout gw-callout--warn u-between">
        <span class="u-text-xs"><strong>Gelegenheit:</strong> ${esc(stripEmojis(e.flashDeal.desc))}</span>
        <button type="button" class="btn btn--secondary u-text-xs" data-action="claim-flash-deal">Annehmen (-${formatCompactEUR(e.flashDeal.cost)})</button>
      </div>`
    : '';

  if (!story.doneAll && story.chapter) {
    const ch = story.chapter;
    return `
      ${tutBar}
      <section class="quest-ledger-card ${story.ready ? 'is-ready' : ''}" aria-label="Aktuelles Kapitelziel">
        <div class="quest-ledger-card__eyebrow">
          <span>${icon('target', 13)} Kapitel ${ch.chapter} von ${story.total}</span>
          <span>${esc(stripEmojis(story.progressText))}</span>
        </div>
        <div class="quest-ledger-card__title">${esc(stripEmojis(ch.title))}</div>
        <div class="quest-ledger-card__tip">${esc(stripEmojis(ch.noraTip))}</div>
        <div class="quest-ledger-card__foot">
          <span class="u-text-xs txt-muted">Prämie: +${ch.reward.cash.toLocaleString('de-DE')} €</span>
          ${
            story.ready
              ? `<button type="button" class="btn btn--primary u-text-xs" data-action="claim-story-chapter" data-chapter="${ch.id}">Prämie einlösen</button>`
              : `<button type="button" class="btn btn--secondary u-text-xs" data-action="story-jump" data-chapter="${ch.id}">Öffnen</button>`
          }
        </div>
      </section>
      ${flashHtml}
    `;
  }

  if (m.activeMilestone) {
    return `
      ${tutBar}
      <section class="quest-ledger-card" aria-label="Nächstes Etappenziel">
        <div class="quest-ledger-card__eyebrow">
          <span>${icon('target', 13)} Etappenziel</span>
        </div>
        <div class="quest-ledger-card__title">${esc(stripEmojis(m.activeMilestone.title))}</div>
        <div class="quest-ledger-card__foot">
          <button type="button" class="btn btn--secondary u-text-xs" data-action="open-modal" data-modal="milestones">Alle Ziele ansehen</button>
        </div>
      </section>
      ${flashHtml}
    `;
  }

  return `${tutBar}${flashHtml}`;
}

function spawnFloatText(text, kind = 'gain') {
  const el = document.createElement('div');
  el.className = `float-text float-${kind}`;
  el.textContent = cleanPlainText(text);
  floatTextSeq = (floatTextSeq + 1) % 7;
  el.style.left = `${43 + floatTextSeq * 2}vw`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1650);
}

function shakeScreen() {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
  document.body.classList.add('screen-shake');
  setTimeout(() => document.body.classList.remove('screen-shake'), 380);
}

function applyMonthMilestones(reports) {
  const victory = reports.find((report) => report?.victory)?.victory;
  if (victory) {
    ui.dynasty.legacyPoints = (ui.dynasty.legacyPoints || 0) + 50;
    saveDynasty(ui.dynasty);
    showToast(`Spielziel erreicht. ${stripEmojis(victory.name)} bringt 50 Vermächtnispunkte.`);
  }
  if (victory || reports.some((report) => report?.phaseUp)) {
    spawnConfetti(true);
    playTone('win');
  }
}

// Vorschau: zeigt vor der Entscheidung sachlich, was eine Option bewirkt
function renderFxPreview(c) {
  const chip = (f) => `<span class="gw-badge ${f.good ? 'gw-badge--good' : 'gw-badge--bad'}">${esc(stripEmojis(f.text))}</span>`;
  if (c.gamble) {
    const pct = Math.round((c.gamble.chance ?? 0.5) * 100);
    return `<span class="decision-choice__effects">
      <span class="u-text-xs txt-muted">Erfolg (${pct} %)</span>${describeFx(c.gamble.win?.fx).map(chip).join('')}
      <span class="u-text-xs txt-muted">Fehlschlag (${100 - pct} %)</span>${describeFx(c.gamble.lose?.fx).map(chip).join('')}
    </span>`;
  }
  const items = describeFx(c.fx);
  return items.length ? `<span class="decision-choice__effects">${items.map(chip).join('')}</span>` : '';
}

function decisionText(value) {
  return esc(stripEmojis(value).replace(/\s*—\s*/g, ' · '));
}

function renderRoomFooterHint(room, g, m, labels) {
  switch (room.id) {
    case 'chef':
      return g.isRealEstateStartup
        ? `Verwaltung (${g.price} €) · Kaltmiete <span class="gold">+${formatCompactEUR(m.pf.monthlyColdRent)}/M.</span>`
        : `${esc(labels.priceNoun)} (${g.price} €) · <span class="gold">${g.job.employed ? 'Nebenerwerb' : '0 AP'}</span>`;
    case 'scale':
      return g.isRealEstateStartup
        ? `${g.realEstate.marketDeals.length} Exposés · <span class="gold">${m.pf.buildingCount} Häuser / ${g.realEstate.devProjects.length} Bau</span>`
        : `${g.markets} ${g.markets === 1 ? 'Markt' : 'Märkte'} · Auslastung ${Math.min(100, Math.round((g.customers / m.maxCapacity) * 100))} %`;
    case 'studio':
      return g.isRealEstateStartup ? `Richtfest &amp; PR · <span class="gold">-3.000 €</span>` : `Presse &amp; Auftritt · <span class="gold">-3.000 €</span>`;
    case 'lab':
      return `${g.isRealEstateStartup ? 'BIM &amp; Sanierung' : 'Weiterentwickeln'} · <span class="gold">ab -${formatNumber(Math.round(m.baseDevCost * 0.45))} €</span>`;
    case 'hype':
      return `Budget ${formatEUR(g.marketing.monthlyBudget)}/M. · ${g.isRealEstateStartup ? 'Exposés' : 'Kampagnen'}`;
    case 'people':
      return `${g.employees.length} ${g.employees.length === 1 ? 'Fachkraft' : 'Fachkräfte'} · <span class="gold">Personal &amp; Stellen</span>`;
    case 'cafe':
      return `${g.isRealEstateStartup ? 'Eigentümer-Kontakte' : 'Kundendialog'} · <span class="gold">kostenfrei</span>`;
    case 'impact':
      return `Gemeinwohl-Faktor <span class="gold">${m.impactMultiplier.toFixed(2)}x</span>`;
    case 'bank':
      return `${g.isRealEstateStartup ? 'vvGmbH, AfA &amp; Bestandswert' : 'Steuern, Kanzlei &amp; Firmenwert'}: <span class="gold">${formatCompactEUR(m.valuation)}</span>`;
    default:
      return '';
  }
}

function renderSectorOpsCard(g) {
  if (g.ideaId === 'gaming-studio') {
    const gs = g.sectorOps?.gameStudio || { currentTitle: 'Projekt Sternenlicht', buildProgress: 0, releases: [] };
    const prog = Math.min(3, gs.buildProgress || 0);
    const ready = prog >= 3;
    const lastRel = gs.releases?.[0];
    return `<div class="sector-ops-card">
      <div class="sector-ops-head">
        <strong>Spielprojekt: ${esc(gs.currentTitle || 'Projekt Sternenlicht')}</strong>
        <span class="sector-ops-kpi">Build-Fortschritt: <strong class="${ready ? 'pos' : ''}">${prog}/3</strong> · Releases: <strong>${gs.releases?.length || 0}</strong></span>
      </div>
      <div class="sector-ops-metrics">
        <span>Aktuelle Phase: <strong>${esc(getProductStageName(g.productLevel, g.ideaId))}</strong></span>
        ${lastRel ? `<span>Letzter Titel: <strong>${esc(lastRel.title)} (${lastRel.score}/100)</strong></span>` : '<span>Entwickle 3× im Game-Design-Labor für den nächsten Release.</span>'}
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft ${ready ? 'btn--good' : ''}" data-action="launch-sector-release" ${!ready || g.actionsLeft < 1 ? 'disabled' : ''}>${ready ? `Titel „${esc(gs.currentTitle)}“ veröffentlichen (1 AP)` : `Release bereit ab 3/3 Build (${prog}/3)`}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'ecom-marke') {
    const ec = g.sectorOps?.ecom || { currentDrop: 'Herbst-Edition', dropProgress: 0, dropsLaunched: [] };
    const prog = Math.min(3, ec.dropProgress || 0);
    const ready = prog >= 3;
    const lastDrop = ec.dropsLaunched?.[0];
    const retRate = Math.max(4, Math.round(16 - g.productLevel * 0.55));
    return `<div class="sector-ops-card">
      <div class="sector-ops-head">
        <strong>Kollektions-Drop: ${esc(ec.currentDrop || 'Herbst-Edition')}</strong>
        <span class="sector-ops-kpi">Muster-Status: <strong class="${ready ? 'pos' : ''}">${prog}/3</strong> · Retourenquote: <strong>${retRate} %</strong></span>
      </div>
      <div class="sector-ops-metrics">
        <span>Drops gelauncht: <strong>${ec.dropsLaunched?.length || 0}</strong></span>
        ${lastDrop ? `<span>Letzter Drop: <strong>${esc(lastDrop.title)} (+${formatCompactEUR(lastDrop.revenue)})</strong></span>` : '<span>Entwickle 3× im Produktdesign für den nächsten Marken-Drop.</span>'}
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft ${ready ? 'btn--good' : ''}" data-action="launch-sector-release" ${!ready || g.actionsLeft < 1 ? 'disabled' : ''}>${ready ? `Drop „${esc(ec.currentDrop)}“ starten (1 AP)` : `Drop bereit ab 3/3 Muster (${prog}/3)`}</button>
      </div>
    </div>`;
  }
  const ops = ensureSectorOps(g);
  if (g.ideaId === 'logistik-spedition' && ops?.logistics) {
    const log = ops.logistics;
    const stats = computeLogisticsMonthly(log, g);
    const costs = getLogisticsOpCosts(log);
    return `<div class="sector-ops-card">
      <div class="sector-ops-head">
        <strong>Speditions-Leitstand: Fuhrpark &amp; Depots</strong>
        <span class="sector-ops-kpi">Netto: <strong class="${stats.net >= 0 ? 'pos' : 'neg'}">${stats.net >= 0 ? '+' : ''}${formatEUR(stats.net)}/M.</strong> · E-Quote ${stats.eSharePct} %</span>
      </div>
      <div class="sector-ops-metrics">
        <span>Diesel-LKW: <strong>${log.dieselTrucks}</strong></span>
        <span>E-LKW (mautfrei): <strong>${log.eTrucks}</strong></span>
        <span>Umschlag-Hubs: <strong>${log.hubs}/${costs.maxHubs}</strong></span>
        <span>Routenplanung: <strong>Stufe ${log.routeTech}/${costs.maxRouteTech}</strong></span>
        ${stats.staffHint ? `<span class="txt-warn">${esc(stats.staffHint)}</span>` : ''}
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="sector-op" data-op="buy_diesel" ${costs.totalTrucks >= costs.maxTrucks || g.cash < costs.buy_diesel ? 'disabled' : ''}>${costs.totalTrucks >= costs.maxTrucks ? 'Flotte voll' : `+Diesel-LKW (-${formatCompactEUR(costs.buy_diesel)})`}</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="buy_etruck" ${costs.totalTrucks >= costs.maxTrucks || g.cash < costs.buy_etruck ? 'disabled' : ''}>${costs.totalTrucks >= costs.maxTrucks ? 'Flotte voll' : `+E-LKW (-${formatCompactEUR(costs.buy_etruck)})`}</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="build_hub" ${log.hubs >= costs.maxHubs || g.cash < costs.build_hub ? 'disabled' : ''}>${log.hubs >= costs.maxHubs ? 'Hubs voll' : `+Autobahn-Hub (-${formatCompactEUR(costs.build_hub)})`}</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="upgrade_route" ${log.routeTech >= costs.maxRouteTech || g.cash < costs.upgrade_route ? 'disabled' : ''}>${log.routeTech >= costs.maxRouteTech ? 'Routen Max' : `Routen-Software (-${formatCompactEUR(costs.upgrade_route)})`}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'bitcoin-mining' && ops?.mining) {
    const min = ops.mining;
    const stats = computeMiningMonthly(min);
    const costs = getMiningOpCosts(min);
    const autoCover = min.autoCoverPowerCost !== false;
    return `<div class="sector-ops-card mining">
      <div class="sector-ops-head">
        <strong>Rechenzentrum: ${stats.hashrateTh} TH/s</strong>
        <span class="sector-ops-kpi">Kurs: <strong>${formatEUR(min.btcPrice)}/BTC</strong> · Halving in <strong>${min.halvingIn} M.</strong></span>
      </div>
      <div class="sector-ops-metrics">
        <span>Racks: <strong>${min.racks}/${costs.maxRacks}</strong></span>
        <span>Stromtarif: <strong>${min.ctPerKwh} ct/kWh</strong> (-${formatEUR(stats.powerCost)}/M.)</span>
        <span>Abwärmenetz: <strong>${min.heatNetwork ? '+1.800 €/M.' : 'Inaktiv'}</strong></span>
        <span>Bestand: <strong>${min.btcBalance.toFixed(4)} BTC (${formatEUR(stats.treasuryEur)})</strong></span>
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="sector-op" data-op="buy_rack" ${min.racks >= costs.maxRacks || g.cash < costs.buy_rack ? 'disabled' : ''}>${min.racks >= costs.maxRacks ? 'Racks voll' : `+ASIC-Rack (-${formatCompactEUR(costs.buy_rack)})`}</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="sign_ppa" ${min.ctPerKwh <= 4 || g.cash < costs.sign_ppa ? 'disabled' : ''}>Öko-Stromvertrag -2 ct (-${formatCompactEUR(costs.sign_ppa)})</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="build_heat" ${min.heatNetwork || g.cash < costs.build_heat ? 'disabled' : ''}>Fernwärme-Anschluss (-${formatCompactEUR(costs.build_heat)})</button>
        <button type="button" class="btn-soft ${autoCover ? 'is-selected' : ''}" data-action="sector-op" data-op="toggle_auto_power">${autoCover ? 'Strom aus BTC decken: An' : 'Modus: 100 % HODL'}</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="sell_btc_half" ${min.btcBalance <= 0.0005 ? 'disabled' : ''}>50 % BTC veräußern</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="sell_btc_all" ${min.btcBalance <= 0.0005 ? 'disabled' : ''}>Gesamtbestand veräußern</button>
      </div>
    </div>`;
  }
  const craft = ensureCraftOps(g);
  const craftInc = computeCraftMonthly(g);
  const craftCosts = getCraftOpCosts(g);
  if (g.ideaId === 'frisoer-salon' && craft?.salon) {
    const sl = craft.salon;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>Salon-Betrieb: ${sl.branches} Filiale(n) · ${sl.chairs} Plätze</strong><span class="sector-ops-kpi">Ertrag: <strong class="${craftInc >= 0 ? 'pos' : 'neg'}">${craftInc >= 0 ? '+' : ''}${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_chair" ${sl.chairs >= 50 || g.cash < craftCosts.salon_chair ? 'disabled' : ''}>${sl.chairs >= 50 ? 'Stühle voll' : `+Bedienplatz (-${formatCompactEUR(craftCosts.salon_chair)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_branch" ${sl.branches >= 12 || g.cash < craftCosts.salon_branch ? 'disabled' : ''}>${sl.branches >= 12 ? 'Filialen voll' : `+Filiale (-${formatCompactEUR(craftCosts.salon_branch)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_products" ${sl.productLine || g.cash < craftCosts.salon_products ? 'disabled' : ''}>${sl.productLine ? 'Pflegeserie aktiv' : `Eigene Pflegeserie (-${formatCompactEUR(craftCosts.salon_products)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_booking" ${sl.onlineBooking || g.cash < craftCosts.salon_booking ? 'disabled' : ''}>${sl.onlineBooking ? 'Online-Terminbuchung aktiv' : `Online-Terminbuchung (-${formatCompactEUR(craftCosts.salon_booking)})`}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'autohandel' && craft?.autohandel) {
    const au = craft.autohandel;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>Fahrzeughandel: ${au.carsInStock} Fahrzeuge im Bestand</strong><span class="sector-ops-kpi">Ertrag: <strong class="${craftInc >= 0 ? 'pos' : 'neg'}">${craftInc >= 0 ? '+' : ''}${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_buy_lot" ${au.carsInStock >= 50 || g.cash < craftCosts.auto_buy_lot ? 'disabled' : ''}>${au.carsInStock >= 50 ? 'Hof voll' : `+2 Leasing-Rückläufer (-${formatCompactEUR(craftCosts.auto_buy_lot)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_detail" ${au.detailingHall || g.cash < craftCosts.auto_detail ? 'disabled' : ''}>${au.detailingHall ? 'Aufbereitungshalle aktiv' : `Aufbereitungshalle (-${formatCompactEUR(craftCosts.auto_detail)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_finance" ${au.financePartner || g.cash < craftCosts.auto_finance ? 'disabled' : ''}>${au.financePartner ? 'Händlerfinanzierung aktiv' : `Bank-Kooperation (-${formatCompactEUR(craftCosts.auto_finance)})`}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'taxi-zentrale' && craft?.taxi) {
    const tx = craft.taxi;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>Fuhrpark-Zentrale: ${tx.eTaxis} E-Taxis &amp; Konzessionen</strong><span class="sector-ops-kpi">Ertrag: <strong class="${craftInc >= 0 ? 'pos' : 'neg'}">${craftInc >= 0 ? '+' : ''}${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_buy" ${tx.eTaxis >= 50 || g.cash < craftCosts.taxi_buy ? 'disabled' : ''}>${tx.eTaxis >= 50 ? 'Flotte voll' : `+E-Taxi & Konzession (-${formatCompactEUR(craftCosts.taxi_buy)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_health" ${tx.healthContract || g.cash < craftCosts.taxi_health ? 'disabled' : ''}>${tx.healthContract ? 'Krankenfahrten aktiv' : `Krankenkassen-Rahmenvertrag (-${formatCompactEUR(craftCosts.taxi_health)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_app" ${tx.ownApp || g.cash < craftCosts.taxi_app ? 'disabled' : ''}>${tx.ownApp ? 'Ruf-App aktiv' : `Eigene Ruf-App (-${formatCompactEUR(craftCosts.taxi_app)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_vip" ${tx.vipFleet || g.cash < craftCosts.taxi_vip ? 'disabled' : ''}>${tx.vipFleet ? 'Chauffeur-Dienst aktiv' : `Limousinen-Sparte (-${formatCompactEUR(craftCosts.taxi_vip)})`}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'landwirtschaft' && craft?.farm) {
    const fm = craft.farm;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>Gutsbetrieb: ${fm.hectares} ha Fläche · ${fm.gpsTractors} Traktor(en)</strong><span class="sector-ops-kpi">Ertrag: <strong class="${craftInc >= 0 ? 'pos' : 'neg'}">${craftInc >= 0 ? '+' : ''}${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_land" ${fm.hectares >= 750 || g.cash < craftCosts.farm_land ? 'disabled' : ''}>${fm.hectares >= 750 ? 'Fläche voll' : `+15 ha Ackerland pachten (-${formatCompactEUR(craftCosts.farm_land)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_tractor" ${fm.gpsTractors >= 20 || g.cash < craftCosts.farm_tractor ? 'disabled' : ''}>${fm.gpsTractors >= 20 ? 'Traktoren voll' : `+Spurführungs-Traktor (-${formatCompactEUR(craftCosts.farm_tractor)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_shop" ${fm.farmShop || g.cash < craftCosts.farm_shop ? 'disabled' : ''}>${fm.farmShop ? 'Hofladen aktiv' : `Hofladen & Kisten-Abo (-${formatCompactEUR(craftCosts.farm_shop)})`}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_pv" ${fm.agriPv || g.cash < craftCosts.farm_pv ? 'disabled' : ''}>${fm.agriPv ? 'Agri-PV aktiv' : `Agri-PV & Biogas (-${formatCompactEUR(craftCosts.farm_pv)})`}</button>
      </div>
    </div>`;
  }
  return '';
}

function getKontorTickerItems(g, m) {
  if (!g) return [];
  return buildKontorLiveFeed(g, m, getMarketCycle(g));
}

function renderBroadcastTickerBar(g, m) {
  const cyc = getMarketCycle(g);
  const items = getKontorTickerItems(g, m);
  if (items.length === 0) return '';
  const hasBreaking = items.some((it) => it.tone === 'bad' || it.tone === 'accent') || cyc.id === 'crisis';
  const badgeTone = hasBreaking ? 'breaking' : cyc.id === 'boom' ? 'good' : 'stable';
  const renderItem = (item) => {
    const act = item.action || { kind: 'open-modal', modal: 'news', label: 'Öffnen' };
    return `<button
      type="button"
      class="broadcast-item broadcast-item--${esc(item.tone || 'neutral')}"
      data-action="ticker-open"
      data-kind="${esc(act.kind || 'open-modal')}"
      data-modal="${esc(act.modal || '')}"
      data-view="${esc(act.view || '')}"
      data-room="${esc(act.room || '')}"
      data-floor="${esc(String(act.floor || 1))}"
      data-bank-tab="${esc(act.bankTab || '')}"
    >
      <span class="broadcast-item__cat">${icon(item.icon || 'chat', 12)}<span>${decisionText(item.category)}</span></span>
      <span class="broadcast-item__text">${decisionText(item.headline)}</span>
      <span class="broadcast-item__cta">${decisionText(act.label || 'Öffnen')}${icon('chevronRight', 12)}</span>
    </button>`;
  };
  const groupHtml = items.map(renderItem).join('<span class="broadcast-sep" aria-hidden="true"></span>');

  return `
    <div class="broadcast-strip ${hasBreaking ? 'is-breaking' : ''} ${ui.tickerPaused ? 'is-paused' : ''}" id="kontor-live-wire" role="region" aria-label="Live-Wirtschaftsticker">
      <button type="button" class="broadcast-strip__badge broadcast-strip__badge--${badgeTone}" data-action="open-modal" data-modal="news" title="Marktlage und alle Mitteilungen öffnen">
        <span class="live-wire__dot" aria-hidden="true"></span>
        <span>${hasBreaking ? 'EILMELDUNG' : `LIVE · ${decisionText(cyc.name)}`}</span>
      </button>
      <div class="broadcast-strip__viewport">
        <div class="broadcast-strip__track">
          <div class="broadcast-strip__group">${groupHtml}</div>
          <div class="broadcast-strip__group" aria-hidden="true">${groupHtml}</div>
        </div>
      </div>
      <div class="broadcast-strip__controls">
        <button type="button" class="broadcast-strip__ctrl ${ui.tickerPaused ? 'is-paused' : ''}" data-action="ticker-toggle-pause" aria-pressed="${ui.tickerPaused}" aria-label="${ui.tickerPaused ? 'Lauftext fortsetzen' : 'Lauftext pausieren'}" title="${ui.tickerPaused ? 'Lauftext fortsetzen' : 'Lauftext pausieren'}">${icon(ui.tickerPaused ? 'play' : 'pause', 11)}</button>
        <button type="button" class="broadcast-strip__all" data-action="open-modal" data-modal="news">
          <span>Alle</span>
          ${g.unreadNews > 0 ? `<span class="broadcast-strip__unread">${g.unreadNews}</span>` : ''}
        </button>
      </div>
    </div>
  `;
}

function renderNoraFloatingDock(g, m) {
  if (!g || g.lifecycle?.enabled && !g.lifecycle.hasBigCompany) return '';
  if (ui.modal || ui.showNovaModal || g.pendingEventModal || g.monthReport || g.pendingIllnessChoice || g.pendingInvestorModal || ui.selectedEmpId || g.smartphone?.isOpen) {
    return '';
  }
  const v22 = ensureV22State(g);
  const inTour = Boolean(v22.tutorial.active && !v22.tutorial.dismissed);
  const freeTaskReady = g.assistant?.directTaskUsedMonth !== g.month;
  const ap = g.actionsLeft || 0;

  if (!ui.noraDockOpen) {
    // Nora hat ihren festen, klaren Einstiegspunkt oben rechts in der HUD-Leiste.
    // Das schwebende Eck-Dock erscheint nur, wenn die Einweisung aktiv ist oder explizit geöffnet wurde.
    if (!inTour) return '';
    return `
      <aside class="nora-dock nora-dock--minimized" id="nora-dock" aria-label="Assistentin Nora">
        <button type="button" class="nora-fab" data-action="toggle-nora-dock" aria-expanded="false" aria-label="Noras Einweisung fortsetzen">
          <span class="nora-fab__avatar">${renderCharacterAvatar('nova-ai-chief')}</span>
          <span class="nora-fab__copy">
            <strong>Nora</strong>
            <span class="nora-fab__sub">Einweisung</span>
          </span>
          <span class="nora-fab__dot nora-fab__dot--good" aria-hidden="true"></span>
        </button>
      </aside>
    `;
  }

  if (inTour) {
    const stepIdx = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, v22.tutorial.step || 0));
    const step = TUTORIAL_STEPS[stepIdx];
    const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
    const lvl = g.assistant?.level || 1;
    const custGain = 3 + lvl * 2;
    const funnelGain = 6 + lvl * 4;
    const taxRefund = 600 + lvl * 450;

    const starterChoicesHtml =
      step.id === 'start-move'
        ? `<div class="nora-dock__choices" role="group" aria-label="Empfohlener erster Zug">
            <button type="button" class="nora-choice-card is-recommended" data-action="nora-quickstart" data-move="${freeTaskReady ? 'scout' : 'nova'}">
              <span class="nora-choice-card__head">
                <span class="nora-choice-card__title">${icon('nora', 13)}<span>${g.isRealEstateStartup ? 'Exposés per Gratis-Auftrag' : 'Erste Kunden (Gratis-Auftrag)'}</span></span>
                <span class="treasury-pill treasury-pill--good">Empfohlen · 0 AP</span>
              </span>
              <span class="nora-choice-card__desc">${g.isRealEstateStartup ? 'Neue Exposés, 1. Preis -6 %.' : `Sofort +${custGain} Kunden & +${funnelGain} Interessenten.`}</span>
            </button>
            <button type="button" class="nora-choice-card" data-action="nora-quickstart" data-move="hype">
              <span class="nora-choice-card__head">
                <span class="nora-choice-card__title">${icon('trendUp', 13)}<span>Erste Kampagne im Marketing</span></span>
                <span class="treasury-pill treasury-pill--info">1 AP</span>
              </span>
              <span class="nora-choice-card__desc">Öffnet direkt Marketing für erste Abschlüsse.</span>
            </button>
            <button type="button" class="nora-choice-card" data-action="nora-quickstart" data-move="${g.isRealEstateStartup ? 'tax-audit' : 'lab'}">
              <span class="nora-choice-card__head">
                <span class="nora-choice-card__title">${icon(g.isRealEstateStartup ? 'tax' : 'wrench', 13)}<span>${g.isRealEstateStartup ? `Vorsteuer erstatten (+${formatEUR(taxRefund)})` : 'Produkt weiterentwickeln'}</span></span>
                <span class="treasury-pill treasury-pill--info">${g.isRealEstateStartup ? '0 AP' : '1 AP'}</span>
              </span>
              <span class="nora-choice-card__desc">${g.isRealEstateStartup ? 'Holt sofort Liquidität in die Kasse.' : 'Öffnet Produktentwicklung für höhere Qualität.'}</span>
            </button>
          </div>`
        : '';

    const tryBtnHtml = step.tryAction
      ? `<button
          type="button"
          class="btn-soft btn-soft--compact"
          data-action="tutorial-try"
          data-kind="${esc(step.tryAction.kind)}"
          data-modal="${esc(step.tryAction.modal || '')}"
          data-room="${esc(step.tryAction.room || '')}"
          data-floor="${esc(String(step.tryAction.floor || 1))}"
        >${decisionText(step.tryAction.label)}</button>`
      : '';

    return `
      <aside class="nora-dock nora-dock--open" id="nora-dock" aria-label="Noras Kontor-Einweisung">
        <div class="nora-dock__panel" id="nora-coach">
          <header class="nora-dock__head">
            <div class="nora-dock__id">
              <span class="nora-fab__avatar">${renderCharacterAvatar('nova-ai-chief')}</span>
              <div>
                <span class="nora-dock__eyebrow">Einweisung · Schritt ${stepIdx + 1}/${TUTORIAL_STEPS.length}</span>
                <strong class="nora-dock__name">Assistentin Nora</strong>
              </div>
            </div>
            <div class="nora-dock__head-btns">
              <button type="button" class="nora-dock__head-btn" data-action="tutorial-finish" title="Einweisung beenden">Überspringen</button>
              <button type="button" class="nora-dock__icon-btn" data-action="toggle-nora-dock" aria-label="Nora minimieren" title="Minimieren">${icon('chevronDown', 14)}</button>
            </div>
          </header>

          <nav class="nora-station-pills" aria-label="Stationen der Einführung">
            ${TUTORIAL_STEPS.map(
              (st, idx) => `<button
                type="button"
                class="nora-station-pill ${idx === stepIdx ? 'is-active' : idx < stepIdx ? 'is-done' : ''}"
                aria-current="${idx === stepIdx ? 'step' : 'false'}"
                data-action="tutorial-goto"
                data-step="${idx}"
              >${decisionText(st.shortLabel)}</button>`
            ).join('')}
          </nav>

          <div class="nora-dock__body">
            <h3 class="nora-dock__title">${decisionText(step.title)}</h3>
            <p class="nora-dock__text">${decisionText(step.text)}</p>
            ${step.whereHint ? `<div class="nora-coach__where">${icon('info', 13)}<span>${decisionText(step.whereHint)}</span></div>` : ''}
            ${starterChoicesHtml}
          </div>

          <footer class="nora-dock__foot">
            <button type="button" class="btn btn--secondary btn-soft--compact" data-action="tutorial-prev" ${stepIdx === 0 ? 'disabled' : ''}>Zurück</button>
            <div class="nora-coach__actions">
              ${tryBtnHtml}
              ${
                isLast
                  ? '<button type="button" class="btn btn--primary btn-soft--compact" data-action="tutorial-finish">Fertig</button>'
                  : '<button type="button" class="btn btn--primary btn-soft--compact" data-action="tutorial-next">Weiter</button>'
              }
            </div>
          </footer>
        </div>
      </aside>
    `;
  }

  // Aktiver Echtzeit-Wegweiser (nach der Einweisung, passt sich jedem Raum an)
  const guide = getNoraCompanionGuide(g, m);
  if (!guide) return '';
  return `
    <aside class="nora-dock nora-dock--open" id="nora-dock" aria-label="Noras Wegweiser">
      <div class="nora-dock__panel">
        <header class="nora-dock__head">
          <div class="nora-dock__id">
            <span class="nora-fab__avatar">${renderCharacterAvatar('nova-ai-chief')}</span>
            <div>
              <span class="nora-dock__eyebrow">${decisionText(guide.status)}</span>
              <strong class="nora-dock__name">Noras Wegweiser</strong>
            </div>
          </div>
          <div class="nora-dock__head-btns">
            <button type="button" class="nora-dock__head-btn" data-action="open-nova">Büro</button>
            <button type="button" class="nora-dock__icon-btn" data-action="toggle-nora-dock" aria-label="Nora minimieren" title="Minimieren">${icon('chevronDown', 14)}</button>
          </div>
        </header>

        <div class="nora-dock__body">
          <h3 class="nora-dock__title">${decisionText(guide.title)}</h3>
          <p class="nora-dock__text">${decisionText(guide.text)}</p>
          <div class="nora-dock__act-list">
            ${guide.actions
              .map(
                (a) => `<button
                  type="button"
                  class="btn ${a.primary ? 'btn--primary' : 'btn--secondary'} btn-soft--compact"
                  data-action="ticker-open"
                  data-kind="${esc(a.kind)}"
                  data-view="${esc(a.view || '')}"
                  data-modal="${esc(a.modal || '')}"
                  data-room="${esc(a.room || '')}"
                  data-floor="${esc(String(a.floor || 1))}"
                  data-bank-tab="${esc(a.bankTab || '')}"
                >${decisionText(a.label)}</button>`
              )
              .join('')}
          </div>
        </div>

        <footer class="nora-dock__subfoot">
          <button type="button" class="link u-text-xs" data-action="open-nova">Alle Aufträge &amp; Autopilot</button>
          <button type="button" class="link u-text-xs" data-action="start-tutorial">Führung (5 Stationen)</button>
        </footer>
      </div>
    </aside>
  `;
}

function renderCashFlowBars(vm, { compact = false } = {}) {
  return `
    <div class="cash-flow-bars ${compact ? 'cash-flow-bars--compact' : ''}">
      <div class="cash-flow-bars__row">
        <span class="cash-flow-bars__lbl">Zuflüsse</span>
        <span class="cash-flow-bars__track" aria-hidden="true">
          <span class="cash-flow-bars__fill cash-flow-bars__fill--in" style="width:${vm.inflowPct}%;"></span>
        </span>
        <strong class="cash-flow-bars__val txt-good num">+${formatEUR(vm.inflow)}</strong>
      </div>
      <div class="cash-flow-bars__row">
        <span class="cash-flow-bars__lbl">Abflüsse</span>
        <span class="cash-flow-bars__track" aria-hidden="true">
          <span class="cash-flow-bars__fill cash-flow-bars__fill--out" style="width:${vm.outflowPct}%;"></span>
        </span>
        <strong class="cash-flow-bars__val txt-bad num">-${formatEUR(vm.outflow)}</strong>
      </div>
    </div>
  `;
}

function renderKontorTreasuryCard(g, m) {
  const vm = computeCashVisualModel(g.cash, m.monthForecast);
  const statusText =
    vm.net >= 0
      ? `Deckung ${vm.coveragePct} %`
      : `Puffer ${String(vm.runwayMonths ?? 0).replace('.', ',')} Mon.`;
  return `
    <div class="ledger-treasury ${vm.healthTone === 'bad' ? 'is-alert' : ''}">
      <div class="ledger-treasury__top">
        <div>
          <span class="ledger-treasury__eyebrow">Firmenkasse</span>
          <strong class="ledger-treasury__cash num">${formatEUR(vm.cash)}</strong>
        </div>
        <span class="treasury-delta ${vm.net >= 0 ? 'is-pos' : 'is-neg'} num" title="Erwartete Kassenänderung beim nächsten Monatsabschluss">
          ${icon(vm.net >= 0 ? 'trendUp' : 'trendDown', 12)}
          <span>${vm.net > 0 ? '+' : ''}${formatEUR(vm.net)}/M.</span>
        </span>
      </div>
      <div class="ledger-treasury__meta">
        <span class="num">Monatsende: <strong class="${vm.projectedCash < 0 ? 'txt-bad' : ''}">${formatEUR(vm.projectedCash)}</strong></span>
        <span class="treasury-pill treasury-pill--${vm.healthTone}">${statusText}</span>
      </div>
      ${renderCashFlowBars(vm, { compact: true })}
      <div class="ledger-treasury__spark">
        ${renderCashForecastSVG(g.history, g.cash, vm.net, { compact: true, currentMonth: g.month })}
        <div class="ledger-treasury__foot">
          <span class="cash-legend">
            <span class="cash-legend__item"><i class="cash-legend__line cash-legend__line--actual" aria-hidden="true"></i>Verlauf</span>
            <span class="cash-legend__item"><i class="cash-legend__line cash-legend__line--proj ${vm.net >= 0 ? 'is-pos' : 'is-neg'}" aria-hidden="true"></i>Prognose</span>
          </span>
          <button type="button" class="ledger-treasury__link" data-action="open-view" data-view="costs">
            <span>Ausgaben</span>${icon('chevronRight', 12)}
          </button>
        </div>
      </div>
    </div>
  `;
}

const HQ_ROOM_IDS = new Set(['chef', 'scale', 'studio', 'lab', 'hype', 'people', 'cafe', 'impact', 'bank']);

function resolveActiveKontorRoom(g) {
  const unlocked = TOWER_ROOMS.filter((r) => !getRoomUnlockChapter(g, r.id));
  const current = unlocked.find((r) => r.id === ui.activeRoomId);
  if (current) return current;
  return unlocked.find((r) => r.id === 'lab') || unlocked.find((r) => r.id === 'hype') || unlocked[0] || TOWER_ROOMS[0];
}

function selectKontorRoom(roomId, { openMobile = true } = {}) {
  if (!ui.game || !HQ_ROOM_IDS.has(roomId)) return false;
  if (getRoomUnlockChapter(ui.game, roomId)) return false;
  const room = TOWER_ROOMS.find((r) => r.id === roomId);
  if (!room) return false;
  ui.activeRoomId = roomId;
  ui.elevatorFloor = room.floor || 1;
  ui.roomBubbleOverride = null;
  ui.hideBubble = false;
  ui.game.view = 'tower';
  if (openMobile) ui.mobileDockOpen = true;
  return true;
}

function renderDeskTraySection(g, m, labels) {
  const desk = ensureDeskState(g);
  if (!desk) return '';
  const showdown = getLaunchShowdownReadiness(g);
  const canTakeMore = desk.activeOrders.length < 2;
  const noAp = (g.actionsLeft || 0) < 1;

  const activeOrdersHtml = desk.activeOrders.length
    ? `<div class="desk-active-list" aria-label="Laufende Kundenaufträge">
        ${desk.activeOrders
          .map((ord) => {
            const pct = Math.min(100, Math.round(((ord.workDone || 0) / Math.max(1, ord.workNeeded)) * 100));
            const roomName = stripEmojis(labels.rooms[ord.roomId]?.name || ord.roomId).split('&')[0].trim();
            return `
              <article class="desk-active-ticket">
                <div class="desk-active-ticket__top">
                  <div>
                    <span class="desk-ticket__client">${esc(ord.client)} · ${esc(roomName)}</span>
                    <strong class="desk-ticket__title">${esc(ord.title)}</strong>
                  </div>
                  <div class="desk-active-ticket__meta num">
                    <span class="gw-badge ${ord.weeksLeft <= 2 ? 'gw-badge--bad' : 'gw-badge--accent'}">noch ${ord.weeksLeft} Wo.</span>
                    <strong class="txt-good">+${formatCompactEUR(ord.rewardCash)}</strong>
                  </div>
                </div>
                <div class="desk-progress-row">
                  <div class="desk-progress-track" aria-label="Fortschritt ${pct} Prozent">
                    <div class="desk-progress-fill" style="width:${pct}%;"></div>
                  </div>
                  <span class="desk-progress-pct num">${pct} %</span>
                  <button type="button" class="btn btn--primary btn-soft--compact" data-action="desk-work-order" data-id="${esc(ord.id)}" ${noAp ? 'disabled' : ''}>
                    Voranbringen (1 AP)
                  </button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>`
    : '';

  const offersHtml = desk.offers.length
    ? `<div class="desk-offers-grid" aria-label="Offene Anfragen auf dem Schreibtisch">
        ${desk.offers
          .map((off) => {
            const cantAfford = off.costCash > 0 && g.cash < off.costCash;
            const urgencyTone = off.urgency === 'Eilig' ? 'gw-badge--warn' : 'gw-badge--info';
            return `
              <article class="desk-offer-card">
                <div class="desk-offer-card__head">
                  <span class="desk-ticket__client">${esc(off.client)}</span>
                  <span class="gw-badge ${urgencyTone}">${esc(off.urgency)} · ${off.deadlineWeeks} Wo.</span>
                </div>
                <strong class="desk-ticket__title">${esc(off.title)}</strong>
                <div class="desk-offer-card__rewards num">
                  <span class="txt-good">+${formatCompactEUR(off.rewardCash)}</span>
                  <span>+${off.rewardCustomers} Kunden</span>
                  <span>+${off.rewardHype} Ruf</span>
                </div>
                <div class="u-text-xs txt-muted">${off.costCash > 0 ? `Vorleistung: -${formatCompactEUR(off.costCash)}` : 'Ohne Vorleistung'}</div>
                <div class="desk-offer-card__foot">
                  <button type="button" class="btn btn--secondary btn-soft--compact desk-offer-card__accept" data-action="desk-accept-order" data-id="${esc(off.id)}" ${!canTakeMore || cantAfford ? 'disabled' : ''}>Annehmen</button>
                  <button type="button" class="icon-btn" data-action="desk-dismiss-order" data-id="${esc(off.id)}" aria-label="Anfrage ablehnen" title="Ablehnen">${icon('close', 13)}</button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>`
    : `<p class="u-text-xs txt-muted u-m-0">Alle Anfragen dieses Monats bearbeitet. Neue Aufträge treffen im nächsten Monat ein.</p>`;

  return `
    <section class="desk-tray" aria-label="Schreibtisch-Ablage für Aufträge und Launches">
      <header class="desk-tray__head">
        <div class="desk-tray__title-wrap">
          <h3 class="desk-tray__title">${icon('briefcase', 15)}<span>Schreibtisch-Ablage</span></h3>
          <span class="gw-badge">${desk.activeOrders.length}/2 laufend · ${desk.completedCount || 0} geliefert</span>
        </div>
        <button
          type="button"
          class="btn ${showdown.ready ? 'btn--primary desk-launch-btn--ready' : 'btn--secondary'} btn-soft--compact"
          data-action="open-launch-showdown"
          ${!showdown.ready ? 'disabled' : ''}
          title="${showdown.ready ? `${showdown.label} starten (1 AP)` : `Entwickle im Labor (${showdown.progress}/${showdown.target}) für den nächsten Launch-Showdown`}"
        >
          ${icon('star', 13)}
          <span>${showdown.ready ? `${esc(showdown.label)} starten!` : `${esc(showdown.label)} (${showdown.progress}/${showdown.target})`}</span>
        </button>
      </header>
      ${activeOrdersHtml}
      ${offersHtml}
    </section>
  `;
}

const ROOM_LIVING_LINES = {
  lab: ['Build läuft sauber!', 'Neues Feature im Test.', 'Architektur steht.', 'Feinschliff läuft!'],
  hype: ['Kampagne zieht an!', 'Neue Leads im Postfach.', 'Starkes Echo im Kiez!', 'Reichweite steigt!'],
  people: ['Gute Stimmung im Team.', 'Onboarding sitzt!', 'Kurzer Team-Abgleich.', 'Bewerbungen gesichtet.'],
  cafe: ['Kunde sehr zufrieden!', 'Tolles Feedback gehört.', 'Kaffee wirkt Wunder.', 'Stammgast gewonnen!'],
  bank: ['Belege sind gebucht.', 'Steuerrücklage passt.', 'Kasse im Blick!', 'Liquidität gesichert.'],
  scale: ['Neuer Markt im Visier.', 'Kapazität geprüft.', 'Ausbau im Zeitplan.', 'Standort wächst!'],
  studio: ['Presse-Clip im Schnitt.', 'Auftritt sitzt perfekt.', 'Mikrofon läuft!', 'Starke Schlagzeile!'],
  chef: ['Kurs ist abgestimmt.', 'Zahlen im grünen Bereich.', 'Strategie greift!'],
  impact: ['Stromverbrauch gesenkt.', 'Nachhaltigkeit zahlt sich aus.', 'Grüne Bilanz top!']
};

function getEmployeesForRoom(roomId, g) {
  const emps = g.employees || [];
  if (emps.length === 0) return [];
  const scaleUnlocked = !getRoomUnlockChapter(g, 'scale');
  const cafeUnlocked = !getRoomUnlockChapter(g, 'cafe');
  const studioUnlocked = !getRoomUnlockChapter(g, 'studio');
  return emps.filter((emp, idx) => {
    let target = 'people';
    if (emp.role === 'dev' || emp.role === 'ai') target = 'lab';
    else if (emp.role === 'marketer') target = studioUnlocked && idx % 2 === 1 ? 'studio' : 'hype';
    else if (emp.role === 'sales') target = scaleUnlocked ? 'scale' : 'hype';
    else if (emp.role === 'support') target = cafeUnlocked ? 'cafe' : 'people';
    return target === roomId;
  });
}

function renderRoomStaffBadges(room, g) {
  const assigned = getEmployeesForRoom(room.id, g);
  const bubble = ui.roomBubbles?.[room.id];
  const desk = g.desk;
  const matchingOrder = (desk?.activeOrders || []).find((o) => o.roomId === room.id);
  const orderPct = matchingOrder ? Math.min(100, Math.round(((matchingOrder.workDone || 0) / Math.max(1, matchingOrder.workNeeded)) * 100)) : null;

  const bubbleHtml = bubble
    ? `<span class="room-live-bubble" aria-hidden="true">${esc(bubble)}</span>`
    : '';

  const orderHtml =
    orderPct !== null
      ? `<span class="room-order-pip" title="Auftrag in Arbeit: ${esc(matchingOrder.title)} (${orderPct} %)">
          <span class="room-order-pip__fill" style="width:${orderPct}%;"></span>
        </span>`
      : '';

  const staffHtml = assigned.length
    ? `<div class="room-staff-strip" aria-hidden="true">
        ${assigned
          .slice(0, 3)
          .map((emp) => {
            const moodCls = (emp.morale || 70) >= 70 ? 'is-good' : (emp.morale || 70) >= 45 ? 'is-warn' : 'is-bad';
            return `<span class="room-staff-pip" title="${esc(emp.name)} · Stufe ${emp.skill} · Laune ${emp.morale} %">
              <span class="room-staff-pip__av">${renderCharacterAvatar(emp.avatarSeed)}</span>
              <span class="room-staff-pip__name">${esc(emp.name.split(' ')[0])}</span>
              <i class="room-staff-pip__mood ${moodCls}"></i>
            </span>`;
          })
          .join('')}
        ${assigned.length > 3 ? `<span class="room-staff-more">+${assigned.length - 3}</span>` : ''}
      </div>`
    : '';

  return `${bubbleHtml}${orderHtml}${staffHtml}`;
}

function renderQuietMonthBanner(g) {
  const b = ui.lastQuietMonthBanner;
  if (!b || !g) return '';
  const signed = (v) => `${v > 0 ? '+' : ''}${formatEUR(v)}`;
  const custTxt =
    b.customersDelta !== 0
      ? ` · ${b.customersDelta > 0 ? '+' : ''}${formatNumber(b.customersDelta)} Kunden`
      : '';
  return `
    <div class="quiet-month-banner ${b.cashDelta < 0 ? 'is-neg' : 'is-pos'}" role="status" aria-live="polite">
      <div class="quiet-month-banner__body">
        <span class="quiet-month-banner__tag">${icon('ledger', 13)}<span>Monat ${b.month} abgeschlossen</span></span>
        <strong class="num ${b.cashDelta < 0 ? 'txt-bad' : 'txt-good'}">${signed(b.cashDelta)}</strong>
        <span class="quiet-month-banner__meta num">Kasse ${formatEUR(b.cashAfter)}${custTxt}</span>
      </div>
      <div class="quiet-month-banner__actions">
        <button type="button" class="btn-soft btn-soft--compact" data-action="open-modal" data-modal="month-report">Bericht</button>
        <button type="button" class="icon-btn" data-action="dismiss-quiet-month-banner" aria-label="Abschluss-Hinweis schließen">${icon('close', 14)}</button>
      </div>
    </div>
  `;
}

function renderKontorRoomDock(g, m, labels, activeRooms) {
  const room = resolveActiveKontorRoom(g);
  const roomTitle = stripEmojis(labels.rooms[room.id]?.name || room.name);
  const speaker = resolveRoomSpeaker(room, g, labels);
  const bubbleText = ui.roomBubbleOverride || speaker.defaultQuote;

  return `
    <aside class="kontor-action-dock ${ui.mobileDockOpen ? 'is-mobile-open' : ''}" id="kontor-action-dock" aria-label="Raum-Steuerung: ${esc(roomTitle)}">
      <div class="kontor-dock__sticky">
        <div class="kontor-dock__tabs" role="tablist" aria-label="Schnellwechsel der Abteilungen">
          ${activeRooms
            .map((r) => {
              const title = stripEmojis(labels.rooms[r.id]?.name || r.name);
              const shortTitle = title.split('&')[0].split('·')[0].trim().slice(0, 16);
              const isAct = r.id === room.id;
              return `<button type="button" role="tab" aria-selected="${isAct ? 'true' : 'false'}" class="kontor-dock__tab ${isAct ? 'is-active' : ''}" data-action="enter-room" data-room="${r.id}" data-floor="${r.floor}" title="${esc(title)}">${roomIcon(r.id, 13)}<span>${esc(shortTitle)}</span></button>`;
            })
            .join('')}
        </div>

        <header class="kontor-dock__hero">
          <img src="${room.image}" alt="" class="kontor-dock__hero-img kontor-photo-grade" style="object-position:${room.cropPos || '50% 50%'};" />
          <div class="kontor-dock__hero-overlay">
            <div class="kontor-dock__hero-title-row">
              <span class="kontor-dock__eyebrow">Etage ${room.floor} · Aktiv im Kontor</span>
              <button type="button" class="kontor-dock__mobile-close" data-action="close-mobile-dock" aria-label="Zur Gebäude-Bühne zurück">${icon('arrowLeft', 13)}<span>Bühne</span></button>
            </div>
            <h2 class="kontor-dock__title">${roomIcon(room.id, 17)}<span>${decisionText(roomTitle)}</span></h2>
          </div>
        </header>

        <div class="kontor-dock__speaker">
          <button type="button" class="kontor-dock__speaker-av" data-action="show-bubble" aria-expanded="${!ui.hideBubble}" aria-label="Hinweis von ${esc(speaker.name)}">${speaker.avatarHtml}</button>
          <div class="kontor-dock__speaker-copy">
            <div class="u-between">
              <strong class="u-text-xs">${esc(speaker.name)} <span class="txt-muted">· ${decisionText(speaker.role)}</span></strong>
              <button type="button" class="icon-btn" data-action="${ui.hideBubble ? 'show-bubble' : 'hide-bubble'}" aria-label="${ui.hideBubble ? 'Hinweis einblenden' : 'Hinweis einklappen'}">${icon(ui.hideBubble ? 'chevronDown' : 'close', 13)}</button>
            </div>
            ${ui.hideBubble ? '' : `<p class="kontor-dock__speaker-quote">${decisionText(bubbleText)}</p>`}
          </div>
        </div>

        <div class="kontor-dock__body">
          ${
            room.id === 'hype' && m.isCapacityOverloaded
              ? `<div class="gw-callout gw-callout--warn u-mb-2 u-text-xs"><strong>Kapazitäts-Engpass (${m.capacityLoadPct} % · ${formatNumber(g.customers)}/${formatNumber(m.supportCapacity)}):</strong> Neukunden werden gedrosselt. Stelle Personal im Team ein oder baue im Raum „Ausbau“ Kapazität zu.</div>`
              : ''
          }
          ${room.id === 'bank' ? renderBankAndTaxAndRealtySection(g, m) : `<div class="kontor-dock__stack">${renderOtherRoomColumns(room.id, g, m, labels)}</div>`}
        </div>
      </div>
    </aside>
  `;
}

function renderTowerOverview(g, m) {
  const activeRoom = resolveActiveKontorRoom(g);
  const elevatorTopByFloor = { 3: 48, 2: 204, 1: 360 };
  const elevTop = elevatorTopByFloor[activeRoom.floor || ui.elevatorFloor] || 204;
  const chapter = getCurrentStoryChapter(g, m);
  const targetRoomId = chapter.ready ? null : chapter.chapter?.jump?.view;
  const labels = getSectorLabels(g.ideaId);
  const legalBadge = formatLegalFormBadge(g);
  const forecast = m.monthForecast;
  const cashRunway = forecast.net < 0 ? Math.max(0, Math.floor(g.cash / -forecast.net)) : null;

  const activeRooms = [];
  const lockedRooms = [];
  for (const floorNum of [2, 1, 3]) {
    for (const room of TOWER_ROOMS.filter((r) => r.floor === floorNum)) {
      const unlockChapter = getRoomUnlockChapter(g, room.id);
      if (unlockChapter) lockedRooms.push({ room, unlockChapter });
      else activeRooms.push(room);
    }
  }
  const activeRows = [];
  const perRow = activeRooms.length === 4 ? 2 : 3;
  for (let i = 0; i < activeRooms.length; i += perRow) {
    activeRows.push(activeRooms.slice(i, i + perRow));
  }

  const questSummaryHtml = !chapter.doneAll && chapter.chapter
    ? `<div class="stage-quest-pill ${chapter.ready ? 'is-ready' : ''}">
        <span class="stage-quest-pill__tag">${icon('target', 13)}<span>Kap. ${chapter.chapter.chapter}/${chapter.total}</span></span>
        <span class="stage-quest-pill__text" title="${esc(stripEmojis(chapter.chapter.noraTip))}"><strong>${esc(stripEmojis(chapter.chapter.title))}</strong> · ${esc(stripEmojis(chapter.progressText))}</span>
        ${
          chapter.ready
            ? `<button type="button" class="btn btn--primary btn-soft--compact" data-action="claim-story-chapter" data-chapter="${chapter.chapter.id}">+${formatCompactEUR(chapter.chapter.reward.cash)} einlösen</button>`
            : `<button type="button" class="btn-soft btn-soft--compact" data-action="story-jump" data-chapter="${chapter.chapter.id}">Zum Ziel</button>`
        }
      </div>`
    : m.activeMilestone
      ? `<div class="stage-quest-pill">
          <span class="stage-quest-pill__tag">${icon('target', 13)}<span>Etappe</span></span>
          <span class="stage-quest-pill__text"><strong>${esc(stripEmojis(m.activeMilestone.title))}</strong></span>
          <button type="button" class="btn-soft btn-soft--compact" data-action="open-modal" data-modal="milestones">Ziele</button>
        </div>`
      : '';

  const flashHtml = g.engagement?.flashDeal
    ? `<div class="gw-callout gw-callout--warn u-between u-mb-2">
        <span class="u-text-xs"><strong>Gelegenheit:</strong> ${esc(stripEmojis(g.engagement.flashDeal.desc))}</span>
        <button type="button" class="btn btn--secondary btn-soft--compact" data-action="claim-flash-deal">Annehmen (-${formatCompactEUR(g.engagement.flashDeal.cost)})</button>
      </div>`
    : '';

  const activeHtml = activeRows
    .map((rowRooms) => `
      <div class="floor-row">
        <div class="rooms-grid-3" style="${perRow === 2 ? 'grid-template-columns:repeat(2,minmax(0,1fr));' : ''}">
          ${rowRooms
            .map((room) => {
              const isQuest = targetRoomId === room.id;
              const isSelected = activeRoom.id === room.id;
              const roomTitle = stripEmojis(labels.rooms[room.id]?.name || room.name);
              return `
                <button
                  type="button"
                  class="room-diorama-card ${isQuest ? 'quest-target' : ''} ${isSelected ? 'is-selected-room' : ''}"
                  data-action="enter-room"
                  data-room="${room.id}"
                  data-floor="${room.floor}"
                  aria-pressed="${isSelected ? 'true' : 'false'}"
                  aria-label="${esc(roomTitle)} im rechten Steuerpult öffnen"
                >
                  <img src="${room.image}" alt="${esc(roomTitle)}" width="320" height="162" class="room-card-img kontor-photo-grade" style="object-position:${room.cropPos || '50% 54%'};" />
                  <div class="room-card-sheen"></div>
                  <span class="room-nameplate">${roomIcon(room.id, 13)}<span>${esc(roomTitle)}</span></span>
                  ${isSelected ? '<span class="room-active-dot" title="Aktiver Raum im Steuerpult">Aktiv</span>' : ''}
                  ${isQuest ? `<span class="quest-pin" title="Empfohlener nächster Schritt">${icon('target', 14)}</span>` : ''}
                  ${renderRoomStaffBadges(room, g)}
                  <div class="room-card-footer">${renderRoomFooterHint(room, g, m, labels)}</div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `)
    .join('');

  const lockedHtml = lockedRooms.length
    ? `<div class="floor-expansion-strip" aria-label="Ausbau-Räume in Planung">
        <div class="floor-expansion-strip__head">
          <span>${icon('lock', 13)} Ausbau-Etage in Planung (${lockedRooms.length} weitere Abteilungen)</span>
          <span>Wächst automatisch mit deinen Kapiteln</span>
        </div>
        <div class="floor-expansion-grid">
          ${lockedRooms
            .map(({ room, unlockChapter }) => {
              const roomTitle = stripEmojis(labels.rooms[room.id]?.name || room.name);
              return `<div class="room-vacant room-vacant--compact" data-locked-room="${room.id}">
                ${roomIcon(room.id, 15)}
                <span><strong>${esc(roomTitle)}</strong><small>Ab Kapitel ${unlockChapter}</small></span>
              </div>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="kontor-split-cockpit">
        <main class="kontor-stage-col" aria-label="Kontor-Bühne und Aufträge">
          ${renderQuietMonthBanner(g)}

          <div class="stage-command-strip">
            ${questSummaryHtml}
            <div class="stage-kpi-bar" role="region" aria-label="Kernkennzahlen">
              ${
                g.isRealEstateStartup
                  ? `<button type="button" class="stage-kpi-chip" data-action="open-immo-hub">${icon('portfolio', 13)}<span>Bestand: <strong>${m.pf.buildingCount} Obj. (${m.pf.totalUnits} WE)</strong></span></button>`
                  : `<span class="stage-kpi-chip">${icon('team', 13)}<span>${esc(labels.customerNoun)}: <strong class="num">${formatNumber(g.customers)}</strong></span></span>`
              }
              <span class="stage-kpi-chip">${icon('wrench', 13)}<span>${esc(labels.productNoun)}: <strong>St. ${g.productLevel}</strong></span></span>
              <span class="stage-kpi-chip">${icon('megaphone', 13)}<span>Ruf: <strong class="num">${Math.round(g.hype)}</strong></span></span>
              <span class="stage-kpi-chip">${icon('leaf', 13)}<span>Gemeinwohl: <strong class="txt-good num">${m.impactMultiplier.toFixed(2)}x</strong></span></span>
              <button type="button" class="stage-kpi-chip stage-kpi-chip--btn ${ui.ledgerExpanded ? 'is-active' : ''}" data-action="toggle-ledger-panel" aria-expanded="${ui.ledgerExpanded ? 'true' : 'false'}">
                ${icon('ledger', 13)}<span>Hauptbuch (${legalBadge || 'Start'})</span>${icon('chevronDown', 12)}
              </button>
              <button type="button" class="stage-kpi-chip stage-kpi-chip--btn" data-action="open-modal" data-modal="strategy">${icon('strategy', 13)}<span>Strategie</span></button>
              <button type="button" class="stage-kpi-chip stage-kpi-chip--btn" data-action="open-modal" data-modal="rivals">${icon('rivals', 13)}<span>Rivalen</span></button>
              <button type="button" class="stage-kpi-chip stage-kpi-chip--btn" data-action="open-modal" data-modal="legal-tax">${icon('tax', 13)}<span>Steuern ${(m.effectiveTaxRate * 100).toFixed(0)} %</span></button>
              ${g.monthReport?.hasCompany ? `<button type="button" class="stage-kpi-chip stage-kpi-chip--btn" data-action="open-modal" data-modal="month-report">${icon('book', 13)}<span>Bericht M.${g.monthReport.lastMonth}</span></button>` : ''}
            </div>
          </div>

          ${
            ui.ledgerExpanded
              ? `<section class="stage-ledger-drawer" aria-label="Hauptbuch und Kassenprognose">
                  <div class="stage-ledger-drawer__grid">
                    ${renderKontorTreasuryCard(g, m)}
                    <div class="ledger-sheet">
                      <div class="ledger-sheet__head">
                        <span>Unternehmenszahlen</span>
                        <span>${legalBadge ? esc(legalBadge) : 'Gründung'}</span>
                      </div>
                      ${cashRunway != null ? `<div class="ledger-row"><span class="ledger-row__lbl">${icon('cash', 14)}<span>Kassen-Reichweite</span></span><span class="ledger-row__val">${cashRunway} Mon.</span></div>` : ''}
                      <div class="ledger-row"><span class="ledger-row__lbl">${icon('trendUp', 14)}<span>Erwartete Zuflüsse</span></span><span class="ledger-row__val txt-good">+${formatEUR(forecast.inflow)}</span></div>
                      <button type="button" class="ledger-row" data-action="open-view" data-view="costs"><span class="ledger-row__lbl">${icon('ledger', 14)}<span>Erwartete Abflüsse</span></span><span class="ledger-row__val txt-bad">-${formatEUR(forecast.outflow)}</span></button>
                      <div class="ledger-row ${m.deskOvercrowded ? 'is-alert' : ''}"><span class="ledger-row__lbl">${icon('briefcase', 14)}<span>Plätze (${m.usedDesks}/${m.hq.maxDesks})</span></span><span class="ledger-row__val">${m.teamCount} (${m.avgMorale} %)</span></div>
                      <button type="button" class="ledger-row" data-action="open-view" data-view="privatelife"><span class="ledger-row__lbl">${icon('life', 14)}<span>Privatvermögen</span></span><span class="ledger-row__val">${formatEUR(g.privateLife.savings)}</span></button>
                    </div>
                  </div>
                </section>`
              : ''
          }

          ${flashHtml}
          ${renderSectorOpsCard(g)}

          <section class="building-exterior" aria-label="Unternehmenszentrale">
            <div class="building-roof">
              <span class="roof-location-badge" title="Standortkosten inkl. Betriebskosten (${formatEUR(m.hqRent)} Miete + ${formatEUR(m.hqOperatingCost)} Betrieb)">
                ${icon('hq', 14)}
                <span>${esc(stripEmojis(m.hq.name))} · ${g.realEstate.hqOwned ? `Eigentum (${formatEUR(m.hqOperatingCost)}/M.)` : `${formatEUR(m.hqRent + m.hqOperatingCost)}/M.`}</span>
              </span>
              <div class="kontor-company-sign">${esc(g.companyName)}</div>
              <span class="roof-location-badge ${!g.isRealEstateStartup && g.customers > m.supportCapacity ? 'roof-location-badge--warn' : ''}">
                ${icon(g.isRealEstateStartup || m.netRealEstateEquity > 0 ? 'tax' : 'team', 14)}
                <span>${m.hasGewStExemption ? '0 % GewSt' : `Hebesatz ${m.hq.gewerbesteuerHebesatz} %`} · ${g.isRealEstateStartup || m.netRealEstateEquity > 0 ? `Immo-EK ${formatCompactEUR(m.netRealEstateEquity)}` : `${formatNumber(g.customers)}/${formatNumber(m.supportCapacity)} Kap.`}</span>
              </span>
            </div>

            <div class="building-body">
              <div class="elevator-shaft" aria-hidden="true">
                <div class="elevator-cable"></div>
                <div class="elevator-cabin" style="top:${elevTop}px;"></div>
              </div>
              <div class="floors-stack">
                ${activeHtml}
                ${lockedHtml}
              </div>
            </div>
          </section>

          ${renderDeskTraySection(g, m, labels)}
        </main>

        ${renderKontorRoomDock(g, m, labels, activeRooms)}
      </div>
    </div>
  `;
}

// ==================== 5. PRIVATLEBEN-ZENTRUM (WOHNEN, BEZIEHUNG, AUTO, FAMILIE) ====================
function renderPrivateLifeView(g, m) {
  const life = g.privateLife;
  const priv = m.priv;
  const lc = g.lifecycle;
  const isLc = Boolean(lc?.enabled);
  const hasBigCo = !isLc || Boolean(lc.hasBigCompany);
  const ageYears = isLc ? getAgeYears(lc.ageMonths) : 28;
  const relObj = RELATIONSHIP_STAGES[life.relationshipStage] || RELATIONSHIP_STAGES[0];
  const nextRel = RELATIONSHIP_STAGES[life.relationshipStage + 1] || null;
  const homesToShow = PRIVATE_HOMES.filter((h) => !h.lifecycleOnly || isLc);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">Privatleben &amp; Vermögensaufbau</h2>
            <span class="u-text-sm txt-muted">
              ${isLc ? `${esc(formatAgeLabel(lc.ageMonths))} · ` : ''}${esc(stripEmojis(relObj.label))} · ${life.children} Kind(er) · Zufriedenheit <strong>${life.happiness} %</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>${hasBigCo ? 'Zentrale' : 'Übersicht'}</span></button>
        </div>

        ${renderClayDioramaBanner({
          imgSrc:
            life.homeId === 'parents-home'
              ? './assets/scene_kontor_youth.svg'
              : life.homeId === 'student-dorm' || life.homeId === 'wg'
                ? './assets/scene_kontor_youth.svg'
                : './assets/scene_kontor_home.svg',
          badgeLeft: stripEmojis(priv.home.name),
          title: 'Zuhause, Familie & privates Vermögen',
          subtitle: `${stripEmojis(relObj.label)} · ${life.children} Kind(er) · Zufriedenheit ${life.happiness} %`,
          seasonLabel: stripEmojis(getSeasonTheme(g.month).label),
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        ${(() => {
          const d = ensurePrivateDeep(g);
          const tab = ui.privTab || 'home';
          return `<div class="priv-tabs">
            <button type="button" class="seg-btn ${tab === 'home' ? 'active' : ''}" data-action="priv-tab" data-tab="home">${icon('home', 14)}<span>Haushalt</span></button>
            <button type="button" class="seg-btn ${tab === 'family' ? 'active' : ''}" data-action="priv-tab" data-tab="family">${icon('heart', 14)}<span>Familie &amp; Tiere</span></button>
            <button type="button" class="seg-btn ${tab === 'lifestyle' ? 'active' : ''}" data-action="priv-tab" data-tab="lifestyle">${icon('ap', 14)}<span>Alltag &amp; Reisen</span></button>
            <button type="button" class="seg-btn ${tab === 'wealth' ? 'active' : ''}" data-action="priv-tab" data-tab="wealth">${icon('cash', 14)}<span>Vorsorge &amp; Besitz</span></button>
            <button type="button" class="seg-btn ${tab === 'bitlife' ? 'active' : ''}" data-action="priv-tab" data-tab="bitlife">${icon('world', 14)}<span>Wohnsitz &amp; Abschlüsse</span></button>
            <span class="gw-badge ${d.stress >= 75 ? 'gw-badge--bad' : ''}" title="Privates Belastungsniveau (unter 70 % halten)">Belastung: ${Math.round(d.stress)} %</span>
          </div>`;
        })()}
        ${ui.privTab && ui.privTab !== 'home' ? renderPrivateDeepSubTab(g, ui.privTab) : `
        ${renderPrivateHomeExtras(g)}
        <div class="room-columns">
          <div class="u-stack-md">
            <div class="white-panel">
              <h3>Private Monatsbilanz &amp; Rücklagen</h3>
              <div class="stat-line"><span>Privates Bankguthaben</span><strong class="u-text-md txt-accent">${formatEUR(life.savings)}</strong></div>
              ${priv.depotTotal > 0 ? `<div class="stat-line"><span>NeoDepot (ETF, Aktien &amp; Tagesgeld)</span><strong class="txt-accent">${formatEUR(priv.depotTotal)}</strong></div>` : ''}
              <div class="stat-line"><span>Privates Gesamtvermögen (inkl. Immobilien)</span><strong>${formatEUR(priv.privateNetWorth)}</strong></div>
              ${priv.netEarnedIncome > 0 || !isLc ? `<div class="stat-line"><span>Netto-Erwerbseinkommen (Abgaben ${(priv.personalTaxAndSocialRate * 100).toFixed(0)} %)</span><strong class="txt-good">+${formatEUR(priv.netEarnedIncome)}</strong></div>` : ''}
              ${priv.onlinePassiveIncome > 0 ? `<div class="stat-line"><span>Online-Einnahmen (ClipStrom &amp; Shop)</span><strong class="txt-good">+${formatEUR(priv.onlinePassiveIncome)}</strong></div>` : ''}
              ${priv.allowanceIncome > 0 ? `<div class="stat-line"><span>Taschengeld</span><strong class="txt-good">+${formatEUR(priv.allowanceIncome)}</strong></div>` : ''}
              ${priv.sideJobIncome > 0 ? `<div class="stat-line"><span>Nebenverdienst</span><strong class="txt-good">+${formatEUR(priv.sideJobIncome)}</strong></div>` : ''}
              ${priv.youthStartupProfit !== 0 ? `<div class="stat-line"><span>Jugend-Projekt Ergebnis</span><strong class="${priv.youthStartupProfit >= 0 ? 'txt-good' : 'txt-bad'}">${priv.youthStartupProfit >= 0 ? '+' : ''}${formatEUR(priv.youthStartupProfit)}</strong></div>` : ''}
              ${priv.educationIncome > 0 ? `<div class="stat-line"><span>Ausbildungsvergütung / BAföG</span><strong class="txt-good">+${formatEUR(priv.educationIncome)}</strong></div>` : ''}
              ${priv.scholarshipIncome > 0 ? `<div class="stat-line"><span>Stipendium</span><strong class="txt-good">+${formatEUR(priv.scholarshipIncome)}</strong></div>` : ''}
              ${priv.pensionIncome > 0 ? `<div class="stat-line"><span>Alters- &amp; Stiftungsrente</span><strong class="txt-good">+${formatEUR(priv.pensionIncome)}</strong></div>` : ''}
              ${priv.kindergeld > 0 ? `<div class="stat-line"><span>Kindergeld (${life.children}×)</span><strong class="txt-good">+${formatEUR(priv.kindergeld)}</strong></div>` : ''}
              ${priv.householdInflow > 0 ? `<div class="stat-line"><span>Haushaltsbeiträge und Ersparnisse</span><strong class="txt-good">+${formatEUR(priv.householdInflow)}</strong></div>` : ''}
              ${priv.zuschuss > 0 ? `<div class="stat-line"><span>${lex('gruendungszuschuss', 'Gründungszuschuss')} (${g.job.gruendungszuschussMonthsLeft} Mon.)</span><strong class="txt-good">+1.500 €</strong></div>` : ''}
              <div class="stat-line"><span>Wohnen (${esc(stripEmojis(priv.home.name))})</span><strong class="txt-bad">-${formatEUR(priv.housingOutflow)}</strong></div>
              <div class="stat-line"><span>Mobilität (${esc(stripEmojis(priv.car.name))})</span><strong class="txt-bad">-${formatEUR(priv.carPrivateOutflow)}</strong></div>
              <div class="stat-line"><span>Lebenshaltung, Gesundheit &amp; Familie</span><strong class="txt-bad">-${formatEUR(priv.familyAndLiving)}</strong></div>
              ${priv.householdExtras > 0 ? `<div class="stat-line"><span>Routinen, Tiere und Versicherungen</span><strong class="txt-bad">-${formatEUR(priv.householdExtras)}</strong></div>` : ''}
              ${priv.etfMonthly > 0 ? `<div class="stat-line"><span>ETF-Sparplan bei ausreichendem Guthaben</span><strong>-${formatEUR(priv.etfMonthly)}</strong></div>` : ''}
              <div class="stat-line"><span><strong>Privater Monatssaldo vor Sparplan</strong></span><strong class="${priv.monthlySavingsDelta >= 0 ? 'txt-good' : 'txt-bad'}">${priv.monthlySavingsDelta > 0 ? '+' : ''}${formatEUR(priv.monthlySavingsDelta)}</strong></div>
              ${priv.monthlySavingsDelta < priv.etfMonthly ? `<div class="stat-line"><span>Reichweite des Ersparten</span><strong>${m.privateRunwayMonths} Mon.</strong></div>` : ''}
              ${m.privateRunwayMonths < 3 ? `<p class="gw-callout gw-callout--warn u-text-sm" role="status">Die private Reserve reicht weniger als drei Monate.${m.privateTopUp > 0 ? ` Die Firma müsste im nächsten Monat ${formatEUR(m.privateTopUp)} zuschießen.` : ''}</p>` : ''}

              ${
                hasBigCo
                  ? `
              <div class="gw-card gw-card--sunk u-mt-3 u-stack-sm">
                <strong class="u-text-sm">Geschäftsführer-Gehalt aus ${esc(g.companyName)} (als Betriebsausgabe absetzbar)</strong>
                <div class="slider-control-row">
                  <span>Brutto: <strong id="lbl-ceo-sal">${formatEUR(life.ceoGrossSalary)}</strong>/Mon.</span>
                  <input id="rng-ceo-salary" type="range" min="0" max="15000" step="50" value="${life.ceoGrossSalary}" aria-label="Geschäftsführergehalt" />
                  <button type="button" class="btn-soft" data-action="apply-ceo-salary">Übernehmen</button>
                </div>
                <div class="u-row-tight">
                  <button type="button" class="btn-soft u-text-xs" data-action="pay-dividend" data-amt="10000" ${g.cash < 20000 ? 'disabled' : ''}>10.000 € Gewinnausschüttung</button>
                  <button type="button" class="btn-soft u-text-xs" data-action="pay-dividend" data-amt="50000" ${g.cash < 60000 ? 'disabled' : ''}>50.000 € Gewinnausschüttung</button>
                </div>
              </div>`
                  : ''
              }
            </div>

            <div class="white-panel">
              <h3>Partnerschaft, Ehe &amp; Familie</h3>
              <div class="stat-line"><span>Beziehungsstand</span><strong>${esc(stripEmojis(relObj.label))}</strong></div>
              <div class="stat-line"><span>Harmonie</span><strong>${life.relationshipHarmony} %</strong></div>
              <div class="stat-line"><span>Kinder im Haushalt</span><strong>${life.children}</strong></div>
              <p class="u-text-xs txt-muted u-mt-2 u-mb-2">
                Ein gemeinsamer Haushalt senkt deine Wohnkosten um 30 %. Nach der Eheschließung greift das <strong>Ehegattensplitting</strong> (-5,5 % Einkommensteuer).
              </p>
              <div class="u-row">
                <button type="button" class="btn-soft u-text-xs" data-action="rel-act" data-type="quality-time">
                  Gemeinsame Zeit (-${isLc && ageYears < 18 ? 25 : life.relationshipStage >= 2 ? 350 : 120} €)
                </button>
                ${
                  nextRel
                    ? `<button type="button" class="btn-soft u-text-xs" data-action="rel-act" data-type="next-stage">
                        Nächster Schritt: ${esc(stripEmojis(nextRel.label).split(' ')[0])}
                      </button>`
                    : ''
                }
                <button type="button" class="btn-soft u-text-xs" data-action="rel-act" data-type="have-child" ${life.relationshipStage < 2 || (isLc && ageYears < 20) ? 'disabled' : ''}>
                  Familienzuwachs planen ${isLc && ageYears < 20 ? '(ab 20)' : ''}
                </button>
              </div>
            </div>
          </div>

          <div class="u-stack-md">
            <div class="white-panel">
              <h3>Wohnsitz (Miete oder Eigentum)</h3>
              <div class="u-stack-xs">
                ${homesToShow.map((h) => {
                  const isCurr = life.homeId === h.id;
                  const ekNeed = h.purchasePrice ? Math.round(h.purchasePrice * 0.2) : 0;
                  const lockedAge = isLc && ageYears < 18 && h.id !== 'parents-home';
                  const rentShown = h.id === 'parents-home' ? (ageYears < 18 ? 0 : 180) : h.monthlyRent;
                  return `
                    <div class="gw-card gw-card--sunk u-stack-xs ${isCurr ? 'gw-card--selected' : ''}">
                      <div class="u-between">
                        <strong class="u-text-sm">${esc(stripEmojis(h.name))}</strong>
                        <span class="u-text-xs txt-muted">bis ${h.maxFamilySize} Pers.</span>
                      </div>
                      <div class="u-text-xs txt-body">${esc(stripEmojis(h.desc))}</div>
                      <div class="u-row-tight">
                        <button type="button" class="btn-soft u-text-xs" data-action="priv-home" data-id="${h.id}" data-buy="false" ${(isCurr && !life.homeOwned) || lockedAge ? 'disabled' : ''}>
                          ${isCurr && !life.homeOwned ? 'Aktueller Wohnsitz' : lockedAge ? 'Auszug ab 18 J.' : `Mieten (${formatEUR(rentShown)}/Mon.)`}
                        </button>
                        ${
                          h.purchasePrice
                            ? `<button type="button" class="btn-soft u-text-xs" data-action="priv-home" data-id="${h.id}" data-buy="true" ${(isCurr && life.homeOwned) || life.savings < ekNeed || lockedAge ? 'disabled' : ''}>
                                ${isCurr && life.homeOwned ? 'Im Eigentum' : `Erwerben (ab ${formatCompactEUR(ekNeed)} EK)`}
                              </button>`
                            : ''
                        }
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="white-panel">
              <h3>Mobilität (inkl. ${lex('dienstwagen', '0,25-%-E-Dienstwagen')})</h3>
              <div class="u-stack-xs">
                ${PRIVATE_CARS.map((c) => {
                  const isCurr = life.carId === c.id;
                  const lockedCar = isLc && c.id !== 'bike' && (ageYears < 18 || !lc.hasDriversLicense);
                  return `
                    <button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs ${isCurr ? 'gw-card--selected' : ''}" data-action="priv-car" data-id="${c.id}" ${lockedCar ? 'disabled' : ''}>
                      <div class="u-between u-w-full">
                        <strong class="u-text-sm">${esc(stripEmojis(c.name))}</strong>
                        <span class="u-fw-800 txt-bad num">-${isLc && ageYears < 18 && c.id === 'bike' ? 0 : c.monthlyCost} € privat/Mon.</span>
                      </div>
                      <div class="u-text-xs txt-body">${lockedCar ? 'Voraussetzung: 18 Jahre und Führerschein.' : esc(stripEmojis(c.desc))}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
        `}
      </div>
    </div>
  `;
}

function renderPrivateHomeExtras(g) {
  const d = ensurePrivateDeep(g);
  const bud = computeHouseholdBudget(g);
  return `<div class="room-columns u-mb-3">
    <div class="white-panel">
      <h3 class="u-mt-0">Haushaltsbudget &amp; Lebensstandard</h3>
      <div class="u-row u-text-xs u-mb-2">
        <span>Zuflüsse (Partner/Kindergeld/PV): <strong class="txt-good num">+${formatEUR(bud.income)}/M.</strong></span>
        <span>Ausgaben (Alltag/Kinder/Tiere/Sparplan): <strong class="txt-bad num">-${formatEUR(bud.expenses)}/M.</strong></span>
      </div>
      <div class="u-grid-2">
        ${LIFESTYLES.map((ls) => `<button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs ${d.lifestyle === ls.id ? 'gw-card--selected' : ''}" data-action="priv-deep" data-op="set-lifestyle" data-arg="${ls.id}">
          <strong class="u-text-xs">${esc(stripEmojis(ls.name))} (${ls.cost} €/M.)</strong>
          <span class="u-text-xs txt-muted">${esc(stripEmojis(ls.desc))}</span>
        </button>`).join('')}
      </div>
    </div>
    <div class="white-panel">
      <h3 class="u-mt-0">Wohnungs-Ausstattung (${d.homeUpgrades.length}/${HOME_UPGRADES.length})</h3>
      <div class="u-grid-2">
        ${HOME_UPGRADES.map((u) => {
          const has = d.homeUpgrades.includes(u.id);
          return `<button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs ${has ? 'gw-card--selected' : ''}" data-action="priv-deep" data-op="buy-home-upgrade" data-arg="${u.id}" ${has ? 'disabled' : ''}>
            <strong class="u-text-xs">${esc(stripEmojis(u.name))} ${has ? '(Vorhanden)' : `(-${formatCompactEUR(u.cost)})`}</strong>
            <span class="u-text-xs txt-muted">${esc(stripEmojis(u.desc))}</span>
          </button>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function renderPrivateDeepSubTab(g, tab) {
  const d = ensurePrivateDeep(g);
  const life = g.privateLife;
  const m = computeMetrics(g);
  if (tab === 'family') {
    return `<div class="room-columns">
      <div class="white-panel">
        <h3 class="u-mt-0">Partnerschaft &amp; Zusammenleben</h3>
        ${d.partner
          ? `<div class="gw-card gw-card--sunk u-mb-2 u-stack-xs">
              <div><strong>${esc(d.partner.name)}</strong> · ${esc(d.partner.job)} (${esc(d.partner.trait)})</div>
              <div class="u-text-xs txt-muted">Haushaltsbeitrag ab gemeinsamem Wohnsitz: <strong>+${formatEUR(d.partner.income)}/Mon.</strong></div>
              <div class="u-row u-text-xs">
                <span>Verbundenheit: <strong>${Math.round(d.partner.closeness)} %</strong></span>
                <span>Vertrauen: <strong>${Math.round(d.partner.trust)} %</strong></span>
                <span>Güterstand: <strong>${d.prenup ? 'Ehevertrag' : 'Zugewinngemeinschaft'}</strong></span>
              </div>
            </div>
            <div class="u-row-tight">
              <button type="button" class="btn btn--primary u-text-xs" data-action="priv-deep" data-op="quality-time" ${d.lastQualityMonth === g.month ? 'disabled' : ''}>Gemeinsamer Abend (0 €)</button>
              <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="talk-partner">Gespräch führen (+8 Verbundenheit)</button>
              <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="edu-partner">Weiterbildung Partner (-1.500 € · +600 €/M.)</button>
              <button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="toggle-prenup">${d.prenup ? 'Zugewinngemeinschaft wählen' : 'Ehevertrag aufsetzen'}</button>
            </div>`
          : `<p class="u-text-sm txt-muted">Beginne im Reiter „Haushalt“ eine Beziehung, um gemeinsam zu wirtschaften.</p>`}

        <h3 class="u-mt-4 u-mb-2">Kinderförderung (prägt die Folgegeneration)</h3>
        <div class="u-text-xs u-mb-2">Anlagen: Wissen <strong>${d.childStats.head}</strong> · Soziales <strong>${d.childStats.heart}</strong> · Tatkraft <strong>${d.childStats.maker}</strong></div>
        <div class="u-row-tight u-mb-2">
          ${PARENTING_STYLES.map((ps) => `<button type="button" class="btn-soft u-text-xs ${d.parentingStyle === ps.id ? 'is-selected' : ''}" data-action="priv-deep" data-op="set-parenting" data-arg="${ps.id}" title="${esc(stripEmojis(ps.bonus))}">${esc(stripEmojis(ps.name))}</button>`).join('')}
        </div>
        <div class="u-row-tight">
          <button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="foster-child" data-arg="sport_club" ${life.children < 1 ? 'disabled' : ''}>Sportverein (-120 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="foster-child" data-arg="music_school" ${life.children < 1 ? 'disabled' : ''}>Musikschule (-180 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="foster-child" data-arg="coding_camp" ${life.children < 1 ? 'disabled' : ''}>Technik-Kurs (-280 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="foster-child" data-arg="exchange_year" ${life.children < 1 ? 'disabled' : ''}>Schüleraustausch (-1.200 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="play-child" ${life.children < 1 ? 'disabled' : ''}>Zeit widmen (0 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="edu-child" ${life.children < 1 ? 'disabled' : ''}>Bildungspaket (-800 €)</button>
        </div>
        ${(() => {
          const roster = ensureChildrenRoster(g);
          if (!roster.length) return '';
          return `<div class="u-mt-3 u-stack-xs">
            <div class="u-text-xs u-fw-800">Nachfolge durch eigene Kinder (Übergabe ab 14 Jahren möglich):</div>
            ${roster.map((ch) => {
              const yrs = Math.floor((ch.ageMonths || 0) / 12);
              const canPlay = yrs >= 14;
              return `<div class="gw-card gw-card--sunk u-between u-text-xs">
                <div><strong>${esc(ch.name)}</strong> · ${yrs} Jahre</div>
                <button type="button" class="btn-soft u-text-xs ${canPlay ? 'is-selected' : ''}" data-action="play-as-child" data-child="${esc(ch.id)}" ${canPlay ? '' : 'disabled'}>${canPlay ? `Als ${esc(ch.name)} weiterspielen` : `Ab 14 J. (noch ${14 - yrs} J.)`}</button>
              </div>`;
            }).join('')}
          </div>`;
        })()}

        ${(() => {
          const pl = g.parentLegacy;
          if (!pl) return '';
          const p1 = pl.parent1;
          const p2 = pl.parent2;
          return `<div class="gw-callout gw-callout--warn u-mt-3 u-stack-xs">
            <strong class="u-text-sm">Elternhaus &amp; gebundenes Familienerbe</strong>
            <div class="u-text-xs">
              <div>${esc(p1.name)}: <strong>${p1.alive ? `Lebend (${p1.ageYears} J. · Gesundheit ${p1.health} %)` : 'Verstorben'}</strong></div>
              ${p2 ? `<div>${esc(p2.name)}: <strong>${p2.alive ? `Lebend (${p2.ageYears} J. · Gesundheit ${p2.health} %)` : 'Verstorben'}</strong></div>` : ''}
              <div class="u-mt-1">${pl.estateTransferred
                ? `<strong class="txt-good">Nachlass übertragen (+${formatCompactEUR(pl.transferredNet || 0)} netto).</strong>`
                : `Gebundenes Vermögen: <strong>${formatCompactEUR(pl.estateGross || 0)}</strong> (Übergang nach dem Ableben beider Elternteile).`}</div>
            </div>
            ${!pl.estateTransferred && (p1.alive || p2?.alive) ? `<div><button type="button" class="btn-soft u-text-xs" data-action="request-parent-allowance">Eltern um Unterstützung bitten (1× jährlich)</button></div>` : ''}
          </div>`;
        })()}

        <h3 class="u-mt-4 u-mb-2">Familienreisen, Fortbildung &amp; ältere Generation</h3>
        <div class="u-row-tight u-mb-2">
          <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="family-vacation">Familienreise (-1.400 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="edu-self">Eigene Fortbildung (-1.200 € · +4 Wissen)</button>
        </div>
        ${(() => {
          const prevGen = ui.dynasty?.familyTree?.length ? ui.dynasty.familyTree[ui.dynasty.familyTree.length - 1] : null;
          const prevLabel = prevGen ? `${prevGen.founderName} (Gen. ${prevGen.generation})` : 'Elterngeneration';
          const ge = ensureGlobalEmpire(g);
          return `<div class="gw-card gw-card--sunk u-stack-xs">
            <strong class="u-text-xs">Vorherige Generation: ${esc(prevLabel)}</strong>
            <div class="u-row-tight">
              <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="visit-prev-gen">Besuchen (0 €)</button>
              <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="advice-prev-gen">Rat einholen (+2 Wissen)</button>
              <button type="button" class="btn-soft u-text-xs" data-action="family-act" data-op="trip-prev-gen">Gemeinsame Reise (-900 €)</button>
            </div>
            ${ge.familyLog.length ? `<div class="u-text-xs txt-muted">${ge.familyLog.slice(0, 3).map((l) => `<div>Mon. ${l.month}: ${esc(stripEmojis(l.text))}</div>`).join('')}</div>` : ''}
          </div>`;
        })()}
      </div>

      <div class="white-panel">
        <h3 class="u-mt-0">Haustiere (${d.pets.length}/${PETS.length})</h3>
        <div class="u-stack-xs">
          ${PETS.map((pet) => {
            const has = d.pets.includes(pet.id);
            return `<div class="gw-card gw-card--sunk u-between ${has ? 'gw-card--selected' : ''}">
              <div>
                <strong class="u-text-sm">${esc(stripEmojis(pet.name))}</strong>
                <span class="u-text-xs txt-muted">(${pet.monthlyCost} €/M. · ${pet.stress} Belastung)</span>
                <div class="u-text-xs txt-muted">${esc(stripEmojis(pet.desc))}</div>
              </div>
              ${has ? '<span class="perk-owned-badge">Im Haushalt</span>' : `<button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="adopt-pet" data-arg="${pet.id}">Aufnehmen (-${formatEUR(pet.buyCost)})</button>`}
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
  }

  if (tab === 'lifestyle') {
    return `<div class="room-columns">
      <div class="white-panel">
        <h3 class="u-mt-0">Feste Gewohnheiten &amp; Erholung</h3>
        <div class="u-grid-2 u-mb-3">
          ${ROUTINES.map((r) => {
            const on = d.routines.includes(r.id);
            return `<button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs ${on ? 'gw-card--selected' : ''}" data-action="priv-deep" data-op="toggle-routine" data-arg="${r.id}">
              <strong class="u-text-xs">${esc(stripEmojis(r.name))}${on ? ' (Aktiv)' : ''}</strong>
              <span class="u-text-xs txt-muted">${r.cost ? `-${r.cost} €/M.` : 'Kostenfrei'} · ${r.stress} Belastung · +${r.health} Gesundheit</span>
            </button>`;
          }).join('')}
        </div>

        <h3 class="u-mb-2">Ausgleich &amp; Hobbys (ab Stufe 3 mit Dauerbonus)</h3>
        <div class="u-grid-2">
          ${HOBBIES.map((h) => {
            const lv = d.hobbies[h.id] || 0;
            return `<button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs" data-action="priv-deep" data-op="practice-hobby" data-arg="${h.id}" ${lv >= 10 ? 'disabled' : ''}>
              <strong class="u-text-xs">${esc(stripEmojis(h.name))} (Stufe ${lv}/10)</strong>
              <span class="u-text-xs txt-muted">-${h.cost} € · ${esc(stripEmojis(h.bonusText))}</span>
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="white-panel">
        <h3 class="u-mt-0">Reisen &amp; Auszeiten</h3>
        <div class="u-stack-xs u-mb-3">
          ${VACATIONS.map((v) => `<button type="button" class="gw-card gw-card--sunk gw-card--interactive u-between" data-action="priv-deep" data-op="take-vacation" data-arg="${v.id}">
            <span class="u-text-xs"><strong>${esc(stripEmojis(v.name))}</strong>${d.vacationsTaken.includes(v.id) ? ' (Bereits bereist)' : ''} · <span class="txt-muted">${v.stress} Belastung, +${v.happy} Zufriedenheit</span></span>
            <strong class="u-text-xs num">-${formatEUR(v.cost)}</strong>
          </button>`).join('')}
        </div>

        <div class="u-between u-mb-2">
          <h3 class="u-m-0">Lebensziele (${d.bucketDone.length}/${BUCKET_LIST.length})</h3>
          ${!d.hasLicense ? `<button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="get-license">Führerschein (-1.800 €)</button>` : ''}
        </div>
        <div class="u-grid-2">
          ${BUCKET_LIST.map((bl) => {
            const done = d.bucketDone.includes(bl.id);
            return `<div class="gw-card gw-card--sunk u-text-xs ${done ? 'gw-card--selected' : ''}">${done ? `${icon('check', 13)} ` : ''}${esc(stripEmojis(bl.name))}</div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
  }

  if (tab === 'bitlife') {
    try {
      const bl = ensureBitlife(g) || { residenceCountry: 'de', licenses: [], timeline: [], ribbons: [] };
      const ribbons = evaluateLifeRibbons(g) || [];
      const resC = WORLD_COUNTRIES.find((c) => c.id === bl.residenceCountry) || WORLD_COUNTRIES[0];
      const healthVal = g.lifecycle?.enabled ? Math.round(g.lifecycle.health || 80) : Math.max(20, 100 - Math.round((d?.stress || 20) * 0.6));
      const blLicenses = Array.isArray(bl.licenses) ? bl.licenses : [];
      const blRibbons = Array.isArray(bl.ribbons) ? bl.ribbons : [];
      const blTimeline = Array.isArray(bl.timeline) ? bl.timeline : [];
      return `<div class="room-columns">
      <div class="white-panel">
        <h3 class="u-mt-0">Persönliche Verfassung, Öffentlichkeit &amp; Recht</h3>
        <div class="report-kpi-grid u-mt-0 u-mb-3">
          <div class="report-kpi-box"><div class="u-text-xs txt-muted">Gesundheit</div><strong>${healthVal} %</strong></div>
          <div class="report-kpi-box"><div class="u-text-xs txt-muted">Zufriedenheit</div><strong>${Math.round(life?.happiness || 70)} %</strong></div>
          <div class="report-kpi-box"><div class="u-text-xs txt-muted">Wissen</div><strong>${g.knowledge || 0}</strong></div>
          <div class="report-kpi-box"><div class="u-text-xs txt-muted">Ruf</div><strong>${Math.round(g.hype || 0)}</strong></div>
        </div>

        ${bl.pendingLawsuit ? `<div class="gw-callout gw-callout--bad u-mb-3 u-stack-xs">
          <strong>Laufendes Gerichtsverfahren: ${esc(stripEmojis(bl.pendingLawsuit.title))}</strong> (Streitwert: ${formatEUR(bl.pendingLawsuit.penalty || 18000)})
          <div class="u-row-tight">
            <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="settle">Vergleich schließen (-${formatCompactEUR(Math.round((bl.pendingLawsuit.penalty || 18000) * 0.4))})</button>
            <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="public">Pflichtverteidigung (-1,2k €)</button>
            <button type="button" class="btn btn--primary u-text-xs" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="star-lawyer">Fachkanzlei beauftragen (-6k € · 84 % Erfolgsquote)</button>
          </div>
        </div>` : ''}

        <div class="u-row-tight u-mb-3">
          <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="doctor-check">Vorsorge (-140 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="doctor-reha">Kuraufenthalt (-950 €)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="fame-book">Fachbuch veröffentlichen (+650 €/M.)</button>
          <button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="fame-tv">Gesprächsrunde im Fernsehen (+1.800 €)</button>
          <button type="button" class="btn-soft u-text-xs txt-bad" data-action="bitlife-act" data-op="gray-deal">Grauzonen-Geschäft (+14k € · hohes Risiko)</button>
        </div>

        ${(() => {
          const em = ensureEmigrationState(g) || { companyTaxCountry: 'de', exitTaxDebt: 0, exitTaxMonthly: 0, pendingPlan: null };
          const targetId = ui.emigrateTarget && ui.emigrateTarget !== bl.residenceCountry ? ui.emigrateTarget : (WORLD_COUNTRIES.find((c) => c.id !== bl.residenceCountry)?.id || 'ch');
          const tC = WORLD_COUNTRIES.find((c) => c.id === targetId) || WORLD_COUNTRIES[1];
          const tProf = getCountryProfile(targetId);
          const taxC = WORLD_COUNTRIES.find((c) => c.id === (em.companyTaxCountry || 'de')) || WORLD_COUNTRIES[0];
          const previewExitTax = ui.emigrateCompanyMode === 'move' ? calculateExitTax(g, m?.valuation || 0) : 0;
          const plan = em.pendingPlan;
          const planVotes = Array.isArray(plan?.votes) ? plan.votes : [];
          return `<div class="gw-card gw-card--sunk u-stack-sm u-mb-3">
            <h3 class="u-m-0">Wohnsitzverlagerung, Wegzugssteuer &amp; Familienrat</h3>
            <div class="u-text-xs txt-muted">
              Wohnsitz: <strong>${esc(stripEmojis(resC.name))}</strong> · Unternehmenssitz: <strong>${esc(stripEmojis(taxC.name))}</strong> (${Math.round((m?.effectiveTaxRate || 0.3) * 100)} % eff.)
              ${em.exitTaxDebt > 0 ? ` · <span class="txt-bad u-fw-700">Offene Wegzugssteuer: ${formatCompactEUR(em.exitTaxDebt)} (${formatCompactEUR(em.exitTaxMonthly || 0)}/M.)</span>` : ''}
            </div>
            <div class="u-row-tight">
              ${WORLD_COUNTRIES.map((c) => `<button type="button" class="btn-soft u-text-xs ${c.id === bl.residenceCountry || c.id === targetId ? 'is-selected' : ''}" data-action="emigrate-select-country" data-country="${c.id}">${esc(stripEmojis(c.name))}</button>`).join('')}
            </div>
            <div class="gw-card u-stack-xs u-text-xs">
              <strong>${esc(stripEmojis(tC.name))} · Unternehmenssteuer ca. ${Math.round((tProf.corpTaxRate || 0.25) * 100)} % · Lebenshaltung ${Math.round((tProf.costOfLivingMult || 1) * 100)} %</strong>
              <div class="txt-good">Vorteile: ${(tProf.pros || []).map((p) => esc(stripEmojis(p))).join(' · ')}</div>
              <div class="txt-bad">Nachteile: ${(tProf.cons || []).map((p) => esc(stripEmojis(p))).join(' · ')}</div>
              <div class="u-row-tight u-mt-1">
                <button type="button" class="btn-soft u-text-xs ${ui.emigrateCompanyMode === 'move' ? 'is-selected' : ''}" data-action="emigrate-company-mode" data-mode="move">Sitz mitverlagern (${previewExitTax > 0 ? `Wegzugssteuer: ${formatCompactEUR(previewExitTax)}` : '0 € Wegzugssteuer'})</button>
                <button type="button" class="btn-soft u-text-xs ${ui.emigrateCompanyMode === 'stay_de' ? 'is-selected' : ''}" data-action="emigrate-company-mode" data-mode="stay_de">Sitz im Inland belassen (0 € Wegzugssteuer)</button>
              </div>
            </div>
            ${!plan
              ? `<div><button type="button" class="btn btn--primary u-text-xs" data-action="emigrate-council" data-country="${tC.id}">Familienrat einberufen &amp; Umzug nach ${esc(stripEmojis(tC.name))} prüfen (-3.500 €)</button></div>`
              : `<div class="gw-callout ${plan.familyApproved ? 'gw-callout--good' : 'gw-callout--warn'} u-stack-xs u-text-xs">
                  <strong>Ergebnis Familienrat (${esc(stripEmojis((WORLD_COUNTRIES.find((x) => x.id === plan.countryId) || tC).name))}): ${plan.familyApproved ? 'Zustimmung' : 'Bedenken'}</strong>
                  ${planVotes.length === 0
                    ? `<div>Keine Einwände im Haushalt, du entscheidest frei.</div>`
                    : planVotes.map((v) => `<div><strong>${esc(v.who)} (${v.yes ? 'Dafür' : 'Dagegen'}):</strong> ${esc(stripEmojis(v.reason))}</div>`).join('')}
                  ${plan.exitTaxAmount > 0 ? `<div class="txt-bad u-fw-700">Wegzugsbesteuerung (§ 6 AStG): ${formatCompactEUR(plan.exitTaxAmount)} (Sofortzahlung oder 7-Jahres-Stundung)</div>` : ''}
                  <div class="u-row-tight u-mt-1">
                    ${!plan.familyApproved ? `
                      <button type="button" class="btn-soft u-text-xs" data-action="emigrate-convince" data-kind="vacation">Probereise (-1.800 €)</button>
                      <button type="button" class="btn-soft u-text-xs" data-action="emigrate-convince" data-kind="lifestyle">Schule &amp; Wohnkomfort sichern (-3.200 €)</button>
                      <button type="button" class="btn-soft u-text-xs txt-bad" data-action="emigrate-exec" data-pay="installment" data-force="1">Trotz Widerspruch umziehen (Trennungsrisiko)</button>
                    ` : `
                      <button type="button" class="btn btn--primary u-text-xs" data-action="emigrate-exec" data-pay="installment" data-force="0">Umzug vollziehen${plan.exitTaxAmount > 0 ? ' (7-Jahres-Raten)' : ''}</button>
                      ${plan.exitTaxAmount > 0 ? `<button type="button" class="btn-soft u-text-xs" data-action="emigrate-exec" data-pay="lump" data-force="0">Sofort begleichen (-${formatCompactEUR(plan.exitTaxAmount)})</button>` : ''}
                    `}
                    <button type="button" class="btn-soft u-text-xs" data-action="emigrate-cancel">Verwerfen</button>
                  </div>
                </div>`}
          </div>`;
        })()}

        <h3 class="u-mb-2">Erlaubnisse &amp; Lizenzen (${blLicenses.length}/${LICENSES_CATALOG.length})</h3>
        <div class="u-stack-xs">
          ${LICENSES_CATALOG.map((lic) => {
            const has = blLicenses.includes(lic.id);
            return `<div class="gw-card gw-card--sunk u-between u-text-xs ${has ? 'gw-card--selected' : ''}">
              <div><strong>${esc(stripEmojis(lic.name))}</strong><div class="txt-muted">${esc(stripEmojis(lic.desc))}</div></div>
              ${has ? '<span class="perk-owned-badge">Erworben</span>' : `<button type="button" class="btn-soft u-text-xs" data-action="bitlife-act" data-op="buy-license" data-arg="${lic.id}">-${formatCompactEUR(lic.cost)}</button>`}
            </div>`;
          }).join('')}
        </div>

        ${(() => {
          const quals = ensureQualifications(g) || [];
          const fbs = Array.isArray(g.fortbildungenDone) ? g.fortbildungenDone : [];
          return `<h3 class="u-mt-4 u-mb-1">Kammerprüfungen &amp; Studienzulassungen (${quals.length}/${RETRAINING_CATALOG.length})</h3>
          <div class="u-text-xs txt-muted u-mb-2">Erforderlich für zulassungspflichtige Handwerks-, Rechts- und Fachbranchen (1 AP Einschreibung · 3–6 Monate Dauer).</div>
          ${g.activeRetraining ? `<div class="gw-callout gw-callout--info u-mb-2 u-text-xs"><strong>Laufende Weiterbildung:</strong> ${esc(stripEmojis(g.activeRetraining.name))} · noch <strong>${g.activeRetraining.monthsLeft} von ${g.activeRetraining.totalMonths} Monaten</strong></div>` : ''}
          <div class="u-stack-xs u-mb-3">
            ${RETRAINING_CATALOG.map((c) => {
              const has = quals.includes(c.id);
              const running = g.activeRetraining?.id === c.id;
              return `<div class="gw-card gw-card--sunk u-between u-text-xs ${has ? 'gw-card--selected' : ''}">
                <div><strong>${esc(stripEmojis(c.name))}</strong><div class="txt-muted">${esc(stripEmojis(c.desc))}</div></div>
                ${has ? '<span class="perk-owned-badge">Vorhanden</span>' : running ? `<span class="gw-badge gw-badge--info">Läuft (${g.activeRetraining.monthsLeft} M.)</span>` : `<button type="button" class="btn-soft u-text-xs" data-action="retrain-course" data-course="${c.id}" ${g.activeRetraining ? 'disabled' : ''}>-${formatCompactEUR(c.cost)} · 1 AP (${c.months || 4} M.)</button>`}
              </div>`;
            }).join('')}
          </div>
          <h3 class="u-mb-2">Fachliche Weiterbildungen (${fbs.length}/${FORTBILDUNG_CATALOG.length})</h3>
          <div class="u-stack-xs u-mb-3">
            ${FORTBILDUNG_CATALOG.map((f) => {
              const has = fbs.includes(f.id);
              return `<div class="gw-card gw-card--sunk u-between u-text-xs ${has ? 'gw-card--selected' : ''}">
                <div><strong>${esc(stripEmojis(f.name))}</strong><div class="txt-muted">${esc(stripEmojis(f.desc))}</div></div>
                ${has ? '<span class="perk-owned-badge">Abgeschlossen</span>' : `<button type="button" class="btn-soft u-text-xs" data-action="take-fortbildung" data-fb="${f.id}">-${formatCompactEUR(f.cost)}</button>`}
              </div>`;
            }).join('')}
          </div>
          ${(!g.lifecycle?.enabled || g.lifecycle?.hasBigCompany) ? `<h3 class="u-mb-2">Branchenwechsel (-5.000 € · alle ${STARTUP_IDEAS.length} Branchen)</h3>
          <div class="u-row-tight">
            ${STARTUP_IDEAS.map((idea) => {
              const qInfo = getQualificationInfo(idea.id);
              const qCheck = checkSectorQualification(g, idea.id);
              const cur = g.ideaId === idea.id;
              return `<button type="button" class="btn-soft u-text-xs ${cur ? 'is-selected' : ''}" data-action="switch-sector" data-idea="${idea.id}" title="${esc(stripEmojis(qInfo.label))}" ${cur ? 'disabled' : ''}>${esc(stripEmojis(idea.name).slice(0, 22))}${qCheck.allowed ? '' : ' (Gesperrt)'}</button>`;
            }).join('')}
          </div>` : ''}`;
        })()}
      </div>

      <div class="white-panel">
        <h3 class="u-mt-0">Auszeichnungen (${ribbons.length}/${LIFE_RIBBONS.length})</h3>
        <div class="album-pills u-mb-3">
          ${LIFE_RIBBONS.map((r) => {
            const got = blRibbons.includes(r.id);
            return `<span class="album-pill ${got ? 'got' : 'locked'}">${got ? esc(stripEmojis(r.name)) : 'Unbekannt'}</span>`;
          }).join('')}
        </div>

        <h3 class="u-mb-2">Ereignisprotokoll (${blTimeline.length} Stationen)</h3>
        ${blTimeline.length === 0
          ? `<p class="u-text-xs txt-muted">Wichtige persönliche Ereignisse erscheinen fortlaufend an dieser Stelle.</p>`
          : `<div class="u-stack-xs">${blTimeline.slice(0, 24).map((t) => `<div class="gw-card gw-card--sunk u-text-xs"><strong>Mon. ${t.month}:</strong> ${esc(stripEmojis(t.text))}</div>`).join('')}</div>`}
      </div>
    </div>`;
    } catch (err) {
      console.error('BitLife tab error:', err);
      return `<div class="white-panel"><h3>Ansicht wurde geschützt geladen</h3><p class="u-text-xs">Fehlerdetail: <code>${esc(err?.message || String(err))}</code></p><button type="button" class="btn-soft" data-action="priv-tab" data-tab="home">Zurück zum Haushalt</button></div>`;
    }
  }

  return `<div class="room-columns">
    <div class="white-panel">
      <h3 class="u-mt-0">Einheitliches Privatvermögen &amp; Altersvorsorge</h3>
      <div class="gw-card gw-card--sunk u-mb-2 u-stack-xs">
        <div class="u-between"><span>Pfändungsgeschützte Altersvorsorge (Basis-ETF):</span><strong class="u-text-md txt-good num">${formatEUR(d.etfBalance || 0)}</strong></div>
        <div class="u-between u-text-xs"><span>Liquides NeoDepot (GründerPhone, jederzeit verfügbar):</span><strong class="txt-accent num">${formatEUR(m.priv.depotTotal || 0)}</strong></div>
        <div class="u-between u-text-xs"><span>Gesamtes Privatvermögen (inkl. Sparbuch, Immobilien &amp; Sachwerte):</span><strong class="num">${formatEUR(m.priv.privateNetWorth || 0)}</strong></div>
        <div class="u-text-xs txt-muted">Monatliche Altersvorsorge-Rate: <strong>${formatEUR(d.etfMonthly || 0)}/Mon.</strong> (ca. 7 % p.a., auch bei e.K./GbR-Insolvenz geschützt)</div>
      </div>
      <div class="u-row-tight u-mb-3">
        ${[0, 100, 300, 1000, 2500].map((amt) => `<button type="button" class="btn-soft u-text-xs ${(d.etfMonthly || 0) === amt ? 'is-selected' : ''}" data-action="priv-deep" data-op="set-etf" data-arg="${amt}">${amt === 0 ? 'Pausiert' : `${amt} €/M.`}</button>`).join('')}
      </div>

      <h3 class="u-mb-2">Persönliche Vorsorge &amp; Nachlassregelung</h3>
      <div class="u-row-tight u-mb-2">
        <button type="button" class="btn-soft u-text-xs ${d.buInsurance ? 'is-selected' : ''}" data-action="priv-deep" data-op="toggle-ins" data-arg="bu">Berufsunfähigkeitsschutz ${d.buInsurance ? '(Aktiv)' : '(-85 €/M.)'}</button>
        <button type="button" class="btn-soft u-text-xs ${d.healthPlus ? 'is-selected' : ''}" data-action="priv-deep" data-op="toggle-ins" data-arg="health">Kranken-Zusatzschutz ${d.healthPlus ? '(Aktiv)' : '(-65 €/M.)'}</button>
      </div>
      <div class="u-text-xs u-fw-700 u-mb-1">Testamentarische Verfügung:</div>
      <div class="u-row-tight">
        <button type="button" class="btn-soft u-text-xs ${d.willMode === 'kids' ? 'is-selected' : ''}" data-action="priv-deep" data-op="set-will" data-arg="kids">100 % an Kinder</button>
        <button type="button" class="btn-soft u-text-xs ${d.willMode === 'split' ? 'is-selected' : ''}" data-action="priv-deep" data-op="set-will" data-arg="split">50/50 Kinder &amp; Stiftung</button>
        <button type="button" class="btn-soft u-text-xs ${d.willMode === 'foundation' ? 'is-selected' : ''}" data-action="priv-deep" data-op="set-will" data-arg="foundation">Gemeinnützige Stiftung</button>
      </div>
    </div>

    <div class="white-panel">
      <h3 class="u-mt-0">Sachwerte &amp; Sammlerstücke (${formatEUR(getPrivateAssetsValue(g))} gesamt)</h3>
      <div class="u-stack-xs">
        ${LUXURY_ASSETS.map((item) => {
          const owned = d.assets.find((a) => a.id === item.id);
          return `<div class="gw-card gw-card--sunk u-between ${owned ? 'gw-card--selected' : ''}">
            <div>
              <strong class="u-text-sm">${esc(stripEmojis(item.name))}</strong>
              <div class="u-text-xs txt-muted">${owned ? `Buchwert: ${formatEUR(owned.value)}` : `+${item.monthlyGrowth} €/M. Wertzuwachs`}</div>
            </div>
            ${owned ? '<span class="perk-owned-badge">Im Besitz</span>' : `<button type="button" class="btn-soft u-text-xs" data-action="priv-deep" data-op="buy-luxury" data-arg="${item.id}">Erwerben (-${formatCompactEUR(item.cost)})</button>`}
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== 6. ANGESTELLTENVERHÄLTNIS / HAUPTBERUF ====================
function renderJobView(g, m) {
  const job = g.job;
  const isLc = Boolean(g.lifecycle?.enabled);
  const hasBigCo = !isLc || Boolean(g.lifecycle.hasBigCompany);
  job.NettoText = `${formatEUR(m.priv.netEarnedIncome)} Netto`;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">Hauptberuf (${esc(job.employerName)})</h2>
            <span class="u-text-sm txt-muted">
              Stelle: <strong>${esc(job.positionTitle)}</strong> · ${job.hoursPct} % Umfang · Brutto ${formatEUR(Math.round(job.grossMonthlySalary * (job.hoursPct / 100)))}/Mon.
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>${hasBigCo ? 'Zentrale' : 'Übersicht'}</span></button>
        </div>

        ${renderEmploymentSceneSVG(job)}

        <div class="room-columns">
          <div class="white-panel">
            <h3>Leistung &amp; Nebentätigkeitsrecht</h3>
            <div class="stat-line"><span>Leistungsbeurteilung</span><strong class="${job.jobPerformance < 45 ? 'txt-bad' : 'txt-good'}">${job.jobPerformance} / 100</strong></div>
            <div class="stat-line"><span>Nebentätigkeit</span><strong>${job.bossApprovalStatus === 'approved' ? 'Schriftlich genehmigt' : job.bossApprovalStatus === 'secret-risk' ? 'Nicht gemeldet (Abmahnrisiko)' : 'Noch offen'}</strong></div>
            <div class="stat-line"><span>Monatlicher Sparüberschuss</span><strong class="txt-good">+${formatEUR(m.priv.monthlySavingsDelta)} / Mon.</strong></div>
            <div class="stat-line"><span>Verfügbare Aktionspunkte</span><strong>${m.maxAp} AP / Monat</strong></div>

            <div class="u-stack-sm u-mt-3">
              ${
                !job.bossNotified
                  ? `<button type="button" class="btn-soft" data-action="boss-notify" data-honest="true">
                      Nebentätigkeit beim Arbeitgeber anzeigen (empfohlen)
                    </button>`
                  : ''
              }
              <button type="button" class="btn btn--primary u-w-full" data-action="do-job-duty" ${job.workTaskDoneThisMonth ? 'disabled' : ''}>
                ${job.workTaskDoneThisMonth ? 'Monatspensum beim Arbeitgeber erfüllt' : 'Pflichtprojekt im Hauptberuf abschließen (+14 Leistung)'}
              </button>
              ${
                isLc && g.lifecycle.activeCareerId && job.level < 4
                  ? `<button type="button" class="btn-soft" data-action="promote-career-job" ${job.jobPerformance < 82 || g.actionsLeft < 1 ? 'disabled' : ''}>
                      Beförderung beantragen (Stufe ${job.level}/4 · ab 82 Leistung · 1 AP)
                    </button>`
                  : ''
              }
            </div>
          </div>

          <div class="white-panel">
            <h3>Teilzeit-Übergang, Abfindung oder Vollzeit-Gründung</h3>
            <p class="u-text-sm txt-body u-mt-0">
              Mit einem Wechsel auf <strong>60 % Teilzeit</strong> gewinnst du bereits <strong>+1 zusätzlichen Aktionspunkt</strong> für dein Unternehmen bei laufendem Grundgehalt.
            </p>
            <div class="u-row u-mb-3">
              ${[100, 80, 60]
                .map(
                  (pct) => `
                <button type="button" class="btn-soft ${job.hoursPct === pct ? 'is-selected' : ''}" data-action="set-job-hours" data-pct="${pct}">
                  ${pct} % (${pct === 60 ? '2 AP' : '1 AP'})
                </button>`
                )
                .join('')}
            </div>

            <div class="u-stack-sm">
              <button type="button" class="btn-soft u-w-full" data-action="negotiate-severance" ${job.jobPerformance < 65 ? 'disabled' : ''}>
                Aufhebungsvertrag mit Abfindung verhandeln (ab 65 Leistung)
              </button>
              <button type="button" class="btn btn--primary u-w-full" data-action="open-quit-modal">
                Anstellung kündigen &amp; in Vollzeit wechseln
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 7. IMPERIUM & VERMÄCHTNIS ====================
function renderPenthouseView(g, m) {
  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="white-panel u-mb-4">
          <div class="u-between">
            <div>
              <span class="gw-badge gw-badge--accent">Holding &amp; Vermögensübersicht</span>
              <h1 class="u-mt-1 u-mb-0 u-text-xl">Unternehmerische Gesamtbilanz, ${esc(g.founderName)}</h1>
            </div>
            <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>Zentrale</span></button>
          </div>

          <div class="report-kpi-grid u-mb-0">
            <div class="report-kpi-box"><div class="u-text-xs txt-muted">Privatguthaben</div><strong class="u-text-md txt-good num">${formatEUR(g.privateLife.savings)}</strong></div>
            <div class="report-kpi-box"><div class="u-text-xs txt-muted">Gesamtvermögen</div><strong class="u-text-md num">${formatCompactEUR(m.totalFounderWealth)}</strong></div>
            <div class="report-kpi-box"><div class="u-text-xs txt-muted">Gemeinwohl-Faktor</div><strong class="u-text-md txt-good num">${m.impactMultiplier.toFixed(2)}x</strong></div>
            <div class="report-kpi-box"><div class="u-text-xs txt-muted">GründerWerk-Index</div><strong class="u-text-md txt-accent num">${formatNumber(m.gruenderWerkIndex)}</strong></div>
          </div>
        </div>

        <div class="penthouse-grid">
          <div class="u-stack-md">
            <div class="empire-cards-grid">
              <div class="white-panel u-stack-sm">
                <h3 class="u-m-0">${esc(g.companyName)} (${g.capTable.founderPct.toFixed(1)} % Anteil)</h3>
                <p class="u-text-sm txt-body u-m-0">Unternehmenswert: <strong>${formatCompactEUR(m.valuation)}</strong></p>
                <button type="button" class="btn btn--primary u-w-full" data-action="execute-ipo" ${g.isPublicIpo || m.valuation < 5_000_000 ? 'disabled' : ''}>
                  ${g.isPublicIpo ? 'Börsennotiert' : 'Börsengang durchführen (ab 5 Mio. €)'}
                </button>
                <button type="button" class="btn-soft u-w-full" data-action="trigger-exit">
                  ${isNonProfitForm(g.legalForm) ? 'An gemeinnützige Stiftung übergeben (+0,50x Gemeinwohl)' : 'Unternehmen veräußern & Bilanzurkunde'}
                </button>
                <button type="button" class="btn-soft u-w-full txt-bad" data-action="abandon-serial">
                  Neugründung starten (+25.000 € Erfahrungsbonus)
                </button>
              </div>

              <div class="white-panel u-stack-sm">
                <h3 class="u-m-0">Eigener Beteiligungsfonds</h3>
                <p class="u-text-sm txt-body u-m-0">15 Mio. € Fondsvolumen („2 und 20“). Voraussetzung: 1 Mio. € Vermögen und 100.000 € Eigenanteil.</p>
                <button type="button" class="btn btn--primary u-w-full" data-action="launch-vc-fund" ${g.career.vcFundActive ? 'disabled' : ''}>
                  ${g.career.vcFundActive ? 'Fonds aktiv (+12.000 €/Mon.)' : '15-Mio.-€-Fonds auflegen'}
                </button>
              </div>

              <div class="white-panel u-stack-sm">
                <h3 class="u-m-0">Sanierungsmandat</h3>
                <p class="u-text-sm txt-body u-m-0">Übernimm einen angeschlagenen Betrieb mit 95 Kunden, Verbindlichkeiten und 5 Mitarbeitenden.</p>
                <button type="button" class="btn-soft u-w-full" data-action="start-turnaround">Sanierungsfall übernehmen</button>
              </div>
            </div>

            <div class="white-panel">
              <h3>Konzern- &amp; Beteiligungs-Übersicht (${formatCompactEUR((m.externalCompanyAssetsValue || 0) + (m.spinoffEquityValue || 0))} Buchwert)</h3>
              <p class="u-text-xs txt-muted u-mt-0">Alle Tochterfirmen, M&amp;A-Anteile, Ausgründungen, Welt-Immobilien und Krypto-Reserven zählen voll in deine Unternehmensbewertung ein.</p>
              <div class="stat-line"><span>Tochtergesellschaften (${g.engagement?.mp45?.subsidiaries?.length || 0})</span><strong>${formatEUR(m.subsidiariesAssetValue || 0)}</strong></div>
              <div class="stat-line"><span>M&amp;A-Beteiligungen &amp; Mega-Projekte</span><strong>${formatEUR((m.empireAssets?.investmentsValue || 0) + (m.empireAssets?.megaProjectsValue || 0))}</strong></div>
              <div class="stat-line"><span>Internationale Firmen-Immobilien</span><strong>${formatEUR(m.empireAssets?.companyWorldPropsValue || 0)}</strong></div>
              <div class="stat-line"><span>Mitarbeiter-Spin-offs (${g.spinoffs?.length || 0})</span><strong>${formatEUR(m.spinoffEquityValue || 0)}</strong></div>
              ${(m.miningTreasuryValue || 0) > 0 ? `<div class="stat-line"><span>Bitcoin-Treasury (Marktwert)</span><strong>${formatEUR(m.miningTreasuryValue)}</strong></div>` : ''}
            </div>

            <div class="white-panel">
              <h3>Direktbeteiligungen (Business Angel)</h3>
              <div class="method-grid-2">
                ${ANGEL_STARTUPS.map((st) => {
                  const ex = g.career.angelInvestments.find((a) => a.id === st.id);
                  return `<div class="method-card u-stack-xs"><div class="u-between"><strong>${esc(stripEmojis(st.name))}</strong><span class="rank-badge">${st.equityPct} %</span></div><div class="u-text-xs txt-body">${esc(stripEmojis(st.pitch))}</div>${ex ? `<strong class="u-text-xs txt-good">${ex.exited ? 'Veräußerung realisiert' : `Buchwert: ${formatEUR(ex.currentVal)}`}</strong>` : `<button type="button" class="btn-soft u-w-full u-text-xs" data-action="angel-invest" data-id="${st.id}">${formatEUR(st.ticket)} zeichnen</button>`}</div>`;
                }).join('')}
              </div>
            </div>

            <div class="white-panel">
              <h3>Stiftungszusage &amp; Gemeinwohl-Projekte</h3>
              <p class="u-text-sm txt-body u-mt-0">
                Lege fest, welchen Anteil deines Vermögens du langfristig gemeinnützigen Zwecken widmest.
              </p>
              <div class="u-row-tight u-mb-3">
                ${[0, 10, 25, 50, 90]
                  .map(
                    (pct) => `
                  <button type="button" class="btn-soft u-text-xs ${g.career.legacyPledgePct === pct ? 'is-selected' : ''}" data-action="set-pledge" data-pct="${pct}">
                    ${pct} % Zusage
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="u-stack-xs">
                ${LEGACY_PROJECTS.map((lp) => {
                  const done = g.career.legacyProjects.some((p) => p.id === lp.id);
                  return `<div class="gw-card gw-card--sunk u-between ${done ? 'gw-card--selected' : ''}"><div><strong>${esc(stripEmojis(lp.name))}</strong> <span class="txt-good u-fw-700">(+${lp.impactBonus}x)</span><div class="u-text-xs txt-body">${esc(stripEmojis(lp.desc))}</div></div><button type="button" class="btn-soft u-text-xs" data-action="fund-legacy" data-id="${lp.id}" ${done ? 'disabled' : ''}>${done ? 'Gefördert' : `${formatCompactEUR(lp.minDonation)} stiften`}</button></div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="u-stack-md">
            <div class="white-panel">
              <div class="u-between">
                <h3 class="u-m-0">Gründerprofil</h3>
                <button type="button" class="btn-soft u-text-xs" data-action="toggle-edit-profile">${ui.editingProfile ? 'Fertig' : 'Bearbeiten'}</button>
              </div>
              <div class="u-row u-mt-3">
                <div class="emp-avatar">${renderCharacterAvatar(g.archetypeId)}</div>
                <div class="emp-body">
                  ${
                    ui.editingProfile
                      ? `<label for="inp-edit-founder" class="sr-only">Name</label><input id="inp-edit-founder" class="clean-input u-mb-1" value="${esc(g.founderName)}" />
                         <label for="inp-edit-motto" class="sr-only">Leitsatz</label><input id="inp-edit-motto" class="clean-input u-text-xs" value="${esc(g.founderMotto)}" />`
                      : `<strong>${esc(g.founderName)}</strong><div class="u-text-xs txt-muted">„${esc(g.founderMotto)}“</div>`
                  }
                </div>
              </div>
            </div>

            <div class="white-panel">
              <h3>Meilenstein-Urkunden (${g.career.achievements.length}/${ACHIEVEMENTS.length})</h3>
              <div class="u-stack-xs">
                ${ACHIEVEMENTS.map((ach) => {
                  const unlocked = g.career.achievements.includes(ach.id);
                  return `<div class="gw-card gw-card--sunk u-row ${unlocked ? 'gw-card--selected' : ''}"><span>${unlocked ? icon('award', 16) : icon('lock', 16)}</span><div><strong class="u-text-xs">${esc(stripEmojis(ach.title))}</strong><div class="u-text-xs txt-muted">${esc(stripEmojis(ach.desc))}</div></div></div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 7B. REALISTISCHES IMMOBILIEN-PORTFOLIO & 5-PHASEN-BAUTRÄGER-ZENTRUM ====================
function renderEnergyBadge(cls) {
  const safeClass = cls === 'A+' ? 'Aplus' : cls || 'E';
  return `<span class="energy-badge energy-${esc(safeClass)}">Energie ${esc(cls)}</span>`;
}

function renderImmoCompanyHubContent(g, m) {
  const sub = g.immoHubSubTab || 'market';
  const fin = FINANCING_MODES.find((f) => f.id === ui.selectedFinancingMode) || FINANCING_MODES[1];

  const kpiStrip = `
    <div class="immo-kpi-strip">
      <div class="immo-kpi-card">
        <span>${icon('portfolio', 13)} Eigener Hausbestand</span>
        <strong>${m.pf.buildingCount} ${m.pf.buildingCount === 1 ? 'Haus' : 'Häuser'} · ${m.pf.totalUnits} WE</strong>
      </div>
      <div class="immo-kpi-card">
        <span>${icon('cash', 13)} Nettokaltmiete / Mon.</span>
        <strong class="txt-good">+${formatEUR(m.pf.monthlyColdRent)}</strong>
      </div>
      <div class="immo-kpi-card">
        <span>${icon('ledger', 13)} Zins + Tilgung / Mon.</span>
        <strong class="txt-bad">-${formatEUR(m.pf.monthlyInterest + m.pf.monthlyTilgung)}</strong>
      </div>
      <div class="immo-kpi-card">
        <span>${icon('tax', 13)} ${lex('dscr', 'DSCR (Kapitaldienst)')}</span>
        <strong class="${m.pf.dscr >= 1.2 ? 'txt-good' : 'txt-bad'}">${m.pf.dscr}x</strong>
      </div>
      <div class="immo-kpi-card">
        <span>${icon('shield', 13)} ${lex('sonderafa', 'Gebäude-AfA / Mon.')}</span>
        <strong class="txt-accent">${formatEUR(m.pf.monthlyAfa)} steuerfrei</strong>
      </div>
      <div class="immo-kpi-card">
        <span>${icon('building', 13)} Netto-Substanz (NAV)</span>
        <strong>${formatCompactEUR(m.pf.netPortfolioEquity)}</strong>
      </div>
    </div>
  `;

  const subNav = `
    <div class="subtab-bar u-mb-3" role="tablist">
      <button type="button" class="subtab-pill ${sub === 'market' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="market">
        ${icon('target', 14)}<span>Ankaufs-Exposés &amp; Prüfung (${g.realEstate.marketDeals.length})</span>
      </button>
      <button type="button" class="subtab-pill ${sub === 'portfolio' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="portfolio">
        ${icon('portfolio', 14)}<span>Eigener Hausbestand &amp; Sanierung (${m.pf.buildingCount})</span>
      </button>
      <button type="button" class="subtab-pill ${sub === 'bautraeger' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="bautraeger">
        ${icon('building', 14)}<span>5-Phasen-Bauträger &amp; Neubau (${g.realEstate.devProjects.length})</span>
      </button>
    </div>
  `;

  // 1) ANKAUFS-EXPOSÉS & PRÜFUNG
  if (sub === 'market') {
    return `
      ${kpiStrip}
      ${subNav}
      <div class="white-panel u-mb-3">
        <div class="u-between u-mb-2">
          <div>
            <strong class="u-text-md">Bank-Finanzierungsstruktur (LTV, Zins &amp; Tilgung) für deinen nächsten Ankauf</strong>
            <div class="u-text-xs txt-muted">${esc(stripEmojis(fin.desc))}</div>
          </div>
          <button type="button" class="btn-soft" data-action="immo-refresh-market">${icon('refresh', 14)}<span>Neue Exposés anfordern</span></button>
        </div>
        <div class="u-grid-auto">
          ${FINANCING_MODES.map(
            (fm) => `
            <button type="button" class="mode-choice ${ui.selectedFinancingMode === fm.id ? 'active-ceo' : ''}" data-action="pick-fin-mode" data-mode="${fm.id}">
              <strong class="u-text-sm">${esc(stripEmojis(fm.label))}</strong>
              <div class="u-text-xs txt-muted">Tilgung ${(fm.tilgungAnnual * 100).toFixed(1)} % p.a.</div>
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="immo-deals-grid">
        ${g.realEstate.marketDeals
          .map((d) => {
            const ancPct = d.grunderwerbsteuerPct + d.notaryPct + d.brokerPct;
            const ancCost = Math.round(d.negotiatedPrice * ancPct);
            const eqDown = Math.round(d.negotiatedPrice * fin.ekPct);
            const totalCash = eqDown + ancCost;
            const estInterest = Math.round(((d.negotiatedPrice - eqDown) * fin.interestAnnual) / 12);
            const estRent = Math.round(d.annualIstRent / 12);
            return `
            <div class="immo-deal-card ${d.offMarket ? 'featured' : ''}">
              <div class="u-between-start">
                <div>
                  <strong class="u-text-md">${esc(stripEmojis(d.title))}</strong>
                  <div class="u-text-xs txt-muted">${esc(stripEmojis(d.location))} · ${d.units} WE · ${d.areaSqm} m²</div>
                </div>
                <div class="u-row-tight">
                  ${d.offMarket ? `<span class="gw-badge gw-badge--good">Direktankauf (0 % Makler)</span>` : ''}
                  ${renderEnergyBadge(d.energyClass)}
                </div>
              </div>

              <div class="stat-line">
                <span>Kaufpreis (Faktor <strong>${d.factor}x</strong> · Rendite <strong>${d.grossYieldPct}%</strong>)</span>
                <strong>${d.negotiated ? `<s class="txt-muted">${formatEUR(d.askingPrice)}</s> ` : ''}${formatEUR(d.negotiatedPrice)}</strong>
              </div>
              <div class="stat-line">
                <span>Ist-Miete → Mietspiegel-Potenzial</span>
                <strong>${d.istRentSqm.toFixed(2)} € → <span class="txt-good">${d.mietspiegelMaxSqm.toFixed(2)} €/m²</span> (Leerstand ${Math.round(d.vacancyPct * 100)}%)</strong>
              </div>
              <div class="stat-line">
                <span>Nebenkosten (${(ancPct * 100).toFixed(2)}% GrESt/Notar/Makler)</span>
                <span class="txt-bad">+${formatEUR(ancCost)}</span>
              </div>
              <div class="stat-line">
                <span><strong>Benötigtes Eigenkapital (${Math.round(fin.ekPct * 100)}% EK + NK)</strong></span>
                <strong class="txt-accent">${formatEUR(totalCash)}</strong>
              </div>
              <div class="u-text-xs txt-muted">
                Monats-Vorschau ab Tag 1: Kaltmiete +${formatEUR(estRent)} ggü. Bankzins -${formatEUR(estInterest)} · Ausbaupotenzial: +${d.canAddAtticUnits} DG-Wohnungen &amp; ${(d.kfwSubsidyPct * 100).toFixed(0)} % KfW-Zuschuss
              </div>

              ${
                d.inspected
                  ? `<div class="gw-callout ${d.hasHiddenDefect ? 'gw-callout--warn' : 'gw-callout--good'} u-text-xs">
                      ${d.hasHiddenDefect ? `<strong>Baugutachten:</strong> ${esc(stripEmojis(d.possibleDefect.text))} (Kaufpreis jetzt nachverhandeln)` : '<strong>Baugutachten:</strong> Trockene Substanz, kein versteckter Sanierungsstau.'}
                    </div>`
                  : ''
              }

              <div class="u-row-tight u-mt-1">
                <button type="button" class="btn-soft" data-action="immo-inspect" data-id="${d.dealId}" ${d.inspected || g.cash < 2800 ? 'disabled' : ''}>
                  ${d.inspected ? `${icon('check', 14)}<span>Geprüft</span>` : `${icon('target', 14)}<span>Gutachten (-2.800 €)</span>`}
                </button>
                <button type="button" class="btn-soft btn--warn" data-action="immo-negotiate" data-id="${d.dealId}" ${d.negotiated ? 'disabled' : ''}>
                  ${d.negotiated ? 'Verhandelt' : 'Preis verhandeln'}
                </button>
                <button type="button" class="btn-cta btn--inline u-flex-1" data-action="immo-buy" data-id="${d.dealId}" ${g.cash < totalCash ? 'disabled' : ''}>
                  ${icon('notary', 14)}<span>Notariell kaufen (-${formatCompactEUR(totalCash)})</span>
                </button>
              </div>
            </div>`;
          })
          .join('')}
      </div>
    `;
  }

  // 2) EIGENER HAUSBESTAND & AKTIVES ASSET-MANAGEMENT
  if (sub === 'portfolio') {
    return `
      ${kpiStrip}
      ${subNav}
      <div class="white-panel u-between u-mb-3">
        <div class="u-text-sm">
          <strong>Steuerstatus &amp; 3-Objekt-Grenze:</strong> Verkaufte Bestandsobjekte: <strong>${g.taxes.soldObjectsCount} / 3</strong> ·
          Rechtsform: <strong>${formatLegalFormBadge(g)}</strong>
          ${
            g.legalForm === 'holding'
              ? '<span class="txt-good u-fw-700"> (95 % steuerfreie Objekt-Verkäufe nach § 8b KStG &amp; 0 % GewSt aktiv)</span>'
              : g.legalForm === 'vvgmbh'
                ? '<span class="txt-good u-fw-700"> (0 % Gewerbesteuer nach § 9 Nr. 1 GewStG; Vorsicht ab dem 4. Objektverkauf)</span>'
                : '<span class="txt-muted"> (Hinweis: Im Steuerbereich auf vvGmbH oder Holding umstellen)</span>'
          }
        </div>
        <button type="button" class="btn-soft btn--good" data-action="refinance-re" ${m.pf.buildingCount === 0 && !g.realEstate.hqOwned ? 'disabled' : ''}>
          ${icon('cash', 14)}<span>Wertzuwachs steuerfrei nachbeleihen (72 % LTV)</span>
        </button>
      </div>

      ${
        g.realEstate.portfolioBuildings.length === 0
          ? `<div class="white-panel u-text-center u-stack-sm">
              <h3 class="u-m-0">Dein Immobilien-Portfolio ist bereit für das erste Haus</h3>
              <p class="txt-body u-m-0">
                Sichte im Ankaufsmarkt Mehrfamilienhäuser, beauftrage ein Baugutachten, verhandle den Kaufpreis und hebe über energetische Sanierung und Dachgeschoss-Ausbau stille Reserven.
              </p>
              <div>
                <button type="button" class="btn btn--primary btn--lg" data-action="set-immo-subtab" data-sub="market">
                  Ankaufs-Exposés prüfen
                </button>
              </div>
            </div>`
          : `<div class="immo-deals-grid">
              ${g.realEstate.portfolioBuildings
                .map((b) => {
                  const coldRent = Math.round(b.areaSqm * (1 - b.vacancyPct) * b.rentPerSqm);
                  const interest = Math.round((b.debt * b.interestAnnual) / 12);
                  const tilgung = Math.round((b.debt * b.tilgungAnnual) / 12);
                  const bauDiscount = Math.min(0.25, m.rolePower.dev * 0.06 + g.productLevel * 0.004);
                  const grossReno = Math.round(b.renovationCost * (1 - bauDiscount));
                  const denaBonus = Math.min(0.08, m.rolePower.ai * 0.03);
                  const kfwGrant = Math.round(grossReno * (b.kfwSubsidyPct + denaBonus));
                  const netReno = Math.max(0, grossReno - kfwGrant);
                  const netEquity = Math.max(0, b.marketValue - b.debt);

                  return `
                  <div class="immo-deal-card ${b.renovatedGeg ? 'featured' : ''}">
                    <div class="u-between-start">
                      <div>
                        <strong class="u-text-md">${esc(stripEmojis(b.title))}</strong>
                        <div class="u-text-xs txt-muted">${esc(stripEmojis(b.location))} · ${b.units} WE · ${b.areaSqm} m²</div>
                      </div>
                      ${renderEnergyBadge(b.energyClass)}
                    </div>

                    <div class="stat-line">
                      <span>Kaltmiete (Mietspiegel max. ${b.mietspiegelMaxSqm.toFixed(2)} €/m²)</span>
                      <strong class="txt-good">${b.rentPerSqm.toFixed(2)} €/m² (+${formatEUR(coldRent)}/M.)</strong>
                    </div>
                    <div class="stat-line">
                      <span>Leerstand / Kapitaldienst (Zins + Tilgung)</span>
                      <span><strong>${Math.round(b.vacancyPct * 100)} %</strong> · <span class="txt-bad">-${formatEUR(interest + tilgung)}/M.</span></span>
                    </div>
                    <div class="stat-line">
                      <span>Ertragswert / Restschuld (Netto-EK ${formatCompactEUR(netEquity)})</span>
                      <strong>${formatCompactEUR(b.marketValue)} / -${formatCompactEUR(b.debt)}</strong>
                    </div>
                    <div class="stat-line">
                      <span>Steuerfreie Gebäude-AfA</span>
                      <strong class="txt-accent">${(b.afaRateAnnual * 100).toFixed(0)} % p.a. (${formatEUR(Math.round((b.costBasis * 0.8 * b.afaRateAnnual) / 12))}/M.)</strong>
                    </div>

                    <div class="u-grid-2 u-mt-1">
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="adjust-rent" data-val="0.6">
                        Miete +0,60 €/m²
                      </button>
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="fill-vacancy" ${b.vacancyPct <= 0.02 || g.cash < 1600 ? 'disabled' : ''}>
                        ${b.vacancyPct <= 0.02 ? 'Vollvermietet' : 'Neu vermieten (-1,6k €)'}
                      </button>
                      <button type="button" class="btn-soft btn--good" data-action="immo-manage" data-id="${b.id}" data-act="geg-renovate" ${b.renovatedGeg || g.cash < netReno ? 'disabled' : ''}>
                        ${b.renovatedGeg ? 'GEG saniert' : `GEG/KfW (-${formatCompactEUR(netReno)})`}
                      </button>
                      <button type="button" class="btn-soft btn--accent" data-action="immo-manage" data-id="${b.id}" data-act="build-attic" ${b.atticBuilt || !b.canAddAtticUnits || g.cash < b.atticCost ? 'disabled' : ''}>
                        ${b.atticBuilt || !b.canAddAtticUnits ? 'DG ausgebaut' : `+${b.canAddAtticUnits} DG-WE (-${formatCompactEUR(b.atticCost)})`}
                      </button>
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="afa-gutachten" ${b.afaRateAnnual >= 0.04 || g.cash < 2200 ? 'disabled' : ''}>
                        ${b.afaRateAnnual >= 0.04 ? '4%-AfA aktiv' : '4%-AfA-Gutachten (-2,2k €)'}
                      </button>
                      <button type="button" class="btn-soft btn--warn" data-action="immo-manage" data-id="${b.id}" data-act="sell-building">
                        Verkaufen (~+${formatCompactEUR(netEquity)})
                      </button>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>`
      }
    `;
  }

  // 3) 5-PHASEN-BAUTRÄGER & PROJEKTENTWICKLUNG
  return `
    ${kpiStrip}
    ${subNav}

    ${
      g.realEstate.devProjects.length > 0
        ? `<div class="u-stack-md u-mb-4">
            ${g.realEstate.devProjects
              .map((p) => {
                const phaseInfo = BAUTRAEGER_PHASES.find((bp) => bp.phase === p.phase) || BAUTRAEGER_PHASES[0];
                return `
                <div class="white-panel gw-card--selected">
                  <div class="u-between">
                    <div>
                      <strong class="u-text-md">${esc(stripEmojis(p.title))}</strong>
                      <span class="u-text-xs txt-muted"> · ${esc(stripEmojis(p.location))} · ${p.units} WE (${p.livingSqm} m²) · Zielvolumen ${formatCompactEUR(p.targetSaleVolume)}</span>
                    </div>
                    <span class="gw-badge gw-badge--accent">Phase ${p.phase}/5 · ${lex('mabv', `Vorvertrieb ${p.presalePct}%`)}</span>
                  </div>

                  <div class="phase-stepper">
                    ${BAUTRAEGER_PHASES.map(
                      (st) => `
                      <div class="phase-step ${p.phase > st.phase ? 'done' : p.phase === st.phase ? 'active' : ''}">
                        ${p.phase > st.phase ? `${icon('check', 12)} ` : ''}${esc(stripEmojis(st.name))}
                      </div>`
                    ).join('')}
                  </div>

                  <p class="u-text-sm txt-body u-mt-2 u-mb-2">
                    <strong>Aktueller Projektschritt:</strong> ${esc(stripEmojis(phaseInfo.hint))}
                  </p>

                  <div class="u-row">
                    ${
                      p.phase === 1
                        ? `<button type="button" class="btn btn--primary" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="soil-report" ${g.cash < 4500 ? 'disabled' : ''}>
                            Baugrundgutachten beauftragen (-4.500 € · schützt vor Nachträgen)
                          </button>
                          <button type="button" class="btn-soft" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="skip">
                            Ohne Gutachten direkt zum Bauantrag
                          </button>`
                        : p.phase === 2
                          ? `<button type="button" class="btn btn--primary" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="citizen-dialog" ${g.cash < 5500 ? 'disabled' : ''}>
                              Bürgerdialog &amp; §34-Abstimmung (-5.500 € · schnellere Bauzeit &amp; +12% Vorvertrieb)
                            </button>
                            <button type="button" class="btn-soft" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="standard">
                              Regulären Bauantrag einreichen (0 €)
                            </button>`
                          : p.phase === 3
                            ? `<button type="button" class="btn-soft btn--accent" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="presale-push" ${g.cash < 7500 ? 'disabled' : ''}>
                                3D-Exposé &amp; MaBV-Vorvertrieb (-7.500 € · aktuell ${p.presalePct}% / 30%)
                              </button>
                              <button type="button" class="btn btn--primary" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="gu" ${p.presalePct < 30 ? 'disabled' : ''}>
                                Baustart: GU-Festpreis (ab 30%)
                              </button>
                              <button type="button" class="btn-soft btn--good" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="einzel" ${p.presalePct < 30 ? 'disabled' : ''}>
                                Baustart: Einzelvergabe (-9% Baukosten)
                              </button>`
                            : p.phase === 4
                              ? `<div class="gw-callout gw-callout--accent">
                                  <strong>Rohbau &amp; Innenausbau laufen</strong> (${p.contractingMode === 'einzel' ? 'Einzelvergabe' : 'GU-Festpreis'}): noch <strong>${p.buildMonthsLeft} Monat(e)</strong> bis zur Abnahme.
                                </div>`
                              : `<button type="button" class="btn btn--primary" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="weg-single">
                                  WEG-Einzelverkauf (~${formatCompactEUR(p.targetSaleVolume)})
                                </button>
                                <button type="button" class="btn-soft btn--accent" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="global-exit">
                                  Global-Verkauf (~${formatCompactEUR(Math.round(p.targetSaleVolume * 0.91))}${g.legalForm === 'holding' ? ' · §8b steuerfrei' : ''})
                                </button>
                                <button type="button" class="btn-soft btn--good" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="hold-portfolio">
                                  Eigenbestand (${p.units} WE · 5% §7b Neubau-AfA)
                                </button>`
                    }
                  </div>
                </div>`;
              })
              .join('')}
          </div>`
        : ''
    }

    <div class="white-panel">
      <h3 class="u-mt-0">Verfügbare Baugrundstücke &amp; Konversions-Areale (25 % Grundstücks-EK + 5 % Nebenkosten)</h3>
      <div class="immo-deals-grid">
        ${DEV_PLOT_TEMPLATES.map((tpl) => {
          const landEq = Math.round(tpl.landPrice * 0.3);
          const targetVol = tpl.livingSqm * tpl.targetSalePerSqm;
          return `
            <div class="immo-deal-card">
              <div class="u-between-start">
                <div>
                  <strong class="u-text-md">${esc(stripEmojis(tpl.title))}</strong>
                  <div class="u-text-xs txt-muted">${esc(stripEmojis(tpl.location))} · ${tpl.units} WE · ${tpl.livingSqm} m² Wohnfläche</div>
                </div>
                <span class="gw-badge gw-badge--good">KfW +${formatCompactEUR(tpl.kfwQngSubsidy)}</span>
              </div>
              <p class="u-text-xs txt-body u-mt-1 u-mb-1">${esc(stripEmojis(tpl.desc))}</p>
              <div class="stat-line"><span>Grundstück / Baukosten (85% bankfinanziert)</span><strong>${formatCompactEUR(tpl.landPrice)} / ${formatCompactEUR(tpl.constructionBudget)}</strong></div>
              <div class="stat-line"><span>Erwartetes Verkaufsvolumen / Zielmiete</span><strong class="txt-good">~${formatCompactEUR(targetVol)} (${tpl.targetRentPerSqm} €/m²)</strong></div>
              <button type="button" class="btn-cta u-mt-1" data-action="start-bautraeger" data-id="${tpl.id}" ${g.cash < landEq ? 'disabled' : ''}>
                ${icon('building', 14)}<span>Grundstück ankaufen &amp; Phase 1 starten (-${formatEUR(landEq)} EK)</span>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderImmoCompanyView(g, m) {
  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}
      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">${icon('portfolio', 20)} Immobilien-Portfolio, Ankauf &amp; 5-Phasen-Bauträger</h2>
            <span class="u-text-sm txt-muted">
              ${esc(g.companyName)} (${formatLegalFormBadge(g)}) · Kasse <strong>${formatEUR(g.cash)}</strong> · Netto-Immobilienvermögen <strong>${formatEUR(m.netRealEstateEquity)}</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>Zentrale</span></button>
        </div>

        ${renderRealEstatePortfolioSceneSVG(g.realEstate.portfolioBuildings, g.realEstate.devProjects, m.pf)}
        ${renderImmoCompanyHubContent(g, m)}
      </div>
    </div>
  `;
}

function renderEmployeeIdeasPanel(g) {
  const ideas = g.employeeIdeas || [];
  const spinoffs = g.spinoffs || [];
  const wsCooldownLeft = Math.max(0, 3 - (g.month - (g.operations?.lastIdeaWorkshopMonth || -5)));
  const workshopReady = g.employees.length > 0 && wsCooldownLeft === 0 && ideas.length < 4;

  return `
    <div class="white-panel u-mt-3">
      <div class="u-between u-mb-2">
        <div>
          <h3 class="u-m-0">${icon('layers', 16)} Mitarbeiter-Ideenschmiede &amp; Tochter-Ausgründungen</h3>
          <span class="u-text-xs txt-muted">Mitarbeitende entwickeln eigene Produktfunktionen, Tochterfirmen und neue Geschäftsideen.</span>
        </div>
        <button type="button" class="btn-soft btn--accent" data-action="team-idea-workshop" ${!workshopReady || g.cash < 1400 ? 'disabled' : ''}>
          ${wsCooldownLeft > 0 ? `Ideen-Werkstatt in ${wsCooldownLeft} Mon. bereit` : 'Ideen-Werkstatt anstoßen (-1.400 € · 0 AP)'}
        </button>
      </div>

      ${
        ideas.length === 0
          ? `<p class="u-text-xs txt-muted u-mt-1 u-mb-1">
              Aktuell liegen keine offenen Einreichungen vor. Gib Mitarbeitenden in der Personalakte den Ideen-Schwerpunkt, buche Weiterbildungen oder starte oben eine Ideen-Werkstatt.
            </p>`
          : ideas
              .map(
                (idObj) => `
              <div class="idea-proposal-card">
                <div class="u-between">
                  <span class="rank-badge">${esc(stripEmojis(idObj.badge))}</span>
                  <span class="u-text-xs txt-muted">Eingereicht von <strong>${esc(idObj.empName)}</strong></span>
                </div>
                <strong class="u-text-md u-mt-1">${esc(stripEmojis(idObj.title))}</strong>
                <p class="u-text-xs txt-body u-mt-1 u-mb-2">„${esc(stripEmojis(idObj.pitch))}“</p>
                <div class="u-row-tight">
                  ${
                    idObj.kind === 'feature'
                      ? `<button type="button" class="btn btn--primary btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="implement" ${g.cash < idObj.implementCost ? 'disabled' : ''}>
                          Funktion umsetzen (-${formatEUR(idObj.implementCost)} · ${esc(stripEmojis(idObj.effectSummary))})
                        </button>`
                      : idObj.kind === 'spinoff'
                        ? `<button type="button" class="btn btn--primary btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="spinoff-launch" ${g.cash < idObj.spinoffSeedCost ? 'disabled' : ''}>
                            Tochterfirma ausgründen (-${formatEUR(idObj.spinoffSeedCost)} · 45% Anteil · +${formatEUR(idObj.monthlyProfitShare)}/M.)
                          </button>
                          <button type="button" class="btn-soft btn--good btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="spinoff-internal" ${g.cash < idObj.internalCost ? 'disabled' : ''}>
                            Intern als Sparte (-${formatEUR(idObj.internalCost)})
                          </button>`
                        : `<button type="button" class="btn btn--primary btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="venture-license" ${g.cash < idObj.licenseCost ? 'disabled' : ''}>
                            Lizenzmodell starten (-${formatEUR(idObj.licenseCost)} → +${formatEUR(idObj.monthlyLicenseIncome)}/M.)
                          </button>
                          <button type="button" class="btn-soft btn--good btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="venture-sell">
                            Konzept verkaufen (+${formatEUR(idObj.instantSaleBonus)})
                          </button>`
                  }
                  <button type="button" class="btn-soft btn--sm" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="archive">400 € Prämie &amp; ablehnen</button>
                </div>
              </div>`
              )
              .join('')
      }

      ${
        spinoffs.length > 0
          ? `<div class="u-border-top u-stack-sm">
              <strong class="u-text-sm">Aktive Tochterfirmen im Unternehmensverbund</strong>
              ${spinoffs
                .map(
                  (sp) => `
                <div class="gw-callout gw-callout--good u-between">
                  <div class="u-text-xs">
                    <strong>${esc(stripEmojis(sp.name))}</strong> (${sp.equityPct}% Anteil · GF ${esc(sp.founderName)})<br/>
                    <span class="txt-good">Gewinnabführung: <strong>+${formatEUR(sp.monthlyProfitShare)}/Mon.</strong> · Firmenwert: ${formatEUR(sp.valuation)}</span>
                  </div>
                  <button type="button" class="btn-soft btn--warn btn--sm" data-action="sell-spinoff" data-id="${sp.id}">
                    Anteil verkaufen (~+${formatCompactEUR(Math.round(sp.valuation * (sp.equityPct / 100)))})
                  </button>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>
  `;
}

function renderApAndCostRdPanel(g, m) {
  const nextApTier = AP_RD_TIERS.find((t) => t.level === (g.operations?.apRdLevel || 0) + 1) || null;
  const effApCost = nextApTier
    ? Math.round(nextApTier.cost * (1 - Math.min(0.3, m.rolePower.ai * 0.08 + m.devDiscount * 0.5)))
    : 0;
  const { wait: sprintWait, cost: sprintCost } = getAutomationSprint(g, m);

  return `
    <div class="white-panel">
      <h3>${icon('ap', 16)} Zusätzliche Aktionspunkte durch Entwicklung</h3>
      <div class="stat-line">
        <span>Aktuelles monatliches AP-Kontingent</span>
        <strong class="txt-accent u-text-md">${m.maxAp} AP / Monat (${m.baseTeamAp} Basis + ${m.rdApBonus} F&amp;E)</strong>
      </div>

      ${
        nextApTier
          ? `<div class="gw-callout gw-callout--accent u-mt-2 u-mb-2 u-stack-xs">
              <div class="u-between">
                <strong>${esc(stripEmojis(nextApTier.name))}</strong>
                <span class="rank-badge">ab Stufe ${nextApTier.minProductLevel}</span>
              </div>
              <p class="u-text-xs txt-body u-m-0">${esc(stripEmojis(nextApTier.desc))}</p>
              <button type="button" class="btn-cta u-mt-1" data-action="dev-ap-tier" ${g.actionsLeft < 1 || g.productLevel < nextApTier.minProductLevel || g.cash < effApCost ? 'disabled' : ''}>
                Dauerhaft +1 AP/Monat entwickeln (-${formatEUR(effApCost)} · 1 AP)
              </button>
            </div>`
          : `<div class="gw-callout gw-callout--good u-mt-2 u-mb-2 u-text-xs">
              <strong>Maximale F&amp;E-Automatisierung erreicht</strong> (+3 dauerhafte Zusatz-AP jeden Monat aktiv).
            </div>`
      }

      <button type="button" class="btn-soft btn--good u-w-full" data-action="dev-ap-sprint" ${sprintWait || g.cash < sprintCost ? 'disabled' : ''}>
        ${sprintWait ? `Automatisierungs-Sprint in ${sprintWait} Mon. wieder verfügbar` : `Automatisierungs-Sprint für 1 AP (${formatEUR(sprintCost)})`}
      </button>
      <p class="u-text-xs txt-muted u-mt-1">Der Sprint ist alle zwölf Monate möglich. Der Preis steigt nach jeder Nutzung.</p>

      <h3 class="u-mt-4">${icon('wrench', 16)} Dauerhafte Kostensenkung durch F&amp;E (0 AP)</h3>
      <div class="u-stack-sm">
        ${COST_RD_UPGRADES.map((up) => {
          const key = up.id === 'lean_overhead' ? 'leanOverheadLevel' : 'unitEfficiencyLevel';
          const lvl = g.operations?.[key] || 0;
          const cost = Math.round(up.baseCost * Math.pow(1.65, lvl) * (1 - m.devDiscount * 0.5));
          return `
            <div class="gw-card gw-card--sunk u-stack-xs">
              <div class="u-between">
                <strong class="u-text-sm">${esc(stripEmojis(up.name))}</strong>
                <span class="rank-badge">Stufe ${lvl}/${up.maxLevel} (-${Math.round(lvl * up.savingPerLevelPct * 100)}%)</span>
              </div>
              <div class="u-text-xs txt-body">${esc(stripEmojis(up.desc))}</div>
              <div>
                <button type="button" class="btn-soft btn--accent btn--sm" data-action="dev-cost-rd" data-id="${up.id}" ${lvl >= up.maxLevel || g.cash < cost ? 'disabled' : ''}>
                  ${lvl >= up.maxLevel ? 'Maximal optimiert' : `Stufe ${lvl + 1} entwickeln (-${formatEUR(cost)})`}
                </button>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

// ==================== 7C. INTERAKTIVES MONATSKOSTEN- & EFFIZIENZ-COCKPIT ====================
function renderCostsView(g, m) {
  const cb = m.costBreakdown;
  const forecast = m.monthForecast;
  const vm = computeCashVisualModel(g.cash, forecast);
  const totalOut = Math.max(1, cb.totalCashOutflow);
  const pct = (v) => +((v / totalOut) * 100).toFixed(1);

  const officeTotal = cb.hqRent + cb.hqOperatingCost;
  const mktTotal = cb.marketingRecurring + cb.abTestingFee;
  const esgTotal = cb.esgTotalCost + cb.co2Tax;
  const debtTotal = cb.bankLoanInterest + cb.silentMezzanineFee + cb.mortgageInterest + cb.mortgagePrincipal;
  const taxTotal = cb.advisorCost + cb.estimatedMonthlyTax;
  const statusText =
    vm.net >= 0
      ? `Im Plus · Deckung ${vm.coveragePct} %`
      : `Puffer ca. ${String(vm.runwayMonths ?? 0).replace('.', ',')} Mon.`;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">${icon('ledger', 20)} Monatskosten-Aufschlüsselung &amp; Direkt-Steuerung</h2>
            <span class="u-text-sm txt-muted">
              Erwartete Zuflüsse <strong class="txt-good">+${formatEUR(forecast.inflow)}</strong>, Abflüsse <strong class="txt-bad">-${formatEUR(forecast.outflow)}</strong>, Kassenänderung <strong class="${forecast.net >= 0 ? 'txt-good' : 'txt-bad'}">${forecast.net > 0 ? '+' : ''}${formatEUR(forecast.net)}</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>Zentrale</span></button>
        </div>

        <div class="treasury-overview-grid u-mb-3">
          <section class="white-panel u-stack-sm" aria-label="Kassenverlauf und 3-Monats-Prognose">
            <div class="u-between">
              <div>
                <h3 class="u-m-0">Kassenverlauf &amp; 3-Monats-Prognose</h3>
                <span class="u-text-xs txt-muted">Entwicklung bei aktuellem Monatskurs (${vm.net > 0 ? '+' : ''}${formatEUR(vm.net)}/M.)</span>
              </div>
              <span class="treasury-pill treasury-pill--${vm.healthTone}">${statusText}</span>
            </div>
            ${renderCashForecastSVG(g.history, g.cash, vm.net, { compact: false, currentMonth: g.month })}
            <div class="cash-legend">
              <span class="cash-legend__item"><i class="cash-legend__line cash-legend__line--actual" aria-hidden="true"></i>Bisheriger Verlauf</span>
              <span class="cash-legend__item"><i class="cash-legend__line cash-legend__line--proj ${vm.net >= 0 ? 'is-pos' : 'is-neg'}" aria-hidden="true"></i>Erwarteter Trend (+1 bis +3 Mon.)</span>
            </div>
          </section>

          <section class="white-panel u-stack-sm" aria-label="Kasse und Monatsfluss">
            <div class="u-between">
              <h3 class="u-m-0">Kasse &amp; Monatsfluss</h3>
              <span class="treasury-delta ${vm.net >= 0 ? 'is-pos' : 'is-neg'} num">
                ${icon(vm.net >= 0 ? 'trendUp' : 'trendDown', 12)}
                <span>${vm.net > 0 ? '+' : ''}${formatEUR(vm.net)}/M.</span>
              </span>
            </div>
            <div class="treasury-pop-summary">
              <div>
                <span class="u-text-xs txt-muted">Aktuelle Kasse</span>
                <strong class="num">${formatEUR(vm.cash)}</strong>
              </div>
              <div class="treasury-pop-summary__end">
                <span class="u-text-xs txt-muted">Nach Monatsabschluss</span>
                <strong class="num ${vm.projectedCash < 0 ? 'txt-bad' : vm.net >= 0 ? 'txt-good' : ''}">${formatEUR(vm.projectedCash)}</strong>
              </div>
            </div>
            ${renderCashFlowBars(vm)}
            ${
              vm.topEntries.length > 0
                ? `<div class="treasury-entries">
                    <div class="u-text-xs txt-muted u-fw-700">Wichtigste geplante Buchungen</div>
                    ${vm.topEntries
                      .map(
                        (ent) => `<div class="treasury-entry-row">
                          <span>${decisionText(ent.label)}</span>
                          <strong class="num ${ent.amount >= 0 ? 'txt-good' : 'txt-bad'}">${ent.amount > 0 ? '+' : ''}${formatEUR(ent.amount)}</strong>
                        </div>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </section>
        </div>

        <div class="white-panel u-mb-3">
          <div class="u-between">
            <strong>Prozentuale Zusammensetzung deiner ${formatEUR(cb.totalCashOutflow)} Monatsausgaben</strong>
            <span class="u-text-xs txt-good u-fw-700">
              Durch F&amp;E &amp; Gebäude-Ausbau bereits gespart: -${formatEUR(cb.overheadSavedEur + cb.varCostSavedEur + cb.upgradeOpSaving)} / Monat
            </span>
          </div>
          <div class="cost-bar-track" aria-hidden="true">
            <div class="cost-bar-seg cost-seg--personnel" style="width:${pct(cb.totalPersonnelCost)}%;" title="Personal"></div>
            <div class="cost-bar-seg cost-seg--overhead" style="width:${pct(cb.fixedOverhead)}%;" title="Basis-Fixkosten"></div>
            <div class="cost-bar-seg cost-seg--variable" style="width:${pct(cb.variableCosts)}%;" title="Variable Stück-/Objektkosten"></div>
            <div class="cost-bar-seg cost-seg--office" style="width:${pct(officeTotal)}%;" title="Büro & Betrieb"></div>
            <div class="cost-bar-seg cost-seg--marketing" style="width:${pct(mktTotal)}%;" title="Marketing"></div>
            <div class="cost-bar-seg cost-seg--debt" style="width:${pct(debtTotal)}%;" title="Zins & Tilgung"></div>
            <div class="cost-bar-seg cost-seg--tax" style="width:${pct(esgTotal + taxTotal)}%;" title="Steuern & ESG"></div>
          </div>
        </div>

        <div class="room-columns">
          <div>
            <div class="white-panel">
              <h3 class="u-mt-0">Alle Kostenpositionen einzeln prüfen &amp; anpassen</h3>

              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>1. Personal, GF-Gehalt &amp; Lohnnebenkosten (${pct(cb.totalPersonnelCost)}%)</strong>
                  <strong class="txt-bad">-${formatEUR(cb.totalPersonnelCost)} / Mon.</strong>
                </div>
                <div class="u-text-xs txt-body u-mt-1">
                  Team-Brutto: ${formatEUR(cb.grossSalaries)} · GF-Gehalt: ${formatEUR(cb.ceoGross)} · Arbeitgeber-Abgaben (20%): ${formatEUR(cb.payrollTaxes)}${cb.companyCarCost > 0 ? ` · Dienstwagen: ${formatEUR(cb.companyCarCost)}` : ''}
                </div>
                ${
                  g.employees.length > 0
                    ? `<div class="u-stack-xs u-mt-2">
                        ${g.employees
                          .map((emp) => {
                            const empFullCost = Math.round(emp.salary * ((emp.hoursPct || 100) / 100) * 1.2);
                            const sev = Math.round(emp.salary * 0.5);
                            return `
                            <div class="gw-card gw-card--sunk u-between u-text-xs">
                              <span><strong>${esc(emp.name)}</strong> (${emp.hoursPct || 100}%) · inkl. AG-Anteil <strong>-${formatEUR(empFullCost)}/M.</strong></span>
                              <div class="u-row-tight">
                                ${[100, 80, 60]
                                  .map(
                                    (h) => `<button type="button" class="btn-soft btn--sm ${(emp.hoursPct || 100) === h ? 'is-selected' : ''}" data-action="cost-emp-hours" data-emp="${emp.id}" data-hours="${h}">${h}%</button>`
                                  )
                                  .join('')}
                                <button type="button" class="btn-soft btn--bad btn--sm" data-action="emp-dismiss" data-emp="${emp.id}" ${g.cash < sev ? 'disabled' : ''}>Entlassen (Abf. ${formatEUR(sev)})</button>
                              </div>
                            </div>`;
                          })
                          .join('')}
                      </div>`
                    : ''
                }
                ${
                  cb.ceoGross > 0
                    ? `<div class="cost-row-actions">
                        <button type="button" class="btn-soft btn--sm" data-action="cost-cut-ceo" data-val="${Math.max(0, cb.ceoGross - 1000)}">GF-Gehalt -1.000 €</button>
                        <button type="button" class="btn-soft btn--sm" data-action="cost-cut-ceo" data-val="0">GF-Gehalt auf 0 € setzen</button>
                      </div>`
                    : ''
                }
              </div>

              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>2. Basis-Fixkosten &amp; Regionale Infrastruktur (${pct(cb.fixedOverhead)}%)</strong>
                  <strong class="txt-bad">-${formatEUR(cb.fixedOverhead)} / Mon.</strong>
                </div>
                <div class="u-text-xs txt-body u-mt-1">
                  Roh-Fixkosten (${g.markets} Region(en), Infra-Stufe ${g.infraLevel}): ${formatEUR(cb.rawFixedOverhead)} · F&amp;E-Ersparnis: <strong class="txt-good">-${formatEUR(cb.overheadSavedEur)} (-${Math.round(cb.overheadCutPct * 100)}%)</strong>
                </div>
              </div>

              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>3. Variable Stück- &amp; Objektbewirtschaftung (${pct(cb.variableCosts)}%)</strong>
                  <strong class="txt-bad">-${formatEUR(cb.variableCosts)} / Mon.</strong>
                </div>
                <div class="u-text-xs txt-body u-mt-1">
                  ${g.customers} Einheiten × ${m.varCostPerCustomer} €${cb.pfNonRecovCosts > 0 ? ` + Haus-Instandhaltung ${formatEUR(cb.pfNonRecovCosts)}` : ''} · F&amp;E-Ersparnis: <strong class="txt-good">-${formatEUR(cb.varCostSavedEur)} (-${Math.round(cb.varCostCutPct * 100)}%)</strong>
                </div>
              </div>

              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>4. Büromiete &amp; Standort-Nebenkosten (${pct(officeTotal)}%)</strong>
                  <strong class="txt-bad">-${formatEUR(officeTotal)} / Mon.</strong>
                </div>
                <div class="u-text-xs txt-body u-mt-1">
                  Miete: ${formatEUR(cb.hqRent)} + Betriebskosten: ${formatEUR(cb.hqOperatingCost)} ${cb.subleaseIncome > 0 ? `· Gegenrechnung Untervermietung: <strong class="txt-good">+${formatEUR(cb.subleaseIncome)}/M.</strong>` : ''}
                </div>
                <div class="cost-row-actions">
                  ${
                    m.freeDesks > 0
                      ? `<button type="button" class="btn-soft btn--sm ${g.realEstate.subleaseFreeDesks ? 'btn--good' : ''}" data-action="toggle-sublease">
                          ${g.realEstate.subleaseFreeDesks ? `Untervermietung aktiv (+${m.freeDesks * 180} €)` : `${m.freeDesks} freie Plätze untervermieten (+${m.freeDesks * 180} €/M.)`}
                        </button>`
                      : ''
                  }
                  ${
                    !g.realEstate.hqOwned && g.realEstate.hqId !== 'coworking' && m.usedDesks <= 5
                      ? `<button type="button" class="btn-soft btn--sm" data-action="rent-hq" data-id="coworking">Zurück ins Co-Working (650 €/M.)</button>`
                      : ''
                  }
                  ${BUILDING_UPGRADES.filter((u) => u.opSaving > 0 && !g.realEstate.upgrades.includes(u.id))
                    .map(
                      (up) => `
                    <button type="button" class="btn-soft btn--good btn--sm" data-action="buy-upgrade" data-id="${up.id}" ${!g.realEstate.hqOwned || g.cash < up.cost ? 'disabled' : ''}>
                      ${esc(stripEmojis(up.name))} (-${up.opSaving} €/M. sparen · ${g.realEstate.hqOwned ? formatCompactEUR(up.cost) : 'Eigentums-HQ nötig'})
                    </button>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>5. Dauer-Marketing &amp; Konversions-Tests (${pct(mktTotal)}%)</strong>
                  <strong class="txt-bad">-${formatEUR(mktTotal)} / Mon.</strong>
                </div>
                <div class="cost-row-actions">
                  ${
                    cb.marketingRecurring > 0
                      ? `<button type="button" class="btn-soft btn--sm" data-action="cost-cut-mkt" data-val="${Math.floor(cb.marketingRecurring / 2)}">Budget halbieren (${formatEUR(Math.floor(cb.marketingRecurring / 2))})</button>
                         <button type="button" class="btn-soft btn--sm" data-action="cost-cut-mkt" data-val="0">Auf 0 € pausieren</button>`
                      : `<button type="button" class="btn-soft btn--sm" data-action="quick-nav" data-room="hype">Marketing-Pult öffnen</button>`
                  }
                  ${cb.abTestingFee > 0 ? `<button type="button" class="btn-soft btn--sm" data-action="toggle-ab-test">Tests ausschalten (-450 €/M. sparen)</button>` : ''}
                </div>
              </div>

              <div class="cost-row-card u-mb-0">
                <div class="cost-row-head">
                  <strong>6. Kapitaldienst (${formatEUR(debtTotal)}) + Steuern &amp; ESG (${formatEUR(taxTotal + esgTotal)})</strong>
                  <strong class="txt-bad">-${formatEUR(debtTotal + taxTotal + esgTotal)} / Mon.</strong>
                </div>
                <div class="u-text-xs txt-body u-mt-1">
                  Kreditzins: ${formatEUR(cb.bankLoanInterest)} · Hypothek Zins+Tilgung: ${formatEUR(cb.mortgageInterest + cb.mortgagePrincipal)}${cb.silentMezzanineFee > 0 ? ` · Stille Beteiligung: ${formatEUR(cb.silentMezzanineFee)}` : ''} · Kanzlei &amp; Ertragsteuer: ${formatEUR(taxTotal)} · ESG &amp; CO₂: ${formatEUR(esgTotal)}
                </div>
                <div class="cost-row-actions">
                  ${g.bankDebt > 0 ? `<button type="button" class="btn-soft btn--sm" data-action="repay-loan">Bankkredit tilgen (${formatEUR(g.bankDebt)})</button>` : ''}
                  ${g.realEstate.mortgageDebt > 0 ? `<button type="button" class="btn-soft btn--sm" data-action="repay-mortgage" ${g.cash < 5000 ? 'disabled' : ''}>15.000 € Hypothek sondertilgen</button>` : ''}
                  <button type="button" class="btn-soft btn--sm" data-action="quick-bank-tab" data-tab="taxes">Steuer-Hebel anpassen</button>
                </div>
              </div>
            </div>
          </div>

          <div>
            ${renderApAndCostRdPanel(g, m)}
            ${renderEmployeeIdeasPanel(g)}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 8. DETAIL-RÄUME (BRANCHEN-ANGEPASST!) ====================
function resolveRoomSpeaker(room, g, labels) {
  // Externer Steuer- und Kanzleiberater in Kasse & Verträge bleibt immer extern ansprechbar
  if (room.id === 'bank') {
    return {
      name: room.leadName,
      role: 'Steuer- & Kanzleiberatung (extern)',
      avatarHtml: renderCharacterAvatar(room.leadKey, room.leadEmoji, room.leadBg),
      defaultQuote: room.quote
    };
  }
  const roleMap = {
    lab: ['dev', 'ai'],
    hype: ['marketer', 'sales'],
    people: ['support', 'sales'],
    cafe: ['support', 'marketer'],
    scale: ['sales', 'dev'],
    studio: ['marketer', 'ai']
  };
  const preferredRoles = roleMap[room.id] || [];
  const matching = (g.employees || [])
    .filter((e) => preferredRoles.length === 0 || preferredRoles.includes(e.role))
    .sort((a, b) => (b.skill || 0) - (a.skill || 0));
  const assigned = matching[0] || (room.id === 'chef' || room.id === 'impact' ? null : null);

  if (assigned) {
    const roleLabel = labels.roles?.[assigned.role]?.name || STAFF_ROLES.find((r) => r.id === assigned.role)?.name || assigned.role;
    return {
      name: assigned.name,
      role: `${stripEmojis(roleLabel)} · Skill ${assigned.skill}`,
      avatarHtml: renderCharacterAvatar(assigned.avatarSeed),
      defaultQuote: room.quote
    };
  }

  // Solo-Gründer-Ehrlichkeit: Bei 0 passendem Personal arbeitet der Gründer selbst am Schreibtisch!
  const soloHints = {
    lab: 'Du entwickelst hier aktuell selbst in Eigenregie. Stelle Fachkräfte im Team-Raum ein, um Kapazität und Qualität zu steigern.',
    hype: 'Du steuerst Vertrieb und Sichtbarkeit aktuell selbst. Mit Verstärkung im Team wachsen Reichweite und Kundenkapazität spürbar.',
    people: 'Du leitest das Unternehmen aktuell als Solo-Gründer. Deine erste Einstellung bringt sofort +1 Aktionspunkt pro Monat.',
    cafe: 'Du sprichst hier direkt selbst mit deiner Kundschaft und sammelst wertvolles Feedback.',
    chef: 'Alle strategischen Entscheidungen laufen aktuell direkt über deinen Schreibtisch.',
    scale: 'Du planst Wachstum, Büroausbau und neue Märkte direkt in Eigenregie.',
    studio: 'Du betreust Markenauftritt und Öffentlichkeitsarbeit derzeit persönlich.',
    impact: 'Nachhaltigkeit und Gemeinwohl gestaltest du direkt aus der Geschäftsführung heraus.'
  };
  return {
    name: g.founderName || 'Gründer:in',
    role: 'Eigenregie (0 Fachkräfte im Bereich)',
    avatarHtml: renderFounderAvatarWithAge(g.archetypeId, getFounderAgeYears(g), 48),
    defaultQuote: soloHints[room.id] || room.quote
  };
}

function renderRoomDetailView(g, m) {
  const room = TOWER_ROOMS.find((r) => r.id === g.view) || TOWER_ROOMS[0];
  const labels = getSectorLabels(g.ideaId);
  const roomTitle = labels.rooms[room.id]?.name || room.name;
  const speaker = resolveRoomSpeaker(room, g, labels);
  const bubbleText = ui.roomBubbleOverride || speaker.defaultQuote;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <h2 class="u-m-0">${roomIcon(room.id, 20)} ${decisionText(roomTitle)}</h2>
          <button type="button" class="btn-soft" data-action="back-to-tower">${icon('arrowLeft', 14)}<span>Zentrale</span></button>
        </div>

        <section class="room-scene" aria-label="Einblick in den Raum">
          <div class="room-panorama">
            <img src="${room.image}" alt="" class="room-panorama-img kontor-photo-grade" style="object-position:${room.cropPos || '50% 54%'};" />
            ${
              room.hotspots?.length
                ? `<div class="room-panorama-notes" role="group" aria-label="Raum-Hinweise">
                    ${room.hotspots
                      .map((hotspot, idx) => `<button type="button" class="room-panorama-pill" data-action="hotspot-tip" data-tip="${esc(hotspot.tip)}">${icon('info', 13)}<span>Hinweis ${idx + 1}</span></button>`)
                      .join('')}
                  </div>`
                : ''
            }
          </div>
          <div class="room-character-overlay">
            <button type="button" class="room-char-portrait" data-action="show-bubble" aria-controls="room-note" aria-expanded="${!ui.hideBubble}" aria-label="Hinweis von ${esc(speaker.name)}">${speaker.avatarHtml}</button>
            <div class="room-speech-bubble" id="room-note" ${ui.hideBubble ? 'hidden' : ''}>
              <div class="u-between">
                <strong class="u-text-sm">${esc(speaker.name)} <span class="txt-muted">· ${decisionText(speaker.role)}</span></strong>
                <button type="button" class="icon-btn" data-action="hide-bubble" aria-label="Hinweis ausblenden">${icon('close', 14)}</button>
              </div>
              <p class="u-text-sm u-mb-0">${decisionText(bubbleText)}</p>
            </div>
          </div>
        </section>

        ${
          room.id === 'hype' && m.isCapacityOverloaded
            ? `<div class="gw-callout gw-callout--warn u-mb-3 u-text-sm"><strong>Kapazitäts-Engpass (${m.capacityLoadPct} % Auslastung · ${formatNumber(g.customers)} / ${formatNumber(m.supportCapacity)}):</strong> Neukunden werden gedrosselt und Abwanderung steigt. Stelle Verstärkung im Team ein, wechsle in ein größeres Büro oder baue im Raum „Ausbau“ Kapazität zu.</div>`
            : ''
        }

        ${room.id === 'bank' ? renderBankAndTaxAndRealtySection(g, m) : `<div class="room-columns">${renderOtherRoomColumns(room.id, g, m, labels)}</div>`}
      </div>
    </div>
  `;
}

function renderBankAndTaxAndRealtySection(g, m) {
  const tab = g.bankSubTab === 'proptech' ? 'immo-hub' : g.bankSubTab || (g.isRealEstateStartup ? 'immo-hub' : 'funding');
  const subTabsHtml = `
    <div class="subtab-bar" role="group" aria-label="Finanzbereiche">
      <button type="button" class="subtab-pill ${tab === 'immo-hub' ? 'active' : ''}" aria-pressed="${tab === 'immo-hub'}" data-action="set-bank-tab" data-tab="immo-hub">Immobilien und Bau</button>
      <button type="button" class="subtab-pill ${tab === 'taxes' ? 'active' : ''}" aria-pressed="${tab === 'taxes'}" data-action="set-bank-tab" data-tab="taxes">Steuern und Rechtsform</button>
      <button type="button" class="subtab-pill ${tab === 'funding' ? 'active' : ''}" aria-pressed="${tab === 'funding'}" data-action="set-bank-tab" data-tab="funding">Finanzierung</button>
      <button type="button" class="subtab-pill ${tab === 'realestate' ? 'active' : ''}" aria-pressed="${tab === 'realestate'}" data-action="set-bank-tab" data-tab="realestate">Bürostandorte</button>
    </div>
  `;

  if (tab === 'immo-hub' || tab === 'proptech') {
    return `
      ${subTabsHtml}
      ${renderRealEstatePortfolioSceneSVG(g.realEstate.portfolioBuildings, g.realEstate.devProjects, m.pf)}
      ${renderImmoCompanyHubContent(g, m)}
    `;
  }

  if (tab === 'taxes') {
    return `
      ${subTabsHtml}
      <div class="room-columns">
        <div class="white-panel">
          <h3>Steuer- und Finanzamts-Cockpit</h3>
          <div class="stat-line"><span>Rechtsform und Privileg</span><strong>${formatLegalFormBadge(g)}${m.hasGewStExemption ? ' · 0 % GewSt (§ 9 Nr. 1)' : ''}</strong></div>
          <div class="stat-line"><span>Haftungsstatus</span><strong class="${isUnlimitedLiabilityForm(g.legalForm) ? 'txt-bad' : 'txt-good'}">${isUnlimitedLiabilityForm(g.legalForm) ? 'Unbeschränkt (Privatvermögen haftet!)' : 'Beschränkt auf Firmenvermögen'}</strong></div>
          ${g.legalForm === 'ug' ? `<div class="stat-line"><span>Gesetzliche UG-Rücklage (§ 5a GmbHG)</span><strong class="txt-info">${formatEUR(g.taxes.ugLegalReserve || 0)} / 25.000 €</strong></div>` : ''}
          ${isNonProfitForm(g.legalForm) ? `<div class="stat-line"><span>Mittelbindung (gGmbH)</span><strong class="txt-warn">Keine private Gewinnausschüttung</strong></div>` : ''}
          <div class="stat-line"><span>Finanzamt-Compliance</span><strong class="${(ensureTaxOffice(g)?.compliance || 78) < 60 ? 'txt-bad' : 'txt-good'}">${ensureTaxOffice(g)?.compliance || 78} %</strong></div>
          <div class="stat-line"><span>Standort und ${lex('gewerbesteuer', 'Gewerbesteuer-Hebesatz')}</span><strong>${esc(m.hq.city)} (${m.hasGewStExemption ? 'befreit' : `${m.hq.gewerbesteuerHebesatz} %`})</strong></div>
          <div class="stat-line"><span>Effektiver Ertragsteuersatz</span><strong class="txt-accent">${(m.effectiveTaxRate * 100).toFixed(2)} %</strong></div>
          <div class="stat-line"><span>Monatliche ${lex('afa', 'Gebäude- und Hardware-AfA')}</span><strong class="txt-good">-${formatEUR(m.totalMonthlyAfa)} steuerfrei</strong></div>
          <div class="stat-line"><span>Aktiver ${lex('verlustvortrag', 'Verlustvortrag')}</span><strong class="txt-good">${formatEUR(g.taxes.lossCarryforward)}</strong></div>
          <div class="stat-line"><span>Gebildeter ${lex('iab', 'Investitionsabzugsbetrag (IAB)')}</span><strong class="txt-good">${formatEUR(g.taxes.iabReserve)}</strong></div>
          <div class="stat-line"><span>3-Objekt-Zähler (Grundstückshandel)</span><strong>${g.taxes.soldObjectsCount} / 3 Verkäufe</strong></div>
          <div class="stat-line"><span>Quartals-Zahllast / Rücklage</span><span class="num"><strong class="txt-bad">${formatEUR(g.taxes.accruedTaxDue)}</strong> / <strong class="txt-good">${formatEUR(g.taxes.taxReserve)}</strong></span></div>

          <section class="gw-card gw-card--sunk u-stack-xs u-mt-3">
            <strong class="u-text-sm">Gesellschaftsstruktur steuerlich umwandeln</strong>
            <div class="u-row-tight">
              <button type="button" class="btn-soft btn--good" data-action="upgrade-legal" data-form="vvgmbh" ${g.legalForm === 'vvgmbh' || g.legalForm === 'holding' || g.cash < 1800 ? 'disabled' : ''}>
                ${lex('vvgmbh', 'vvGmbH (§ 9 Nr. 1: 0 % GewSt)')} · -1.800 €
              </button>
              <button type="button" class="btn-soft btn--accent" data-action="upgrade-legal" data-form="holding" ${g.legalForm === 'holding' || g.cash < 3200 ? 'disabled' : ''}>
                Holding-Struktur (§ 8b: 95 % Exit steuerfrei) · -3.200 €
              </button>
            </div>
          </section>
        </div>

        <div class="white-panel u-stack-md">
          <h3 class="u-m-0">Steuer-Hebel und Kanzlei</h3>
          <button type="button" class="switch" role="switch" aria-checked="${Boolean(g.taxes.autoReserve)}" data-action="toggle-tax-reserve">
            <span class="switch__text">Automatische monatliche Steuerrücklage<small>Legt laufende Ertragsteuern monatlich für die Quartalszahlung zurück.</small></span>
            <span class="switch__track" aria-hidden="true"></span>
          </button>

          <div class="u-row-tight">
            <button type="button" class="btn-soft btn--good" data-action="claim-rnd" ${m.rndRefundAvailable < 250 ? 'disabled' : ''}>
              ${formatEUR(m.rndRefundAvailable)} Forschungszulage abrufen
            </button>
            <button type="button" class="btn-soft" data-action="form-iab" ${g.taxes.iabReserve >= 60000 ? 'disabled' : ''}>
              +15.000 € IAB-Steuerrücklage (§ 7g)
            </button>
          </div>

          <div class="u-stack-sm">
            ${TAX_ADVISOR_TIERS.map((tier) => `<button type="button" class="mode-choice ${g.taxes.advisorTier === tier.id ? 'active-casual' : ''}" data-action="set-tax-advisor" data-tier="${tier.id}"><div class="u-between"><strong>${decisionText(tier.name)}</strong><strong class="num">${tier.monthlyFee > 0 ? `-${formatEUR(tier.monthlyFee)}/M.` : '0 €'}</strong></div><div class="u-text-xs txt-body">${decisionText(tier.desc)}</div></button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (tab === 'realestate') {
    return `
      ${subTabsHtml}
      <div class="room-columns">
        <div class="white-panel">
          <h3>Hauptquartier und Nachbeleihung</h3>
          <div class="stat-line"><span>Aktuelles Objekt</span><strong>${decisionText(m.hq.name)} (${g.realEstate.hqOwned ? 'Eigentum' : 'Miete'})</strong></div>
          <div class="stat-line"><span>Belegte Plätze</span><strong>${m.usedDesks} / ${m.hq.maxDesks}</strong></div>
          <div class="stat-line"><span>Immobilienwert / Hypothek</span><strong>${formatCompactEUR(m.totalRealEstateValue)} / -${formatCompactEUR(m.totalMortgageDebt)}</strong></div>
          <div class="stat-line"><span>Laufende Mieteinnahmen</span><strong class="txt-good">+${formatEUR(m.totalRentalIncome)} / Mon.</strong></div>

          <button type="button" class="switch u-mt-3" role="switch" aria-checked="${Boolean(g.realEstate.subleaseFreeDesks)}" data-action="toggle-sublease">
            <span class="switch__text">Freie Schreibtische (${m.freeDesks}) untervermieten<small>+${m.freeDesks * 180} €/Monat laufende Mieteinnahme.</small></span>
            <span class="switch__track" aria-hidden="true"></span>
          </button>

          <div class="u-row-tight u-mt-3">
            ${g.realEstate.hqOwned ? `<button type="button" class="btn-soft" data-action="repay-mortgage" ${g.cash < 5000 || g.realEstate.mortgageDebt <= 0 ? 'disabled' : ''}>15.000 € Sondertilgung</button>` : ''}
            ${g.realEstate.hqOwned || m.pf.buildingCount > 0 ? '<button type="button" class="btn-soft btn--good" data-action="refinance-re">Wertzuwachs nachbeleihen</button>' : ''}
          </div>

          <h4 class="modal-section-lbl">Energetischer und sozialer Gebäude-Ausbau</h4>
          <div class="u-stack-xs">
            ${BUILDING_UPGRADES.map((up) => {
              const inst = g.realEstate.upgrades.includes(up.id);
              return `<div class="gw-card gw-card--sunk u-between"><div><strong class="u-text-sm">${decisionText(up.name)}</strong><div class="u-text-xs txt-body">${decisionText(up.desc)}</div></div><button type="button" class="btn-soft" data-action="buy-upgrade" data-id="${up.id}" ${!g.realEstate.hqOwned || inst || g.cash < up.cost ? 'disabled' : ''}>${inst ? 'Installiert' : formatCompactEUR(up.cost)}</button></div>`;
            }).join('')}
          </div>
        </div>

        <div class="white-panel">
          <h3>Gewerbe-Standorte (20 % Eigenkapital + 5 % Nebenkosten)</h3>
          <div class="u-stack-sm">
            ${HQ_PROPERTIES.map((p) => {
              const isCurr = g.realEstate.hqId === p.id;
              const downNeed = p.purchasePrice ? Math.round(p.purchasePrice * 0.25) : 0;
              return `<article class="gw-card ${isCurr ? 'gw-card--selected' : 'gw-card--sunk'} u-stack-xs"><div class="u-between"><strong>${decisionText(p.name)} (${p.maxDesks} Pl.)</strong><span class="gw-badge">Hebesatz ${p.gewerbesteuerHebesatz} %</span></div><div class="u-text-xs txt-body">${decisionText(p.desc)}</div><div class="u-row-tight"><button type="button" class="btn-soft" data-action="rent-hq" data-id="${p.id}" ${isCurr && !g.realEstate.hqOwned ? 'disabled' : ''}>${isCurr && !g.realEstate.hqOwned ? 'Gemietet' : `Mieten (${formatEUR(p.monthlyRent)}/M.)`}</button>${p.purchasePrice ? `<button type="button" class="btn-soft btn--good" data-action="buy-hq" data-id="${p.id}" ${(isCurr && g.realEstate.hqOwned) || g.cash < downNeed ? 'disabled' : ''}>${isCurr && g.realEstate.hqOwned ? 'Eigentum' : `Kaufen (ab ${formatCompactEUR(downNeed)})`}</button>` : ''}</div></article>`;
            }).join('')}
          </div>

          <h4 class="modal-section-lbl">Kleine Beikauf-Einheiten</h4>
          <div class="u-stack-xs">
            ${INVESTMENT_PROPERTIES.map((ip) => {
              const owned = g.realEstate.investmentProps.some((o) => o.id === ip.id);
              const ek = Math.round(ip.price * 0.3);
              return `<div class="gw-card gw-card--sunk u-between"><div><strong>${decisionText(ip.name)}</strong> <span class="txt-good u-fw-700 num">+${formatEUR(ip.monthlyRentIncome)}/M.</span></div><button type="button" class="btn-soft" data-action="buy-inv-prop" data-id="${ip.id}" ${owned || g.cash < ek ? 'disabled' : ''}>${owned ? 'Im Bestand' : `Ab ${formatCompactEUR(ek)}`}</button></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const noAp = g.actionsLeft <= 0;
  const nextInboundEarliest = Math.max(12, (g.investorState?.lastInboundOfferMonth || 0) + 12);
  return `
    ${subTabsHtml}
    <div class="gw-callout gw-callout--info u-mb-4 u-text-sm">
      <strong>Investoren-Rhythmus:</strong> Unaufgeforderte Anfragen treffen höchstens einmal im Jahr ein (frühestens ab Monat ${nextInboundEarliest} und 200.000 € Bewertung). Gezielte Ansprachen sind hier jederzeit möglich.
    </div>

    <div class="room-columns">
      <div class="white-panel">
        <h3>Aktiv nach Investoren suchen (1 AP)</h3>
        <div class="u-stack-sm u-mb-4">
          ${INVESTOR_SEARCH_PROFILES.map((prof) => {
            const lockedVal = m.valuation < prof.minValuation;
            return `
              <article class="gw-card gw-card--sunk u-stack-xs">
                <div class="u-between">
                  <strong>${decisionText(prof.name)}</strong>
                  <span class="gw-badge">${prof.isSilent ? '0 % Anteilsabgabe' : `Ticket ab ${formatCompactEUR(prof.minTicket)}`}</span>
                </div>
                <p class="u-text-xs txt-body u-m-0">${decisionText(prof.desc)}</p>
                <div>
                  <button type="button" class="btn-soft btn--accent" data-action="search-investor" data-profile="${prof.id}" ${noAp || lockedVal || g.cash < prof.searchCost || g.investorRoundsDone >= 5 ? 'disabled' : ''}>
                    ${lockedVal ? `Ab ${formatCompactEUR(prof.minValuation)} Bewertung` : `Ansprache starten (-${formatEUR(prof.searchCost)} · 1 AP)`}
                  </button>
                </div>
              </article>`;
          }).join('')}
        </div>

        <h3>Gesellschafter-Struktur (${lex('captable', 'Cap Table')})</h3>
        ${renderCapTablePieSVG(g.capTable)}
        <button type="button" class="btn btn--secondary btn--good u-w-full u-mt-3" data-action="trigger-exit">Unternehmen verkaufen (${formatCompactEUR(m.founderStakeValue)})</button>
      </div>
      <div class="white-panel">
        <h3>Bewertung und Kreditlinie</h3>
        <div class="stat-line"><span>${lex('bewertung', 'Unternehmensbewertung')}</span><strong class="u-text-md">${formatCompactEUR(m.valuation)}</strong></div>
        <div class="stat-line"><span>Davon Netto-Immobilienvermögen</span><strong class="txt-good">${formatEUR(m.netRealEstateEquity)}</strong></div>
        ${m.spinoffEquityValue > 0 ? `<div class="stat-line"><span>Davon Tochter-Spin-offs (45 %)</span><strong class="txt-accent">${formatEUR(m.spinoffEquityValue)}</strong></div>` : ''}
        <div class="stat-line"><span>Dein Anteilswert</span><strong class="txt-accent">${formatEUR(m.founderStakeValue)}</strong></div>
        <div class="stat-line"><span>GründerWerk-Index</span><strong class="txt-warn">${formatNumber(m.gruenderWerkIndex)} Pkt.</strong></div>
        <div class="gw-callout gw-callout--accent u-text-xs u-mt-3 num">
          <div class="u-fw-700 u-mb-1">Bewertungs-Formel</div>
          Operativ (${formatCompactEUR(m.revenue * 12)}/J. × ${m.industryMultiple}x Multiple × ${m.growthMult}x Wachstum × ${m.hypeMult}x Strahlkraft) + Kasse (${formatCompactEUR(Math.max(0, g.cash))}) + Immo-Netto (${formatCompactEUR(m.netRealEstateEquity)})${m.spinoffEquityValue > 0 ? ` + Spin-offs (${formatCompactEUR(m.spinoffEquityValue)})` : ''} = <strong>${formatCompactEUR(m.valuation)}</strong>
        </div>
        <section class="gw-card gw-card--sunk u-stack-sm u-mt-3">
          <strong class="u-text-sm">Betriebsmittel- und Objektkreditlinie (Verfügbar: ${formatEUR(m.availableCredit)})</strong>
          <div class="u-row-tight">
            <button type="button" class="btn-soft" data-action="take-loan" data-amt="10000" ${m.availableCredit < 10000 ? 'disabled' : ''}>+10.000 €</button>
            <button type="button" class="btn-soft" data-action="take-loan" data-amt="50000" ${m.availableCredit < 50000 ? 'disabled' : ''}>+50.000 €</button>
            ${m.availableCredit > 0 && m.availableCredit < 50000 ? `<button type="button" class="btn-soft" data-action="take-loan" data-amt="${m.availableCredit}">Restrahmen (+${formatEUR(m.availableCredit)})</button>` : ''}
            ${g.bankDebt > 0 ? `<button type="button" class="btn-soft" data-action="repay-loan">Tilgen (${formatEUR(g.bankDebt)})</button>` : ''}
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderRoomActionResult(g, roomId) {
  const result = g.lastRoomAction;
  if (result?.roomId !== roomId || result.month !== g.month) return '';
  return `<section class="gw-callout gw-callout--info u-stack-xs u-mt-3" id="room-action-result" tabindex="-1" aria-label="Ergebnis der letzten Aktion">
    <strong>${esc(stripEmojis(result.title))}</strong>
    ${result.summary ? `<p class="u-m-0">${esc(stripEmojis(result.summary))}</p>` : ''}
    <dl class="room-action-kpis">
      ${(result.kpis || []).map(({ label, value }) => `<div><dt>${esc(stripEmojis(label))}</dt><dd>${esc(stripEmojis(value))}</dd></div>`).join('')}
    </dl>
  </section>`;
}

function renderOtherRoomColumns(roomId, g, m, labels) {
  const noAp = g.actionsLeft <= 0;

  // FEINGRANULARES MARKETING- / VERMARKTUNGS-STEUERPULT!
  if (roomId === 'hype') {
    const mk = g.marketing;
    const creatorCost = g.archetypeId === 'reichweiten-profi' ? 7500 : 10000;
    const introCost = getIntroCampaignCost(g);
    return `
      <div class="white-panel">
        <h3>Monatliches Marketing</h3>
        <div class="gw-card gw-card--sunk u-stack-sm">
          <div class="slider-control-row">
            <label for="rng-mkt-budget"><strong>Monatsbudget</strong></label>
            <input id="rng-mkt-budget" type="range" min="0" max="30000" step="500" value="${mk.monthlyBudget}" />
            <strong id="lbl-mkt-budget">${formatEUR(mk.monthlyBudget)}</strong>
          </div>

          <details class="room-options" id="marketing-options" ${ui.marketingOptionsOpen ? 'open' : ''}>
          <summary>Kanäle und Positionierung</summary>
          ${MARKETING_CHANNELS.map(
            (ch) => `
            <div class="slider-control-row">
              <label for="channel-${ch.id}" title="${decisionText(ch.desc)}">${decisionText(labels.channels?.[ch.id] || ch.name.split(' (')[0])}</label>
              <input id="channel-${ch.id}" class="rng-mkt-weight" data-ch="${ch.id}" type="range" min="0" max="100" step="5" value="${mk.weights[ch.id]}" />
              <strong id="lbl-w-${ch.id}">${mk.weights[ch.id]}</strong>
            </div>`
          ).join('')}

          <div class="u-row u-mt-2" role="group" aria-label="Positionierung">
            ${[
              { id: 'value', label: g.isRealEstateStartup ? 'Bezahlbarer Wohnraum' : 'Preis-Leistung' },
              { id: 'quality', label: g.isRealEstateStartup ? 'Bauqualität' : 'Produktqualität' },
              { id: 'green', label: g.isRealEstateStartup ? 'Klimafreundliches Quartier' : 'Nachhaltigkeit' }
            ]
              .map(
                (pos) => `
              <button type="button" class="btn-soft" aria-pressed="${mk.positioningFocus === pos.id}" data-action="set-mkt-pos" data-pos="${pos.id}">
                ${pos.label}
              </button>`
              )
              .join('')}
            <button type="button" class="btn-soft" aria-pressed="${mk.abTestingActive}" data-action="toggle-ab-test">
              ${g.isRealEstateStartup ? '3D-Staging' : 'A/B-Tests'} · 450 €/Monat
            </button>
          </div>
          </details>

          <button type="button" class="btn btn--primary" data-action="save-mkt-config">
            Budget und Kanal-Mix übernehmen
          </button>
        </div>

        ${
          mk.lastMonthReport
            ? `
          <div class="gw-callout gw-callout--info u-text-sm u-mt-3">
            ${mk.lastMonthReport.directCust} Direktabschlüsse, ${mk.lastMonthReport.funnelLeads} Interessenten im letzten Monat.
          </div>`
            : ''
        }
      </div>

      <div class="white-panel">
        <h3>Sofort-Kampagnen</h3>
        <p class="u-text-sm txt-muted">1 AP je Kampagne. Aktuell ${g.demandFunnel} Interessenten.</p>
        <div class="method-grid-2">
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="social" ${noAp || g.cash < introCost ? 'disabled' : ''}>
            <strong>${g.isRealEstateStartup ? 'Exposé bewerben' : 'ClipStrom-Impuls'}</strong>
            <span class="method-cost">-${formatEUR(introCost)}</span>
            <span class="u-text-xs">Neue Interessenten und +12 Strahlkraft</span>
          </button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="ki-ads" ${noAp || g.cash < 8000 ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? 'Eigentümer anschreiben' : 'Kampagne für direkte Abschlüsse'}</strong><span class="method-cost">-8.000 €</span></button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="influencer" ${noAp || g.cash < creatorCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? 'Architektur-Reportage' : 'Creator-Kooperation'}</strong><span class="method-cost">-${formatEUR(creatorCost)}</span><span class="u-text-xs">+22 Strahlkraft</span></button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="global" ${noAp || g.cash < 35000 || g.markets < 2 ? 'disabled' : ''}><strong>Überregional werben</strong><span class="method-cost">-35.000 €</span>${g.markets < 2 ? '<span class="u-text-xs">Ab zwei Regionen</span>' : ''}</button>
        </div>
        ${renderRoomActionResult(g, roomId)}
      </div>
    `;
  }

  // TALENT- / BAU- & HAUSVERWALTUNGS-TEAM
  if (roomId === 'people') {
    const filteredApps = ui.peopleRoleFilter === 'all' ? g.applicantPool : g.applicantPool.filter((a) => a.role === ui.peopleRoleFilter);
    const devTarget = Math.max(1, Math.ceil(g.productLevel / 8));
    const roleLabel = (rId) => labels.roles?.[rId] || STAFF_ROLES.find((x) => x.id === rId) || STAFF_ROLES[0];
    const satInfo = m.satisfactionInfo || { sat: 78, trend: 0, label: 'Stabil' };
    return `
      <div class="white-panel">
        <h3>Team · ${g.employees.length} Mitarbeitende</h3>
        <div class="gw-card gw-card--sunk u-mb-3">
          <div class="stat-line"><span>Kundenzufriedenheit</span><strong class="${satInfo.sat < 55 ? 'txt-bad' : ''}">${satInfo.sat} %</strong></div>
          <div class="stat-line"><span>Betreuungskapazität</span><strong>${m.supportCapacity} für ${g.customers} Kunden</strong></div>
          <div class="stat-line"><span>Belegte Büroplätze</span><strong>${m.usedDesks} von ${m.hq.maxDesks}</strong></div>
          <div class="stat-line"><span>${decisionText(roleLabel('dev').short)} · Richtwert</span><strong>${m.roleCounts.dev} von ${devTarget}</strong></div>
          ${g.customers > m.supportCapacity ? '<p class="u-text-sm txt-bad u-mb-0">Die Betreuung ist ausgelastet. Neukunden kommen langsamer hinzu und bestehende Kunden gehen häufiger.</p>' : ''}
        </div>
        ${
          g.employees.length === 0
            ? '<p class="u-text-sm txt-muted">Du arbeitest noch allein. In den Bewerbungen findest du Gehälter und mögliche Vertragsformen.</p>'
            : `<div class="emp-roster-list">${g.employees
                .map((emp) => {
                  const rTitle = emp.customTitle || roleLabel(emp.role).name;
                  const senObj = SENIORITY_LEVELS[emp.seniority] || SENIORITY_LEVELS[0];
                  return `<article class="emp-card"><div class="emp-avatar">${renderCharacterAvatar(emp.avatarSeed)}</div><div class="emp-body"><div class="u-row-tight"><strong>${esc(emp.name)}</strong> ${emp.isTemp ? `<span class="gw-badge gw-badge--warn">Zeitarbeit · ${formatCompactEUR(emp.salary)}/M.</span>` : `<span class="gw-badge">${esc(senObj.title)}</span>`} <span class="u-text-xs txt-muted">${decisionText(rTitle)} (${emp.hoursPct || 100} %)</span></div><div class="u-text-xs num">Fachkraft <strong>${emp.skill}</strong> · Laune <strong>${emp.morale} %</strong> · Stress <strong>${emp.stress} %</strong> · Kraft <strong>${getEmployeePower(emp)}x</strong></div><div class="u-text-xs ${emp.wishFulfilled ? 'txt-good' : 'txt-muted'}">${emp.wishFulfilled ? 'Wunsch erfüllt' : decisionText(emp.wishText || '')}</div></div><div class="u-row-tight">${emp.isTemp ? `<button type="button" class="btn-soft btn--bad" data-action="end-temp" data-emp="${emp.id}">Beenden</button>` : ''}<button type="button" class="btn-soft btn--accent" data-action="open-emp-dossier" data-emp="${emp.id}">Akte</button></div></article>`;
                })
                .join('')}</div>`
        }
        ${renderEmployeeIdeasPanel(g)}
      </div>

      <div class="white-panel">
        <h3>Initiativbewerbungen (${g.applicantPool.length})</h3>
        <p class="u-text-xs txt-muted">Eine Einstellung kostet einmalig 900 € und 1 AP. Die Beträge bei den Verträgen zeigen die monatlichen Arbeitgeberkosten.</p>
        ${!g.job.employed && g.employees.length === 0 ? '<p class="u-text-xs txt-muted">Mit der ersten Einstellung erhältst du sofort einen zusätzlichen Aktionspunkt und jeden Monat mehr Spielraum.</p>' : ''}
        <div class="u-row u-mb-3" role="group" aria-label="Bewerbungen nach Aufgaben filtern">
          <button type="button" class="chip" aria-pressed="${ui.peopleRoleFilter === 'all'}" data-action="filter-role" data-role="all">Alle</button>
          ${STAFF_ROLES.map((role) => `<button type="button" class="chip" aria-pressed="${ui.peopleRoleFilter === role.id}" data-action="filter-role" data-role="${role.id}">${decisionText(roleLabel(role.id).short)}</button>`).join('')}
        </div>
        <div class="emp-roster-list">
          ${filteredApps.length === 0
            ? '<p class="u-text-sm txt-muted">Keine passende Bewerbung. Im nächsten Monat kommen neue Bewerbungen hinzu.</p>'
            : filteredApps
                .slice(0, 5)
                .map((app) => {
                  const blocked = noAp || g.cash < 900 || m.usedDesks + 1 > m.hq.maxDesks;
                  return `<article class="gw-card u-stack-xs" data-applicant-role="${esc(app.role)}">
                    <strong>${esc(app.name)}</strong>
                    <span class="u-text-xs txt-muted">${esc(roleLabel(app.role).name)} · ${esc(SENIORITY_LEVELS[app.seniority].title)} · Fachkenntnis ${app.skill}</span>
                    <div class="applicant-contracts">
                      ${getApplicantContracts(app).map((offer) => `<button type="button" class="btn-soft" data-action="hire-applicant" data-contract="${offer.id}" data-id="${esc(app.id)}" ${blocked ? 'disabled' : ''}>
                        ${offer.label} · ${formatEUR(offer.employerCost)}/M.
                      </button>`).join('')}
                    </div>
                  </article>`;
                })
                .join('')}
        </div>

        <section class="gw-callout gw-callout--warn u-stack-xs u-mt-4">
          <strong class="u-text-sm">Zeitarbeitsfirma (sofort verfügbar · 2,3× Gehalt · 600 € Vermittlung)</strong>
          <p class="u-text-xs txt-body u-m-0">Deutlich teurer als Festangestellte, dafür ohne Wartezeit einsetzbar und jederzeit beendbar.</p>
          <div class="u-row-tight">
            ${STAFF_ROLES.map((r) => {
              const tempSal = Math.round((r.baseSalary * 2.3) / 50) * 50;
              return `<button type="button" class="btn-soft btn--warn btn--sm" data-action="hire-temp" data-role="${r.id}" ${g.cash < 600 || m.usedDesks >= m.hq.maxDesks ? 'disabled' : ''}>${decisionText(roleLabel(r.id).short)} (${formatCompactEUR(tempSal)}/M.)</button>`;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  if (roomId === 'chef') {
    return `
      <div class="u-stack-md">
        ${
          g.job.employed
            ? `<section class="gw-callout gw-callout--warn u-stack-sm">
                <h3 class="u-m-0">Gründen neben dem Hauptberuf</h3>
                <p class="u-text-sm txt-body u-m-0">
                  Du bist noch bei <strong>${esc(g.job.employerName)}</strong> (${g.job.hoursPct} %) angestellt. Dein Gehalt speist dein Erspartes (aktuell <strong>${formatEUR(g.privateLife.savings)}</strong>).
                </p>
                <div class="u-row-tight">
                  <button type="button" class="btn-soft" data-action="open-view" data-view="job">Hauptberuf verwalten</button>
                  <button type="button" class="btn-soft btn--good" data-action="open-quit-modal">Hauptberuf kündigen (Vollzeit)</button>
                </div>
              </section>`
            : ''
        }
        ${
          g.isRealEstateStartup
            ? `<section class="gw-callout gw-callout--good u-stack-sm">
                <h3 class="u-m-0">Objekt-Mietspiegel und Hausbestand</h3>
                <p class="u-text-sm txt-body u-m-0">
                  Eigene Nettokaltmieten: <strong>+${formatEUR(m.pf.monthlyColdRent)}/Mon.</strong> aus <strong>${m.pf.totalUnits} Wohneinheiten</strong> (DSCR ${m.pf.dscr}x). Mieten pro Haus passt du im Portfolio-Zentrum an.
                </p>
                <div>
                  <button type="button" class="btn btn--primary" data-action="open-immo-hub">
                    Hausbestand und Mieten öffnen
                  </button>
                </div>
              </section>`
            : ''
        }
        <div class="white-panel">
          <h3>${g.isRealEstateStartup ? 'Hausverwaltungs- und Service-Mandate' : `${decisionText(labels.priceNoun)}-Rechnung`}</h3>
          <div class="stat-line"><span>Aktueller ${decisionText(labels.priceNoun)}</span><strong>${g.price} €/Monat</strong></div>
          <div class="stat-line"><span>Operativer Erlös (${g.customers} × ${g.price} €)</span><strong class="txt-accent">${formatEUR(m.revenue)}/Mon.</strong></div>
          <div class="stat-line"><span>Variable Stückkosten</span><strong class="txt-bad">-${m.varCostPerCustomer} €</strong></div>
          <div class="stat-line"><span>Deckungsbeitrag je Einheit</span><strong class="txt-good">+${m.contributionPerCustomer} €</strong></div>
          <div class="stat-line"><span>Langzeitwert (${lex('ltv', 'LTV')})</span><strong>${formatEUR(m.ltv)}</strong></div>
          <div class="stat-line"><span>Mitbewerber (${esc(g.rival.name)})</span><strong>${g.rival.active ? `${g.rival.price} € · Stufe ${g.rival.productLevel}` : 'Übernommen'}</strong></div>
        </div>
      </div>

      <div class="white-panel">
        <h3>${decisionText(labels.priceNoun)} anpassen (0 AP)</h3>
        <div class="method-grid-2">
          <button type="button" class="method-card" data-action="price-pct" data-pct="-0.2"><strong>-20 % Einstieg</strong><span class="method-cost free">kostenlos</span></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="-0.1"><strong>-10 % Nachlass</strong><span class="method-cost free">kostenlos</span></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="0.1"><strong>+10 % Anhebung</strong><span class="method-cost free">kostenlos</span></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="0.2"><strong>+20 % Premium</strong><span class="method-cost free">kostenlos</span></button>
        </div>
      </div>
    `;
  }

  if (roomId === 'lab') {
    const costs = getDevelopmentCosts(m);
    const canDevelop = !noAp && g.productLevel < SCALING_CAPS.productLevel;
    const lm = labels.labMethods || {
      'quick-hack': { title: 'Schnellschuss', desc: '+1 Stufe. Bei einem Fehler geht sie am Monatsende verloren.' },
      'solid-build': { title: 'Saubere Architektur', desc: '+1 Stufe. Behebt offene Entwicklungsfehler dieses Monats.' },
      research: { title: 'Forschung', desc: 'Je nach Ergebnis bis zu zwei Stufen oder mehr Wissen.' },
      vibecoding: { title: 'KI-Paarprogrammierung', desc: '+1 Stufe und +6 Strahlkraft. Fehler können Kundenzufriedenheit kosten.' }
    };
    return `
      <div>
        <div class="white-panel">
          <h3>${decisionText(labels.productNoun)}</h3>
          <div class="stat-line"><span>Aktueller Stand</span><strong>${decisionText(getProductStageName(g.productLevel, g.ideaId))} · Stufe ${g.productLevel}</strong></div>
          <p class="u-text-sm txt-muted">${decisionText(getNextStageInfo(g.productLevel, g.ideaId))}</p>
          <div class="stat-line"><span>Abwanderungsrate (${lex('churn', 'Churn')})</span><strong>${Math.round(m.churnRate * 100)} % / Mon.</strong></div>
          <div class="stat-line"><span>Ersparnis durch das Team</span><strong class="txt-accent">${Math.round(m.devDiscount * 100)} %</strong></div>
        </div>
        ${renderEmployeeIdeasPanel(g)}
      </div>
      <div class="u-stack-md">
        <div class="white-panel">
          <h3>Entwicklungsmethode (1 AP)</h3>
          <div class="method-grid-2">
            ${Object.entries(costs).map(([id, cost]) => `<button type="button" class="method-card" data-action="room-act" data-room="lab" data-id="${id}" ${!canDevelop || g.cash < cost ? 'disabled' : ''}>
              <strong>${decisionText(lm[id].title)}</strong><span class="method-cost">-${formatEUR(cost)}</span>
              <span class="u-text-xs">${decisionText(lm[id].desc)}</span>
            </button>`).join('')}
          </div>
          ${renderRoomActionResult(g, roomId)}
        </div>
        ${renderApAndCostRdPanel(g, m)}
      </div>
    `;
  }

  if (roomId === 'cafe') {
    return `
      <div class="white-panel u-stack-sm">
        <h3 class="u-m-0">${g.isRealEstateStartup ? 'Stimmen von Eigentümern und Mietern' : 'Stimmen deiner Kundschaft'}</h3>
        ${g.cafeQuotes.length === 0 ? `<p class="txt-muted u-text-sm u-m-0">${g.isRealEstateStartup ? 'Knüpfe kostenlose Kontakte für provisionsfreie Off-Market-Häuser.' : 'Sprich kostenlos mit Gästen für deine ersten Kunden.'}</p>` : g.cafeQuotes.slice(0, 4).map((q) => `<blockquote class="gw-card gw-card--sunk u-m-0 u-text-sm u-italic">${decisionText(q)}</blockquote>`).join('')}
      </div>
      <div class="white-panel u-stack-sm">
        <h3 class="u-m-0">${g.isRealEstateStartup ? 'Eigentümer- und Mieter-Dialog' : 'Kundendialog starten'}</h3>
        <button type="button" class="btn btn--primary" data-action="room-act" data-room="cafe" data-id="talk-customers" ${noAp ? 'disabled' : ''}>${g.isRealEstateStartup ? 'Off-Market-Gespräch führen (kostenlos · 1 AP)' : 'Mit Kundschaft sprechen (kostenlos · 1 AP)'}</button>
        ${renderRoomActionResult(g, roomId)}
      </div>
    `;
  }

  if (roomId === 'impact') {
    return `
      <div class="white-panel">
        <h3>Gemeinwohl und Klimabilanz</h3>
        <div class="stat-line"><span>Gemeinwohl-Faktor</span><strong class="txt-good u-text-md">${m.impactMultiplier.toFixed(2)}x</strong></div>
        <div class="stat-line"><span>CO₂-Ausstoß / Abgabe</span><strong>${m.netCo2Tons} t (-${formatEUR(m.co2Tax)}/M.)</strong></div>
        <button type="button" class="btn btn--primary u-w-full u-mt-3" data-action="room-act" data-room="impact" data-id="impact-day" ${noAp || g.cash < 1500 ? 'disabled' : ''}>${g.isRealEstateStartup ? 'Nachbarschafts- und Mieterstrom-Tag (-1.500 € · 1 AP)' : 'Gemeinwohl-Initiative (-1.500 € · 1 AP)'}</button>
        ${renderRoomActionResult(g, roomId)}
      </div>
      <div class="white-panel">
        <h3>Betriebs-Standards (0 AP)</h3>
        <div class="u-stack-sm">
          ${ESG_MEASURES.map((esg) => `<button type="button" class="switch" role="switch" aria-checked="${Boolean(g.esg[esg.id])}" data-action="toggle-esg" data-id="${esg.id}"><span class="switch__text">${decisionText(esg.name)}<small>${decisionText(esg.desc)}</small></span><span class="switch__track" aria-hidden="true"></span></button>`).join('')}
        </div>
      </div>
    `;
  }

  if (roomId === 'scale') {
    return `
      <div class="white-panel">
        <h3>${g.isRealEstateStartup ? 'Objekt-Pipeline und regionale Präsenz' : 'Märkte und Infrastruktur'}</h3>
        <div class="stat-line"><span>Aktive Regionen / Märkte</span><strong>${g.markets} ×</strong></div>
        <div class="stat-line"><span>${decisionText(labels.capacityNoun)}</span><strong>${g.customers} / ${m.maxCapacity}</strong></div>
        ${
          g.isRealEstateStartup
            ? `<section class="gw-callout gw-callout--good u-stack-xs u-mt-3">
                <strong>Ankaufs-Exposés, Hausbestand und Bauträger</strong>
                <p class="u-text-xs txt-body u-m-0">
                  Aktuell ${g.realEstate.marketDeals.length} Exposés am Markt · ${m.pf.buildingCount} eigene Häuser (${m.pf.totalUnits} WE) · ${g.realEstate.devProjects.length} Bauträger-Projekte.
                </p>
                <div>
                  <button type="button" class="btn btn--primary" data-action="open-immo-hub">Immobilien-Leitstand öffnen (0 AP)</button>
                </div>
              </section>`
            : ''
        }
      </div>
      <div class="white-panel">
        <h3>Skalierungs-Schritte (1 AP)</h3>
        ${(() => {
          const sp = m.scalingPricing || { infraSmallCost: 18000, infraSmallCount: 0, infraSmallMax: 20, infraBigCost: 120000, infraBigCount: 0, infraBigMax: 12, newMarketCost: 150000, marketsCount: g.markets || 1, marketsMax: 12 };
          const hw = getHardwareTier(g);
          const sw = getSoftwareTier(g);
          return `<div class="method-grid-2">
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="infra-small" ${noAp || sp.infraSmallCount >= sp.infraSmallMax || g.cash < sp.infraSmallCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? 'Digitales Hausverwaltungs-ERP' : 'Kapazitäts-Ausbau'} (${sp.infraSmallCount}/${sp.infraSmallMax})</strong><span class="method-cost">${sp.infraSmallCount >= sp.infraSmallMax ? 'Maximum' : `-${formatCompactEUR(sp.infraSmallCost)}`}</span></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="infra-big" ${noAp || sp.infraBigCount >= sp.infraBigMax || g.cash < sp.infraBigCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? 'Eigenes Modul- und Bauwerk' : 'Groß-Infrastruktur'} (${sp.infraBigCount}/${sp.infraBigMax})</strong><span class="method-cost">${sp.infraBigCount >= sp.infraBigMax ? 'Maximum' : `-${formatCompactEUR(sp.infraBigCost)}`}</span></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="new-market" ${noAp || sp.marketsCount >= sp.marketsMax || g.cash < sp.newMarketCost ? 'disabled' : ''}><strong>Neue Region (${sp.marketsCount}/${sp.marketsMax})</strong><span class="method-cost">${sp.marketsCount >= sp.marketsMax ? 'Maximum' : `-${formatCompactEUR(sp.newMarketCost)}`}</span></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="mega-campaign" ${noAp || g.cash < 80000 ? 'disabled' : ''}><strong>Groß-Offensive</strong><span class="method-cost">-80.000 €</span></button>
          </div>
          ${(() => {
            const rivalCost = getRivalTakeoverCost(g);
            return `<button type="button" class="btn btn--primary u-w-full u-mt-3" data-action="room-act" data-room="scale" data-id="buy-rival" ${noAp || !g.rival.active || g.cash < rivalCost ? 'disabled' : ''}>${g.rival.active ? `${esc(g.rival.name)} übernehmen (-${formatCompactEUR(rivalCost)} · 1 AP)` : 'Mitbewerber übernommen'}</button>`;
          })()}
          ${renderRoomActionResult(g, roomId)}

          <section class="gw-card gw-card--sunk u-stack-sm u-mt-4">
            <strong class="u-text-sm">Hardware und Software aufrüsten (0 AP · voll AfA-fähig)</strong>
            <div class="u-text-xs txt-muted">Aktuelle Hardware: <strong>${decisionText(hw.name)}</strong> (${decisionText(hw.desc)})</div>
            <div class="u-row-tight">
              ${HARDWARE_TIERS.map((t) => {
                const owned = (g.hardwareTier || 0) >= t.id;
                const diffCost = Math.max(0, t.cost - Math.round((hw.cost || 0) * 0.4));
                return `<button type="button" class="btn-soft btn--sm ${owned ? 'btn--good' : ''}" data-action="upgrade-hw" data-tier="${t.id}" ${owned || g.cash < diffCost ? 'disabled' : ''}>${decisionText(t.name)} ${owned ? '(Aktiv)' : `(-${formatCompactEUR(diffCost)})`}</button>`;
              }).join('')}
            </div>
            <div class="u-text-xs txt-muted">Aktuelle Software: <strong>${decisionText(sw.name)}</strong> (${sw.monthlyCost > 0 ? `${formatEUR(sw.monthlyCost)}/M. · ` : ''}${decisionText(sw.desc)})</div>
            <div class="u-row-tight">
              ${SOFTWARE_TIERS.map((t) => {
                const owned = (g.softwareTier || 0) >= t.id;
                return `<button type="button" class="btn-soft btn--sm ${owned ? 'btn--accent' : ''}" data-action="upgrade-sw" data-tier="${t.id}" ${owned || g.cash < t.setupCost ? 'disabled' : ''}>${decisionText(t.name)} ${owned ? '(Aktiv)' : `(-${formatCompactEUR(t.setupCost)} + ${t.monthlyCost} €/M.)`}</button>`;
              }).join('')}
            </div>
          </section>`;
        })()}
      </div>
    `;
  }

  return `
    <div class="white-panel">
      <h3>Quoten auf dem Medien-Deck</h3>
      <div class="stat-line"><span>Viraler Treffer</span><strong class="txt-good">${g.archetypeId === 'ideen-wirbel' ? '65 %' : '50 %'}</strong></div>
      <div class="stat-line"><span>Fachpresse / Panne</span><strong>30 % / 20 %</strong></div>
    </div>
    <div class="white-panel u-stack-sm">
      <h3 class="u-m-0">Live-Inszenierung</h3>
      <button type="button" class="btn btn--primary" data-action="room-act" data-room="studio" data-id="pr-stunt" ${noAp || g.cash < 3000 ? 'disabled' : ''}>Live-Stunt produzieren (-3.000 € · 1 AP)</button>
      ${renderRoomActionResult(g, roomId)}
    </div>
  `;
}

// ==================== 9. GAMEOVER ====================
function renderGameOverScreen() {
  const g = ui.game;
  const m = computeMetrics(g);
  const dip = buildFounderDiploma(g);
  const rec = recordRunInHallOfFame(g, dip, ui.dynasty);
  recordFamilyTreeMember(g, ui.dynasty, undefined, saveDynasty);
  if (rec.earnedPoints > 0) ui.lastEarnedLegacy = rec.earnedPoints;
  const isLc = Boolean(g.lifecycle?.enabled);
  const roster = ensureChildrenRoster(g);
  const hasChild = roster.length > 0 || (g.privateLife?.children || 0) >= 1 || (g.lifecycle?.childrenProfiles?.length || 0) >= 1;
  const childName = roster[0]?.name || g.lifecycle?.childrenProfiles?.[0]?.name || `${g.founderName} Jr.`;
  return `
    <main class="wizard-wrap">
      <div class="wizard-card career-report">
        <header class="u-stack-sm">
          <h1 class="u-m-0">${g.gameOverReason === 'bankrupt' ? 'Deine Firma ist zahlungsunfähig' : 'Deine Bilanz'}</h1>
          <p class="u-m-0">${esc(stripEmojis(dip.summary))}</p>
          <p class="u-text-sm txt-muted u-m-0">${esc(stripEmojis(dip.rankTitle))} · Note ${esc(dip.grade)}</p>
        </header>
        <dl class="career-report__figures">
          <div><dt>Gesamtvermögen</dt><dd>${formatEUR(m.totalFounderWealth)}</dd></div>
          <div><dt>Gemeinwohl-Faktor</dt><dd>${m.impactMultiplier.toLocaleString('de-DE', { minimumFractionDigits: 2 })}×</dd></div>
          <div><dt>GründerWerk-Index</dt><dd class="txt-accent">${formatNumber(m.gruenderWerkIndex)}</dd></div>
        </dl>
        <div class="room-columns">
          <section class="gw-card gw-card--sunk">
            <h2 class="u-text-md u-mt-0">Dein Spielverlauf</h2>
            <ul class="career-report__notes">${dip.insights.map((ins) => `<li>${esc(stripEmojis(ins))}</li>`).join('')}</ul>
            ${g.monthReport ? '<button type="button" class="btn-soft" data-action="open-modal" data-modal="month-report">Letzten Monatsbericht öffnen</button>' : ''}
          </section>
          <section class="gw-card gw-card--sunk">
            ${
              isLc
                ? `<h2 class="u-text-md u-mt-0">Lebenschronik</h2>
                   <div class="career-report__chronicle">
                     ${g.lifecycle.biographyLog
                       .slice(0, 14)
                       .map(
                         (ev) => `<article class="u-stack-xs"><strong>${esc(ev.age)} · ${esc(stripEmojis(ev.title))}</strong><p class="u-m-0 txt-muted">${esc(stripEmojis(ev.detail))}</p></article>`
                       )
                       .join('')}
                   </div>`
                : `<h2 class="u-text-md u-mt-0">Wertentwicklung</h2>
                   <div class="u-row-tight u-text-xs"><span class="txt-accent">Firmenwert</span><span class="txt-good">Immobilien-Eigenkapital</span></div>
                   ${renderHistoryChartSVG(g.history, [{ key: 'valuation', color: 'var(--gw-accent-text)' }, { key: 'realEstateEquity', color: 'var(--gw-good)' }])}`
            }
          </section>
        </div>
        ${ui.lastEarnedLegacy > 0 ? `<p class="gw-callout gw-callout--good u-m-0"><strong>${ui.lastEarnedLegacy} Vermächtnispunkte erhalten.</strong> Deine Dynastie hat jetzt ${ui.dynasty.legacyPoints || 0} Punkte.</p>` : ''}
        <div class="career-report__actions">
          <button type="button" class="btn-soft" data-action="download-career-card">Lebenslauf-Karte herunterladen</button>
          <button type="button" class="btn-soft" data-action="copy-career-text">Bilanz kopieren</button>
          <button type="button" class="btn-soft" data-action="open-modal" data-modal="dynasty">Dynastie</button>
          <button type="button" class="btn-soft" data-action="open-leaderboard">Bestenliste</button>
          <button type="button" class="btn-soft" data-action="open-modal" data-modal="feedback">Feedback geben</button>
        </div>
        <div class="career-report__actions">
          ${hasChild || isLc ? `<button type="button" class="btn btn--primary" data-action="play-as-child-gameover">Als ${esc(childName)} weiterspielen</button>` : ''}
          <button type="button" class="btn ${hasChild || isLc ? 'btn--secondary' : 'btn--primary'}" data-action="restart-fresh">Neues Spiel starten</button>
        </div>
      </div>
    </main>
  `;
}

// ==================== 10. MODALS (INKL. NOVA-DELEGATION, KÜNDIGUNGS-DIALOG & PERSONALAKTE!) ====================
function renderMonthReport(report) {
  const period = report.firstMonth === report.lastMonth
    ? `Monat ${report.lastMonth}`
    : `Monate ${report.firstMonth} bis ${report.lastMonth}`;
  const signedMoney = (value) => `${value > 0 ? '+' : ''}${formatEUR(value)}`;
  const entries = [...report.entries].sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
  const renderEntry = (label, amount) => `<div class="month-report__line">
    <dt>${esc(label)}</dt><dd class="${amount < 0 ? 'txt-bad' : 'txt-good'}">${signedMoney(amount)}</dd>
  </div>`;
  const savingsDelta = report.savingsAfter - report.savingsBefore;
  const impactDelta = report.impactAfter != null && report.impactBefore != null
    ? +(report.impactAfter - report.impactBefore).toFixed(2)
    : 0;
  const formatImpact = (value) => `${value.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×`;
  const companyResult = `
    <dl class="month-report__summary">
      <div><dt>Kasse vorher</dt><dd>${formatEUR(report.cashBefore)}</dd></div>
      <div><dt>Kasse nachher</dt><dd>${formatEUR(report.cashAfter)}</dd></div>
      <div><dt>Kassenänderung</dt><dd class="${report.cashDelta < 0 ? 'txt-bad' : 'txt-good'}">${signedMoney(report.cashDelta)}</dd></div>
    </dl>
    <p class="month-report__comparison">
      Erwartet: ${signedMoney(report.forecast)}. Abweichung: ${signedMoney(report.cashDelta - report.forecast)}.
    </p>
    <p class="month-report__comparison">
      Kundschaft: ${formatNumber(report.customersBefore)} vorher, ${formatNumber(report.customersAfter)} nachher.
      Im laufenden Betrieb: ${formatNumber(report.customersGained)} gewonnen, ${formatNumber(report.customersLost)} verloren.
    </p>
    ${Math.abs(impactDelta) >= 0.01 ? `<p class="month-report__comparison">
      Gemeinwohl-Faktor: ${formatImpact(report.impactBefore)} vorher, ${formatImpact(report.impactAfter)} nachher
      (<strong class="${impactDelta > 0 ? 'txt-good' : 'txt-bad'}">${impactDelta > 0 ? '+' : ''}${formatImpact(impactDelta)}</strong>).
    </p>` : ''}
    ${entries.length ? `<h3 class="modal-section-lbl">Größte Buchungen</h3>
      <dl class="month-report__book">${entries.slice(0, 3).map(({ label, amount }) => renderEntry(label, amount)).join('')}</dl>` : ''}
    ${entries.length > 3 ? `<details class="month-report__details"><summary>Weitere Buchungen</summary>
      <dl class="month-report__book">${entries.slice(3).map(({ label, amount }) => renderEntry(label, amount)).join('')}</dl>
    </details>` : ''}
    ${(report.notes || []).map((note) => `<p class="month-report__comparison">${esc(note)}</p>`).join('')}
    ${report.bankrupt
      ? '<p class="gw-callout gw-callout--bad u-text-sm u-mt-3">Die Kasse deckt die Zahlungen dieses Monats nicht. Das Unternehmen ist zahlungsunfähig.</p>'
      : report.cashDelta < 0 ? '<p class="month-report__comparison">Prüfe vor der nächsten größeren Ausgabe die Kassenprognose im Hauptbuch.</p>' : ''}
    ${report.privateRunway != null && report.privateRunway < 3 ? '<p class="gw-callout gw-callout--warn u-text-sm u-mt-3">Die private Reserve reicht weniger als drei Monate. Die Monatsbilanz im Privatbereich zeigt den Fehlbetrag.</p>' : ''}
  `;
  return `<dialog class="modal-box modal-box--sm month-report" id="month-report" aria-labelledby="month-report-title">
    <header class="modal-head"><h2 id="month-report-title">Monatsbericht · ${period}</h2></header>
    ${report.hasCompany ? companyResult : `
      <dl class="month-report__summary">
        <div><dt>Erspartes vorher</dt><dd>${formatEUR(report.savingsBefore)}</dd></div>
        <div><dt>Erspartes nachher</dt><dd>${formatEUR(report.savingsAfter)}</dd></div>
        <div><dt>Veränderung</dt><dd class="${savingsDelta < 0 ? 'txt-bad' : 'txt-good'}">${signedMoney(savingsDelta)}</dd></div>
      </dl>`}
    ${report.pausedForDecision ? '<p class="gw-callout gw-callout--info u-text-sm u-mt-3">Das Vorspulen pausiert. Nach dem Bericht folgt eine Entscheidung.</p>' : ''}
    <footer class="month-report__footer u-between">
      <label class="u-row-tight u-text-xs txt-muted" style="cursor:pointer;">
        <input type="checkbox" data-action="toggle-always-month-report" ${ui.alwaysShowMonthReport ? 'checked' : ''} />
        <span>Jeden Monat automatisch öffnen (sonst nur Quartal &amp; Krise)</span>
      </label>
      <button type="button" class="btn btn--primary" data-action="close-month-report" autofocus>Weiter</button>
    </footer>
  </dialog>`;
}

function closeMonthReport() {
  const report = document.getElementById('month-report');
  if (!report?.open) return;
  report.close();
  ui.modal = null;
  render();
  (document.querySelector('dialog[data-game-dialog] button, .overlay-backdrop button') ?? document.querySelector('.hud-end-month-btn, [data-modal="month-report"]'))?.focus();
}

function renderOverlays() {
  const g = ui.game;

  if (ui.screen === 'play' && g?.pendingIllnessChoice) {
    const ill = g.pendingIllnessChoice;
    const roster = ensureChildrenRoster(g);
    const childName = roster[0]?.name || g.lifecycle?.childrenProfiles?.[0]?.name || `${g.founderName} Jr.`;
    return `
      <dialog class="modal-box modal-box--sm game-dialog" data-game-dialog="required" aria-labelledby="illness-title">
        <header class="u-stack-xs">
          <span class="u-text-xs txt-bad u-fw-700">Gesundheitskrise</span>
          <h2 id="illness-title" class="u-m-0">${decisionText(ill.title)}</h2>
        </header>
        <p class="txt-body">
          Dein Gesundheitszustand ist kritisch (<strong>${ill.health} %</strong>). Da du ein Kind (<strong>${esc(childName)}</strong>) hast, kannst du jetzt entscheiden:
        </p>
        <div class="u-stack-sm">
          <button type="button" class="btn btn--primary" data-action="illness-treat">Intensiv-Therapie starten (+30 % Gesundheit · -1.200 €)</button>
          <button type="button" class="btn btn--secondary btn--good" data-action="illness-play-child">Als ${esc(childName)} weiterspielen</button>
          <button type="button" class="btn btn--secondary btn--bad" data-action="restart-fresh">Komplett neues Spiel starten</button>
        </div>
      </dialog>
    `;
  }

  if (ui.screen === 'play' && ui.launchShowdown && g) {
    const ls = ui.launchShowdown;
    if (ls.phase === 'result' && ls.result) {
      const r = ls.result;
      return `
        <dialog class="modal-box modal-box--md game-dialog launch-showdown-dialog" id="launch-showdown-dialog" data-game-dialog="optional" aria-labelledby="launch-res-title">
          <header class="modal-head">
            <div>
              <span class="u-text-xs txt-accent u-fw-800">${esc(r.label)} · Monat ${r.month}</span>
              <h2 id="launch-res-title" class="u-m-0">${esc(r.title)}</h2>
            </div>
            <button type="button" class="icon-btn" data-action="close-launch-showdown" aria-label="Ergebnis schließen">${icon('close', 16)}</button>
          </header>

          <div class="launch-score-hero">
            <div class="launch-score-badge ${r.avgScore >= 80 ? 'is-great' : r.avgScore >= 65 ? 'is-good' : 'is-mid'}">
              <span class="launch-score-badge__num num">${r.avgScore}</span>
              <span class="launch-score-badge__of">/100</span>
            </div>
            <div class="launch-score-copy">
              <strong>${esc(r.verdict)}</strong>
              <div class="launch-score-rewards num">
                <span class="gw-badge gw-badge--good">+${formatEUR(r.revenue)} Erlös</span>
                <span class="gw-badge gw-badge--accent">+${formatNumber(r.newCustomers)} Kunden</span>
                <span class="gw-badge">+${r.hypeGain} Ruf · +${r.fameGain} Ruhm</span>
              </div>
            </div>
          </div>

          <div class="launch-reviews-grid" role="list" aria-label="Pressestimmen und Bewertungen">
            ${r.reviews
              .map(
                (rev, idx) => `
              <article class="launch-review-card" style="animation-delay:${idx * 110}ms;" role="listitem">
                <div class="u-between">
                  <div>
                    <strong class="u-text-sm">${esc(rev.outlet)}</strong>
                    <div class="u-text-xs txt-muted">${esc(rev.role)}</div>
                  </div>
                  <span class="launch-review-score num ${rev.score10 >= 8 ? 'is-great' : rev.score10 >= 6.5 ? 'is-good' : ''}">${rev.score10.toFixed(1).replace('.', ',')}/10</span>
                </div>
                <p class="launch-review-quote">„${esc(rev.quote)}“</p>
              </article>`
              )
              .join('')}
          </div>

          <footer class="month-report__footer">
            <button type="button" class="btn btn--primary" data-action="close-launch-showdown" autofocus>Erfolg verbuchen</button>
          </footer>
        </dialog>
      `;
    }

    const noAp = (g.actionsLeft || 0) < 1;
    const qLbl = ls.qualityFocus >= 70 ? 'Feinschliff & Perfektion' : ls.qualityFocus <= 35 ? 'Schneller Marktstart' : 'Ausgewogene Reife';
    const hLbl = ls.hypeFocus >= 70 ? 'Große Inszenierung' : ls.hypeFocus <= 35 ? 'Ehrliche Preis-Leistung' : 'Stimmiger Auftritt';
    return `
      <dialog class="modal-box modal-box--sm game-dialog launch-showdown-dialog" id="launch-showdown-dialog" data-game-dialog="optional" aria-labelledby="launch-cfg-title">
        <header class="modal-head">
          <div>
            <span class="u-text-xs txt-accent u-fw-800">Launch-Showdown · 1 AP</span>
            <h2 id="launch-cfg-title" class="u-m-0">${esc(ls.label)} vorbereiten</h2>
          </div>
          <button type="button" class="icon-btn" data-action="close-launch-showdown" aria-label="Schließen">${icon('close', 16)}</button>
        </header>

        <div class="u-stack-md">
          <label class="field">
            <span class="field__label">Titel / Editionsname</span>
            <input id="inp-launch-title" class="field__input" maxlength="38" value="${esc(ls.title || '')}" />
          </label>

          <div class="gw-card gw-card--sunk u-stack-sm">
            <div class="u-between u-text-xs">
              <strong>1. Entwicklungsschwerpunkt</strong>
              <span id="lbl-launch-q" class="txt-accent u-fw-700">${esc(qLbl)} (${ls.qualityFocus} %)</span>
            </div>
            <input id="rng-launch-quality" type="range" min="0" max="100" step="5" value="${ls.qualityFocus}" aria-label="Tempo gegen Qualität" />
            <div class="u-between u-text-xs txt-muted"><span>Tempo</span><span>Perfektion</span></div>
          </div>

          <div class="gw-card gw-card--sunk u-stack-sm">
            <div class="u-between u-text-xs">
              <strong>2. Markt-Auftritt</strong>
              <span id="lbl-launch-h" class="txt-accent u-fw-700">${esc(hLbl)} (${ls.hypeFocus} %)</span>
            </div>
            <input id="rng-launch-hype" type="range" min="0" max="100" step="5" value="${ls.hypeFocus}" aria-label="Preis-Leistung gegen Inszenierung" />
            <div class="u-between u-text-xs txt-muted"><span>Nutzwert</span><span>Bühnen-Hype</span></div>
          </div>

          <div class="u-between">
            <button type="button" class="btn btn--secondary" data-action="close-launch-showdown">Abbrechen</button>
            <button type="button" class="btn btn--primary" data-action="execute-launch-showdown" ${noAp ? 'disabled' : ''}>
              ${noAp ? 'Kein AP frei' : 'Jetzt veröffentlichen (1 AP)'}
            </button>
          </div>
        </div>
      </dialog>
    `;
  }

  if ((ui.screen === 'play' || ui.screen === 'gameover') && ui.modal === 'month-report' && g?.monthReport) {
    return renderMonthReport(g.monthReport);
  }

  if (ui.screen === 'play' && ui.modal === 'confirm-end-month' && g) {
    const skipPref = (() => { try { return localStorage.getItem('gw_skip_ap_confirm') === '1'; } catch { return false; } })();
    return `
      <dialog class="gw-dialog gw-dialog--compact" open aria-labelledby="confirm-month-title">
        <div class="gw-dialog__head">
          <h3 id="confirm-month-title" class="u-m-0">${icon('ap', 18)} Noch ${g.actionsLeft} Aktionspunkt${g.actionsLeft === 1 ? '' : 'e'} frei</h3>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Abbrechen">${icon('close', 16)}</button>
        </div>
        <div class="gw-dialog__body u-stack-md">
          <p class="u-m-0 txt-body">Du hast in Monat ${g.month} noch <strong>${g.actionsLeft} AP</strong> ungenutzt. Nicht verbrauchte Aktionspunkte verfallen beim Monatswechsel.</p>
          <label class="u-row u-text-xs txt-muted" style="cursor:pointer;">
            <input type="checkbox" data-action="toggle-skip-ap-confirm" ${skipPref ? 'checked' : ''} />
            <span>Diesen Hinweis künftig nicht mehr anzeigen</span>
          </label>
          <div class="u-row u-between">
            <button type="button" class="btn-soft" data-action="close-modal">Zurück und AP nutzen</button>
            <button type="button" class="btn btn--primary" data-action="confirm-end-month-go">Monat trotzdem beenden</button>
          </div>
        </div>
      </dialog>
    `;
  }

  // Beratung und Aufträge für Nora
  if (ui.showNovaModal && g) {
    const tips = getAssistantAdvice(g);
    const freeTaskReady = g.assistant.directTaskUsedMonth !== g.month;
    const lvl = g.assistant.level || 1;
    const upCost = lvl * 6500;
    const recent = g.assistant.recentActions[0];
    const hasTeam = g.employees.length > 0;
    const stressedEmp = g.employees.some((e) => e.stress >= 65 || e.morale <= 50);
    const recommendedTask = stressedEmp
      ? 'team-pulse'
      : g.cash < 7500
        ? 'tax-audit-prep'
        : !g.isRealEstateStartup && g.customers < 15
          ? 'scout-customers'
          : g.isRealEstateStartup && g.realEstate.portfolioBuildings.length === 0
            ? 'scout-customers'
            : hasTeam
              ? 'tax-audit-prep'
              : 'scout-customers';

    const noraTasks = [
      {
        id: 'scout-customers',
        iconName: 'trendUp',
        title: g.isRealEstateStartup ? 'Exposés aufspüren' : 'Kundschaft gewinnen',
        effect: g.isRealEstateStartup ? 'Neue Angebote · 1. Preis -6 %' : `+${3 + lvl * 2} Kunden · +${6 + lvl * 4} Interessenten`,
        desc: g.isRealEstateStartup
          ? 'Frischt den Immobilienmarkt auf und verhandelt den ersten Kaufpreis direkt herunter.'
          : 'Bringt sofort neue zahlende Kunden und füllt deinen Trichter für den nächsten Monat.'
      },
      {
        id: 'tax-audit-prep',
        iconName: 'tax',
        title: 'Steuerbelege prüfen',
        effect: `Sofort +${formatEUR(600 + lvl * 450)} · +1 Wissen`,
        desc: 'Prüft Vorsteuer und Nebenkosten und holt direkt Erstattung in deine Firmenkasse.'
      },
      {
        id: 'headhunt-star',
        iconName: 'team',
        title: 'Top-Bewerbung anwerben',
        effect: `Fachkraft mit +${16 + lvl * 4} Skill`,
        desc: 'Platziert eine überdurchschnittliche Entwickler-Bewerbung ganz oben im Team-Raum.'
      },
      {
        id: 'team-pulse',
        iconName: 'heart',
        title: 'Team entlasten',
        effect: hasTeam ? `Stimmung +${10 + lvl * 2} · Stress -${10 + lvl * 2}` : '+6 % Privat-Glück (noch kein Team)',
        desc: hasTeam
          ? 'Senkt sofort den Druck im gesamten Team und stärkt gleichzeitig dein Privat-Glück.'
          : 'Volle Wirkung ab dem ersten Teammitglied; aktuell gibt es +6 % Privat-Glück.'
      }
    ];

    const compassItems = [
      { iconName: 'cash', title: 'Kasse & Prognose', desc: 'Klick auf Kasse oben oder Ausgaben zeigt Geldfluss und 3-Monats-Kurve.', kind: 'open-view', view: 'costs' },
      { iconName: 'hq', title: '4 Start-Räume & AP', desc: 'Produkt, Marketing, Team & Kasse verbrauchen je 1 Aktionspunkt.', kind: 'open-view', view: 'tower' },
      { iconName: 'trendUp', title: 'Live-Marktdraht', desc: 'Konjunktur, Konkurrenz & Eilangebote im Hauptbuch direkt anklickbar.', kind: 'open-modal', modal: 'news' },
      { iconName: 'tax', title: 'Steuern & Rechtsform', desc: 'UG/GmbH, Rücklagen und 25 % Forschungszulage verwalten.', kind: 'open-modal', modal: 'legal-tax' },
      { iconName: 'rivals', title: 'Rivalen & Verbände', desc: 'Marktanteil verteidigen und dauerhafte Verbands-Boni nutzen.', kind: 'open-modal', modal: 'rivals' },
      { iconName: 'book', title: 'Finanz-Lexikon', desc: 'Alle Fachbegriffe kurz und ohne Fachchinesisch nachschlagen.', kind: 'open-modal', modal: 'glossary' }
    ];

    return `
      <dialog class="modal-box modal-box--lg game-dialog" id="nora-dialog" data-game-dialog="optional" aria-labelledby="nora-title">
        <header class="modal-head">
          <div class="u-row">
            <div class="avatar-frame avatar-frame--sm">${renderCharacterAvatar('nova-ai-chief')}</div>
            <div>
              <h2 id="nora-title">Assistentin Nora</h2>
              <span class="u-text-xs txt-muted">Stabschefin · Stufe ${lvl} von 4 · ${freeTaskReady ? 'Gratis-Auftrag bereit (0 AP)' : 'Monatsauftrag erledigt'}</span>
            </div>
          </div>
          <div class="u-row-tight">
            <button type="button" class="btn-soft btn-soft--compact" data-action="start-tutorial">Live-Führung (5 Stationen)</button>
            <button type="button" class="icon-btn" data-action="close-nova" aria-label="Nora schließen">${icon('close', 16)}</button>
          </div>
        </header>

        <section>
          <h3 class="modal-section-lbl u-mt-0">1. Noras Empfehlung für jetzt</h3>
          <div class="u-stack-xs">
            ${tips
              .map(
                (tip) => `
              <div class="nora-advice-card nora-advice-card--${esc(tip.priority || 'tip')}">
                <div class="nora-advice-card__content">
                  <div class="nora-advice-card__head">
                    <strong class="u-text-sm">${decisionText(tip.title || 'Hinweis')}</strong>
                    <span class="treasury-pill treasury-pill--${tip.priority === 'warn' ? 'warn' : tip.priority === 'now' ? 'good' : 'info'}">
                      ${tip.priority === 'warn' ? 'Wichtig' : tip.priority === 'now' ? 'Empfohlen' : 'Hinweis'}
                    </span>
                  </div>
                  <p class="u-text-xs txt-body u-m-0">${decisionText(tip.text)}</p>
                </div>
                <button type="button" class="btn btn--secondary btn-soft--compact" data-action="nova-jump" data-target="${esc(tip.targetView || 'tower')}">${decisionText(tip.actionLabel || 'Bereich öffnen')}</button>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <section id="nora-tasks-section">
          <div class="u-between">
            <h3 class="modal-section-lbl">2. Dein Gratis-Auftrag diesen Monat (0 AP)</h3>
            <span class="treasury-pill treasury-pill--${freeTaskReady ? 'good' : 'info'}">${freeTaskReady ? '1x frei in Mon. ' + g.month : 'Nächster Monat wieder frei'}</span>
          </div>
          <div class="nora-task-grid">
            ${noraTasks
              .map((t) => {
                const isRec = freeTaskReady && t.id === recommendedTask;
                return `<button type="button" class="nora-task-card ${isRec ? 'is-recommended' : ''}" data-action="nova-task" data-task="${t.id}" ${!freeTaskReady ? 'disabled' : ''}>
                  <span class="nora-task-card__head">
                    <span class="nora-task-card__title">${icon(t.iconName, 15)}<span>${decisionText(t.title)}</span></span>
                    ${isRec ? '<span class="treasury-pill treasury-pill--good">Empfohlen</span>' : ''}
                  </span>
                  <span class="nora-task-card__effect num">${decisionText(t.effect)}</span>
                  <span class="nora-task-card__desc">${decisionText(t.desc)}</span>
                </button>`;
              })
              .join('')}
          </div>
        </section>

        <section>
          <h3 class="modal-section-lbl">3. Automatische Aufgaben beim Monatsabschluss</h3>
          <div class="u-stack-sm">
            ${ASSISTANT_TASKS.map((task) => `
              <button type="button" class="switch" role="switch" aria-checked="${Boolean(g.assistant.autopilots[task.id])}" data-action="toggle-nova-auto" data-id="${task.id}">
                <span class="switch__text">${decisionText(task.name)}<small>${decisionText(task.desc)}</small></span>
                <span class="switch__track" aria-hidden="true"></span>
              </button>`).join('')}
          </div>
        </section>

        <section>
          <h3 class="modal-section-lbl">4. Spiel-Kompass: Wo finde ich was?</h3>
          <div class="nora-compass-grid">
            ${compassItems
              .map(
                (item) => `<button
                  type="button"
                  class="nora-compass-card"
                  data-action="ticker-open"
                  data-kind="${esc(item.kind)}"
                  data-view="${esc(item.view || '')}"
                  data-modal="${esc(item.modal || '')}"
                >
                  <span class="nora-compass-card__title">${icon(item.iconName, 14)}<span>${decisionText(item.title)}</span></span>
                  <span class="nora-compass-card__desc">${decisionText(item.desc)}</span>
                </button>`
              )
              .join('')}
          </div>
        </section>

        <footer class="u-between u-mt-3 u-border-top">
          <span class="u-text-xs txt-muted">${recent ? `Zuletzt erledigt: ${decisionText(recent)}` : 'Nora wächst mit deinen Kapiteln und verstärkt alle Direktaufträge.'}</span>
          ${lvl < 4 ? `<button type="button" class="btn-soft btn-soft--compact" data-action="upgrade-nova" ${g.cash < upCost ? 'disabled' : ''}>Nora ausbauen (${formatEUR(upCost)})</button>` : '<span class="treasury-pill treasury-pill--good">Höchste Stufe erreicht</span>'}
        </footer>
      </dialog>
    `;
  }

  if (ui.showQuitConfirmModal && g) {
    const priv = computeMetrics(g).priv;
    const monthsPrivateRunway = Math.max(1, Math.floor(g.privateLife.savings / Math.max(1, priv.totalPrivateOutflow)));
    return `
      <dialog class="modal-box modal-box--sm game-dialog" data-game-dialog="optional" aria-labelledby="quit-job-title">
        <header class="modal-head">
          <div>
            <span class="u-text-xs txt-warn u-fw-700">Wechsel in die Vollzeit-Selbstständigkeit</span>
            <h2 id="quit-job-title">Hauptberuf wirklich kündigen?</h2>
          </div>
          <button type="button" class="icon-btn" data-action="close-quit-modal" aria-label="Dialog schließen">${icon('close', 16)}</button>
        </header>
        <ul class="compact-list txt-body">
          <li>Du gewinnst ab sofort <strong>+1 Aktionspunkt pro Monat</strong> für dein Unternehmen, erhältst aber kein Angestellten-Gehalt mehr.</li>
          <li>Deine privaten Ausgaben (<strong>${formatEUR(priv.totalPrivateOutflow)}/Monat</strong>) gehen vom Ersparten ab (<strong>${formatEUR(g.privateLife.savings)}</strong>, etwa <strong>${monthsPrivateRunway} Monate</strong> Reserve). Danach muss dir die Firma ein Geschäftsführer-Gehalt zahlen.</li>
          <li>Mit starkem Konzept (Note A oder B) überbrückt der steuerfreie ${lex('gruendungszuschuss', 'Gründungszuschuss')} (6 Monate je +1.500 €) die Startphase nach der Eigenkündigung.</li>
        </ul>
        <div class="month-report__footer u-row">
          <button type="button" class="btn btn--secondary" data-action="close-quit-modal">Noch angestellt bleiben</button>
          <button type="button" class="btn btn--primary" data-action="confirm-quit-job">Hauptberuf kündigen</button>
        </div>
      </dialog>
    `;
  }

  if (ui.selectedEmpId && g) {
    const emp = g.employees.find((e) => e.id === ui.selectedEmpId);
    if (emp) {
      const labels = getSectorLabels(g.ideaId);
      const roleObj = STAFF_ROLES.find((r) => r.id === emp.role) || STAFF_ROLES[0];
      const sectorRoleName = labels.roles?.[emp.role]?.name || roleObj.name;
      const senObj = SENIORITY_LEVELS[emp.seniority] || SENIORITY_LEVELS[0];
      const nextSen = SENIORITY_LEVELS[emp.seniority + 1] || null;
      const pwr = getEmployeePower(emp);

      return `
        <dialog class="modal-box modal-box--lg game-dialog" id="emp-dossier-dialog" data-game-dialog="optional" aria-labelledby="emp-dossier-title">
          <header class="modal-head">
            <div class="u-row">
              <div class="avatar-frame">
                ${renderCharacterAvatar(emp.avatarSeed)}
              </div>
              <div class="u-stack-xs">
                <span class="gw-badge">${esc(senObj.title)} · Wirkkraft ${pwr}x</span>
                <h2 id="emp-dossier-title">${esc(emp.name)}</h2>
                <div class="u-text-xs u-fw-700 ${emp.wishFulfilled ? 'txt-good' : 'txt-accent'}">
                  ${emp.wishFulfilled ? 'Persönlicher Wunsch erfüllt (Loyalitäts-Bonus aktiv)' : `Persönlicher Wunsch: ${decisionText(emp.wishText || 'Gute Zusammenarbeit')}`}
                </div>
              </div>
            </div>
            <button type="button" class="icon-btn" data-action="close-emp-dossier" aria-label="Personalakte schließen">${icon('close', 16)}</button>
          </header>

          <dl class="month-report__summary u-mb-3">
            <div>
              <dt>Fachkraft-Wert</dt>
              <dd class="txt-accent">${emp.skill} / 100</dd>
              <div class="mini-progress u-mt-1"><span class="mini-progress__fill" style="width:${emp.skill}%;"></span></div>
            </div>
            <div>
              <dt>Zufriedenheit</dt>
              <dd class="txt-good">${emp.morale} / 100</dd>
              <div class="mini-progress u-mt-1"><span class="mini-progress__fill mini-progress__fill--good" style="width:${emp.morale}%;"></span></div>
            </div>
            <div>
              <dt>Belastung</dt>
              <dd class="${emp.stress > 70 ? 'txt-bad' : ''}">${emp.stress} / 100</dd>
              <div class="mini-progress u-mt-1"><span class="mini-progress__fill ${emp.stress > 70 ? 'mini-progress__fill--bad' : 'mini-progress__fill--warn'}" style="width:${emp.stress}%;"></span></div>
            </div>
          </dl>

          <section class="gw-card gw-card--sunk u-stack-sm u-mb-3">
            <h3 class="u-m-0 u-text-sm">Vertrag, Arbeitszeit und Rolle</h3>
            <div class="form-field-grid">
              <div><label for="emp-inp-name">Name</label><input id="emp-inp-name" class="clean-input" value="${esc(emp.name)}" /></div>
              <div><label for="emp-inp-title">Titel</label><input id="emp-inp-title" class="clean-input" placeholder="${decisionText(sectorRoleName)}" value="${esc(emp.customTitle || '')}" /></div>
              <div><label for="emp-sel-role">Abteilung</label><select id="emp-sel-role" class="clean-input">${STAFF_ROLES.map((r) => `<option value="${r.id}" ${r.id === emp.role ? 'selected' : ''}>${decisionText(labels.roles?.[r.id]?.short || r.short)}</option>`).join('')}</select></div>
              <div><label for="emp-sel-wm">Arbeitsmodell</label><select id="emp-sel-wm" class="clean-input">${WORK_MODELS.map((w) => `<option value="${w.id}" ${w.id === emp.workModel ? 'selected' : ''}>${decisionText(w.label)}</option>`).join('')}</select></div>
              <div><label for="emp-sel-hours">Stundenumfang</label>
                <select id="emp-sel-hours" class="clean-input" ${emp.contract === 'student' ? 'disabled' : ''}>
                  ${emp.contract === 'student'
                    ? '<option value="50">Werkstudium (50 %)</option>'
                    : [100, 80, 60].map((value) => `<option value="${value}" ${(emp.hoursPct || 100) === value ? 'selected' : ''}>${value} % ${value === 100 ? 'Vollzeit' : 'Teilzeit'}</option>`).join('')}
                </select>
              </div>
              <div><label for="emp-sel-goal">Zielvereinbarung</label><select id="emp-sel-goal" class="clean-input">${EMPLOYEE_GOALS.map((gl) => `<option value="${gl.id}" ${gl.id === (emp.goalFocus || 'balanced') ? 'selected' : ''}>${decisionText(gl.label.split(' (')[0])}</option>`).join('')}</select></div>
            </div>
            <div><button type="button" class="btn-soft btn--accent" data-action="save-emp-profile" data-emp="${emp.id}">Personalakte speichern</button></div>
          </section>

          <section class="u-mb-3">
            <h3 class="modal-section-lbl u-mt-0">Betreuen und Wertschätzen (0 AP)</h3>
            <div class="u-row-tight">
              <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="coaching">1-on-1 Gespräch (gratis)</button>
              <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="sabbatical">Erholungswoche (-600 €)</button>
              <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="bonus">Prämie (-1.500 €)</button>
              <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="raise">+8 % Gehalt</button>
              <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="esop">+0,5 % Firmenanteile</button>
            </div>
          </section>

          <div class="mode-duo">
            <section class="gw-card gw-card--sunk u-stack-sm">
              <h3 class="u-m-0 u-text-sm">Fach-Weiterbildungen (0 AP)</h3>
              <div class="u-stack-xs">
                ${getTrainingCoursesForEmployee(emp, g.ideaId).map((c) => {
                  const done = emp.coursesDone.includes(c.id);
                  return `<button type="button" class="decision-choice" data-action="emp-train" data-emp="${emp.id}" data-course="${c.id}" ${done || g.cash < c.cost ? 'disabled' : ''}>
                    <span class="u-between u-w-full"><strong>${decisionText(c.name)}</strong><strong class="num">${done ? 'Erledigt' : `-${formatEUR(c.cost)}`}</strong></span>
                    <span class="u-text-xs txt-muted">${decisionText(c.desc)}</span>
                  </button>`;
                }).join('')}
              </div>
            </section>

            <section class="gw-card gw-card--sunk u-stack-md">
              <div class="u-stack-sm">
                <h3 class="u-m-0 u-text-sm">Karriereleiter (bis Geschäftsleitung)</h3>
                ${
                  nextSen
                    ? `<p class="u-text-xs txt-body u-m-0">Nächste Stufe: <strong>${esc(nextSen.title)}</strong> (${nextSen.outputMult}x) · ab Fachkraft-Wert <strong>${nextSen.minSkill}</strong> · Prämie <strong>${formatEUR(nextSen.promoCost)}</strong></p>
                       <button type="button" class="btn btn--primary" data-action="emp-promote" data-emp="${emp.id}" ${emp.skill < nextSen.minSkill || g.cash < nextSen.promoCost ? 'disabled' : ''}>Zu „${esc(nextSen.title)}“ befördern</button>`
                    : `<p class="u-text-sm txt-good u-fw-700 u-m-0">Mitglied der Geschäftsleitung (höchste Stufe erreicht).</p>`
                }
              </div>
              <div class="u-border-top">
                <button type="button" class="btn-soft btn--bad u-w-full" data-action="emp-dismiss" data-emp="${emp.id}">Trennung (${formatEUR(Math.round(emp.salary * 0.5))} Abfindung)</button>
              </div>
            </section>
          </div>
        </dialog>
      `;
    }
  }

  // 2) Branchenspezifisches Notariat & Rechtsform-Wahl (inkl. Noras situativer Empfehlung!)
  if (ui.screen === 'play' && g && !g.legalForm) {
    const noraAdvice = getNoraLegalFormAdvice(g, computeMetrics(g));
    const forms = [
      { id: 'ug', name: 'UG (haftungsbeschränkt)', fee: 500, minimum: 0, text: 'Niedrige Gründungsgebühr. Später kannst du die Rechtsform wechseln.' },
      { id: 'gmbh', name: 'GmbH', fee: 1200, minimum: 13000, text: 'Für das operative Geschäft. Die Gründung bringt sechs Punkte Strahlkraft.' }
    ];
    if (g.isRealEstateStartup) {
      forms.push(
        { id: 'vvgmbh', name: 'Vermögensverwaltende GmbH', fee: 1400, minimum: 13000, text: 'Für langfristige Vermietung. Die erweiterte Gewerbesteuerkürzung ist im Spiel aktiv.' },
        { id: 'holding', name: 'Holding mit Objekt-GmbH', fee: 2400, minimum: 16000, text: 'Für Beteiligungen und Objektgesellschaften. Höhere Gründungsgebühr.' }
      );
    }
    return `
      <dialog class="modal-box modal-box--md game-dialog" data-game-dialog="required" aria-labelledby="incorporation-title">
        <header class="u-stack-xs">
          <h2 id="incorporation-title" class="u-m-0">Rechtsform für ${esc(g.companyName)}</h2>
          <span class="u-text-sm txt-muted">Verfügbares Startkapital ${formatEUR(g.cash)}</span>
        </header>
        <div class="gw-callout gw-callout--info u-stack-xs u-mt-3 u-mb-3">
          <strong>${decisionText(noraAdvice.title)}</strong>
          <p class="u-m-0">${decisionText(noraAdvice.reason)}</p>
        </div>
        <div class="u-stack-sm">
          ${forms.map((form) => `<button type="button" class="decision-choice" data-action="incorporate" data-form="${form.id}" ${g.cash < form.minimum ? 'disabled' : ''}>
            <strong>${form.name}</strong>
            <span class="u-text-sm">${formatEUR(form.fee)} Gebühr${form.minimum ? ` · ab ${formatEUR(form.minimum)} Kasse` : ''}</span>
            <span class="u-text-sm txt-muted">${form.text}</span>
          </button>`).join('')}
        </div>
      </dialog>
    `;
  }

  // 4) Term Sheet Modal
  if (ui.screen === 'play' && g && g.pendingInvestorModal) {
    const inv = g.pendingInvestorModal;
    const contracts = [['clean', inv.cleanDeal], ['turbo', inv.turboDeal]];
    const dealSummary = (deal) => `
      <dl class="month-report__book">
        <div class="month-report__line"><dt>Kapitalzufluss</dt><dd class="txt-good">+${formatEUR(deal.investment)}</dd></div>
        <div class="month-report__line"><dt>Anteile</dt><dd>${Number(deal.equityPct || 0).toLocaleString('de-DE')} %</dd></div>
        ${inv.isSilent
          ? `<div class="month-report__line"><dt>Monatliche Vergütung</dt><dd>${formatEUR(deal.monthlySilentFee)}</dd></div>`
          : `<div class="month-report__line"><dt>Vorab beim Verkauf</dt><dd>${formatEUR(deal.investment * (deal.liqPrefMultiple || 0))}</dd></div>`}
      </dl>`;
    if (ui.inspectContractDeal) {
      const contract = ui.inspectContractDeal;
      const deal = contract === 'turbo' ? inv.turboDeal : inv.cleanDeal;
      const newFounderPct = +(g.capTable.founderPct * ((100 - deal.equityPct) / 100)).toFixed(1);
      return `
        <dialog class="modal-box modal-box--md game-dialog" data-game-dialog="required" aria-labelledby="contract-title">
          <header class="u-stack-xs">
            <h2 id="contract-title" class="u-m-0">Beteiligungsvertrag</h2>
            <span class="u-text-sm txt-muted">${decisionText(inv.investorName)} · ${esc(g.companyName)}</span>
          </header>
          <p class="gw-callout gw-callout--${deal.liqPrefMultiple > 0 ? 'warn' : 'info'} u-text-sm">${decisionText(deal.note)}</p>
          ${dealSummary(deal)}
          ${!inv.isSilent ? `<p class="u-text-sm">Dein Anteil sinkt von ${g.capTable.founderPct.toLocaleString('de-DE')} % auf ${newFounderPct.toLocaleString('de-DE')} %.</p>` : ''}
          <p class="u-text-sm">Bewertung vor der Beteiligung ${formatEUR(deal.preMoney)}, danach ${formatEUR(deal.postMoney)}.</p>
          <div class="career-report__actions u-mt-3">
            <button type="button" class="btn-soft" data-action="close-contract-detail">Zurück zu den Angeboten</button>
            <button type="button" class="btn btn--primary" data-action="pick-investor" data-deal="${contract}">Vertrag annehmen</button>
          </div>
        </dialog>
      `;
    }

    return `
      <dialog class="modal-box modal-box--md game-dialog" data-game-dialog="required" aria-labelledby="investment-title">
        <header class="u-stack-xs">
          <h2 id="investment-title" class="u-m-0">Angebote von ${decisionText(inv.investorName)}</h2>
          <span class="u-text-sm txt-muted">${decisionText(inv.investorRole)}${inv.inbound ? ' · Jahresanfrage' : ''}</span>
        </header>
        <div class="method-grid-2 u-mt-3">
          ${contracts.map(([id, deal]) => `<section class="gw-card gw-card--sunk u-stack-sm">
            <h3 class="u-text-md u-m-0">${decisionText(deal.title)}</h3>
            ${dealSummary(deal)}
            <button type="button" class="btn-soft" data-action="inspect-contract" data-deal="${id}">Vertrag lesen</button>
            <button type="button" class="btn btn--secondary" data-action="pick-investor" data-deal="${id}">Angebot annehmen</button>
          </section>`).join('')}
        </div>
        <div class="career-report__actions u-mt-3">
          <button type="button" class="btn-soft" data-action="pick-investor" data-deal="decline">Beide Angebote ablehnen</button>
        </div>
      </dialog>
    `;
  }

  // 5) Events
  if (ui.screen === 'play' && g && g.pendingEventModal) {
    const ev = g.pendingEventModal;
    return `
      <dialog class="modal-box modal-box--md game-dialog" data-game-dialog="required" aria-labelledby="event-title" aria-describedby="event-description">
        <header class="u-stack-xs">
          <span class="u-text-xs txt-muted">${decisionText(ev.category)} · Monat ${g.month}</span>
          <h2 id="event-title" class="u-m-0">${decisionText(ev.title)}</h2>
        </header>
        <p id="event-description" class="txt-body">${decisionText(ev.description)}</p>
        <div class="u-stack-sm">
          ${ev.choices.map((choice, index) => {
            const shortfall = -(choice.fx?.cash || 0) - g.cash;
            return `<button type="button" class="decision-choice" data-action="resolve-event" data-idx="${index}">
              <strong>${decisionText(choice.label)}</strong>
              ${renderFxPreview(choice)}
              ${shortfall > 0 ? `<span class="u-text-sm txt-bad">Der Firmenkasse fehlen dafür ${formatEUR(shortfall)}.</span>` : ''}
            </button>`;
          }).join('')}
        </div>
      </dialog>
    `;
  }

  if (ui.modal === 'glossary') {
    // Term links (lex) also appear on the setup screens, so this dialog must work without a game.
    const item = ui.glossaryKey ? GLOSSARY[ui.glossaryKey] : null;
    const v22 = g ? ensureV22State(g) : null;
    return `<dialog class="modal-box modal-box--md game-dialog" id="glossary-dialog" data-game-dialog="optional" aria-labelledby="lexicon-title">
      <header class="modal-head">
        <h2 id="lexicon-title">Finanz-Lexikon</h2>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Lexikon schließen">${icon('close', 16)}</button>
      </header>
      ${item ? `<div class="gw-callout gw-callout--accent"><strong>${esc(item.term)}</strong><p class="u-mt-1 u-mb-0">${decisionText(item.text)}</p></div>` : ''}
      ${
        v22
          ? `<h3 class="modal-section-lbl">Einstellungen</h3>
      <div class="u-grid-auto">
        <button type="button" class="switch" role="switch" aria-checked="${Boolean(v22.plainLanguage)}" data-action="toggle-plain-mode">
          <span class="switch__track" aria-hidden="true"></span>
          <span class="switch__text">Klartext-Sprache<small>Ersetzt BWL-Begriffe im Spiel, z. B. Cashflow durch Monats-Plus.</small></span>
        </button>
        <button type="button" class="switch" role="switch" aria-checked="${Boolean(v22.noraTaxAutopilot)}" data-action="toggle-nora-autopilot">
          <span class="switch__track" aria-hidden="true"></span>
          <span class="switch__text">Steuer-Autopilot von Nora<small>Nora erledigt Steuer-Kleinigkeiten automatisch (+3 % Spar-Bonus).</small></span>
        </button>
      </div>`
          : ''
      }
      <h3 class="modal-section-lbl">Grundbegriffe in Klartext</h3>
      <div class="term-list">
        ${FINANCE_GLOSSARY.map((t) => `<div class="term"><div class="term__name">${esc(t.term)} <span class="term__plain">= ${esc(t.plain)}</span></div><p class="term__desc">${decisionText(t.desc)}</p></div>`).join('')}
      </div>
      <h3 class="modal-section-lbl">Fachbegriffe nachschlagen</h3>
      <div class="chip-row">
        ${Object.entries(GLOSSARY).map(([k, v]) => `<button type="button" class="chip" aria-pressed="${k === ui.glossaryKey}" data-action="open-lex" data-key="${k}">${esc(v.term)}</button>`).join('')}
      </div>
    </dialog>`;
  }
  if (ui.modal === 'news' && g) {
    g.unreadNews = 0;
    const cyc = getMarketCycle(g);
    const leftMonths = Math.max(1, Number(g.engagement?.marketCycleLeft || 6));
    const cycleTone = cyc.id === 'boom' ? 'good' : cyc.id === 'crisis' ? 'bad' : 'stable';
    const flash = g.engagement?.flashDeal || null;
    const enriched = g.newsFeed.map((n) => ({ entry: n, info: classifyNewsEntry(n) }));
    const filter = ui.newsFilter || 'all';
    const counts = {
      all: enriched.length,
      market: enriched.filter((x) => x.info.group === 'market').length,
      ops: enriched.filter((x) => x.info.group === 'ops').length,
      finance: enriched.filter((x) => x.info.group === 'finance').length
    };
    const visible = filter === 'all' ? enriched : enriched.filter((x) => x.info.group === filter);
    return `<dialog class="modal-box modal-box--md game-dialog" id="news-dialog" data-game-dialog="optional" aria-labelledby="news-title">
      <header class="modal-head">
        <div>
          <h2 id="news-title">Mitteilungen &amp; Marktlage</h2>
          <span class="u-text-xs txt-muted">Live-Lagebild, Betriebsprotokoll und Schnellzugriffe</span>
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Mitteilungen schließen">${icon('close', 16)}</button>
      </header>
      <div class="u-stack-sm">
        <section class="gw-card gw-card--sunk u-stack-xs" aria-label="Aktuelle Marktlage">
          <div class="u-between">
            <span class="live-wire__status live-wire__status--${cycleTone}">
              <span class="live-wire__dot" aria-hidden="true"></span>
              <span>Marktlage: ${decisionText(cyc.name)}</span>
            </span>
            <span class="u-text-xs txt-muted">noch ca. ${leftMonths} Mon.</span>
          </div>
          <p class="u-text-sm u-m-0">${decisionText(cyc.desc)}</p>
          ${
            flash
              ? `<div class="u-between u-mt-xs">
                  <span class="u-text-xs"><strong>Eilangebot:</strong> ${decisionText(flash.title)} (${decisionText(flash.desc)})</span>
                  <button type="button" class="btn-soft btn-soft--compact" data-action="ticker-open" data-kind="claim-flash-deal">Sichern (${formatEUR(flash.cost)})</button>
                </div>`
              : ''
          }
        </section>
        <div class="subtab-bar" role="group" aria-label="Mitteilungen filtern">
          <button type="button" class="subtab-pill ${filter === 'all' ? 'active' : ''}" aria-pressed="${filter === 'all'}" data-action="set-news-filter" data-filter="all">Alle (${counts.all})</button>
          <button type="button" class="subtab-pill ${filter === 'market' ? 'active' : ''}" aria-pressed="${filter === 'market'}" data-action="set-news-filter" data-filter="market">Markt (${counts.market})</button>
          <button type="button" class="subtab-pill ${filter === 'ops' ? 'active' : ''}" aria-pressed="${filter === 'ops'}" data-action="set-news-filter" data-filter="ops">Betrieb (${counts.ops})</button>
          <button type="button" class="subtab-pill ${filter === 'finance' ? 'active' : ''}" aria-pressed="${filter === 'finance'}" data-action="set-news-filter" data-filter="finance">Finanzen (${counts.finance})</button>
        </div>
        ${
          visible.length === 0
            ? '<p class="u-text-sm txt-muted">Keine Mitteilungen in dieser Kategorie.</p>'
            : `<div class="u-stack-sm u-scroll-y-lg">${visible
                .map(({ entry: n, info }) => {
                  const act = info.action && info.action.modal !== 'news' ? info.action : null;
                  return `<article class="gw-card gw-card--sunk u-stack-xs">
                    <div class="u-between">
                      <span class="live-wire__cat">${icon(info.icon || 'chat', 13)}<strong>${decisionText(n.sender)}</strong> <span class="txt-muted">· Monat ${n.month}</span></span>
                      ${
                        act
                          ? `<button type="button" class="btn-soft btn-soft--compact" data-action="ticker-open" data-kind="${esc(act.kind)}" data-modal="${esc(act.modal || '')}" data-view="${esc(act.view || '')}" data-room="${esc(act.room || '')}" data-floor="${esc(String(act.floor || 1))}" data-bank-tab="${esc(act.bankTab || '')}">${decisionText(act.label)}</button>`
                          : ''
                      }
                    </div>
                    <div class="u-text-sm">${decisionText(n.text)}</div>
                  </article>`;
                })
                .join('')}</div>`
        }
      </div>
    </dialog>`;
  }
  if (ui.modal === 'races' && g) {
    const m = computeMetrics(g);
    return `<dialog class="modal-box modal-box--md game-dialog" id="races-dialog" data-game-dialog="optional" aria-labelledby="market-races-title">
      <header class="modal-head">
        <h2 id="market-races-title">Marktrennen gegen ${esc(g.rival.name)}</h2>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Marktrennen schließen">${icon('close', 16)}</button>
      </header>
      ${RIVAL_RACES.map((race) => {
        const result = g.raceResults[race.id];
        const own = race.metric === 'valuation' ? m.valuation : g[race.metric];
        const rival = g.rival.active ? g.rival[race.metric] : 0;
        return `<div class="ledger-row">
          <div class="u-stack-xs">
            <strong>${decisionText(race.label)}</strong>
            <span class="u-text-xs txt-muted">Du ${formatNumber(own)} · Konkurrenz ${formatNumber(rival)} · Ziel ${formatNumber(race.goal)}</span>
          </div>
          <div class="ledger-row__val">${result === 'won' ? 'Gewonnen' : result === 'lost' ? 'Zweiter Platz' : `+${race.rewardRep} Ruf bei Sieg`}</div>
        </div>`;
      }).join('')}
    </dialog>`;
  }
  if (ui.modal === 'legal-tax' && g) {
    const to = ensureTaxOffice(g);
    const curForm = getLegalFormDef(g.legalForm);
    const shieldLeft = Math.max(0, (to.shieldUntilMonth || 0) - g.month);
    const mTax = computeMetrics(g);
    const noraAdvice = getNoraLegalFormAdvice(g, mTax);
    return `<dialog class="modal-box modal-box--xl game-dialog" id="legal-tax-dialog" data-game-dialog="optional" aria-labelledby="legal-tax-title">
      <header class="modal-head">
        <div>
          <h2 id="legal-tax-title">Gesellschaftsformen und Finanzamt</h2>
          <span class="u-text-xs txt-muted">Aktuelle Rechtsform: <strong>${decisionText(curForm.name)}</strong> · Kasse: <strong>${formatEUR(g.cash)}</strong></span>
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Steuer-Dialog schließen">${icon('close', 16)}</button>
      </header>

      <div class="nora-advice-card">
        <div class="avatar-frame avatar-frame--sm">${renderCharacterAvatar('nova-ai-chief')}</div>
        <div class="u-stack-xs u-text-sm">
          <strong class="txt-accent">${decisionText(noraAdvice.title)}</strong>
          <p class="u-m-0 txt-body">${decisionText(noraAdvice.reason)}</p>
          <p class="u-m-0 u-text-xs txt-muted">${decisionText(noraAdvice.alternative)}</p>
        </div>
      </div>

      <section class="gw-callout gw-callout--warn u-stack-sm u-mb-4">
        <div class="u-between">
          <strong>Finanzamt und Betriebsprüfungen</strong>
          <span class="u-text-sm num">Compliance: <strong class="${to.compliance >= 75 ? 'txt-good' : to.compliance >= 50 ? 'txt-warn' : 'txt-bad'}">${to.compliance} %</strong>${shieldLeft > 0 ? ` · Rechtssicherheit: ${shieldLeft} Mon.` : ''}</span>
        </div>
        <div class="u-row-tight">
          <button type="button" class="btn-soft" data-action="tax-office-act" data-op="self-audit">Beleg- und Vorab-Steuercheck (-600 € · +18 % Compliance)</button>
          <button type="button" class="btn-soft btn--good" data-action="tax-office-act" data-op="binding-ruling">Verbindliche Auskunft (-1.500 € · 12 Mon. Schutz)</button>
          <button type="button" class="btn-soft btn--warn" data-action="tax-office-act" data-op="trigger-voluntary-audit">Finanzamt-Prüfung jetzt anstoßen</button>
          <button type="button" class="btn-soft" data-action="quick-bank-tab" data-tab="taxes">Steuer-Cockpit (AfA/IAB)</button>
        </div>
      </section>

      <h3 class="modal-section-lbl u-mt-0">Alle 13 deutschen Gesellschaftsformen</h3>
      <div class="legal-grid">
        ${LEGAL_FORMS_CATALOG.map((lf) => {
          const isCur = g.legalForm === lf.id;
          const isRec = noraAdvice.recommendedId === lf.id;
          return `<article class="legal-card ${isCur ? 'current' : ''} ${isRec && !isCur ? 'legal-card--recommended' : ''}">
            <div class="u-between u-mb-1">
              <strong class="u-row-tight"><span>${decisionText(lf.name)}</span>${isRec ? '<span class="gw-badge gw-badge--accent">Noras Tipp</span>' : ''}</strong>
              ${isCur ? '<span class="gw-badge gw-badge--good">Aktiv</span>' : `<button type="button" class="btn-soft btn--sm" data-action="switch-legal-form" data-form="${lf.id}">Wechseln (-${formatCompactEUR(lf.setupFee)})</button>`}
            </div>
            <div class="u-text-xs txt-muted u-mb-2 num">
              Mindestkapital: <strong>${formatCompactEUR(lf.minCash)}</strong> · Gebühren: <strong>${formatCompactEUR(lf.setupFee)}</strong> · Haftung: <strong>${decisionText(lf.liability)}</strong>
            </div>
            <div class="u-text-xs u-mb-1">
              <strong class="txt-good">Vorteile:</strong>
              <ul class="compact-list compact-list--xs">${lf.pros.map((x) => `<li>${decisionText(x)}</li>`).join('')}</ul>
            </div>
            <div class="u-text-xs">
              <strong class="txt-bad">Nachteile:</strong>
              <ul class="compact-list compact-list--xs">${lf.cons.map((x) => `<li>${decisionText(x)}</li>`).join('')}</ul>
            </div>
          </article>`;
        }).join('')}
      </div>
    </dialog>`;
  }
  if (ui.modal === 'world-empire' && g) {
    const ge = ensureGlobalEmpire(g);
    const wTab = ui.worldTab || 'map';
    const { country: selCountry, city: selCity } = resolveCountryAndCity(ui.worldRegion, ui.worldCity);
    return `<dialog class="modal-box modal-box--xl game-dialog" id="world-empire-dialog" data-game-dialog="optional" aria-labelledby="world-empire-title">
      <header class="modal-head">
        <div>
          <h2 id="world-empire-title">Welt-Imperium: Immobilien, Übernahmen und Großprojekte</h2>
          <span class="u-text-xs txt-muted num">Firma: <strong>${formatCompactEUR(g.cash)}</strong> · Privat: <strong>${formatCompactEUR(g.privateLife.savings)}</strong> · Konzern-Multiplikator: <strong>${ge.mergeMultiplier.toFixed(2)}x</strong></span>
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Welt-Imperium schließen">${icon('close', 16)}</button>
      </header>

      <div class="priv-tabs u-mb-3">
        <button type="button" class="seg-btn ${wTab === 'map' ? 'active' : ''}" data-action="world-tab" data-tab="map">Weltkarte und Immobilien (${ge.worldProps.length})</button>
        <button type="button" class="seg-btn ${wTab === 'ma' ? 'active' : ''}" data-action="world-tab" data-tab="ma">Beteiligungen und Fusion</button>
        <button type="button" class="seg-btn ${wTab === 'mega' ? 'active' : ''}" data-action="world-tab" data-tab="mega">Großprojekte (${ge.megaProjects.length}/${MEGA_PROJECTS.length})</button>
      </div>

      ${wTab === 'map' ? `
        <div class="world-map-box">
          <img src="./assets/world-map.svg" alt="Weltkarte" width="900" height="450" class="world-map-svg" />
          ${WORLD_COUNTRIES.map((c) => {
            const cnt = ge.worldProps.filter((p) => (p.countryId || p.regionId) === c.id).length;
            return `<button type="button" class="map-pin ${c.id === selCountry.id ? 'active' : ''}" style="left:${c.x}%;top:${c.y}%;" data-action="world-region" data-region="${c.id}" aria-label="${esc(c.name)} (${c.cities.length} Städte)" title="${esc(c.name)} (${c.cities.length} Städte)">${esc(c.name.slice(0, 2).toUpperCase())}${cnt ? ` <b>${cnt}</b>` : ''}</button>`;
          }).join('')}
        </div>

        <div class="chip-row u-mt-3 u-mb-2">
          ${WORLD_COUNTRIES.map((c) => `<button type="button" class="chip" aria-pressed="${c.id === selCountry.id}" data-action="world-region" data-region="${c.id}">${esc(c.name)}</button>`).join('')}
        </div>

        <section class="gw-card gw-card--sunk u-stack-sm u-mb-3">
          <div class="u-between">
            <strong>${esc(selCountry.name)}</strong>
            <span class="u-text-xs txt-muted">${decisionText(selCountry.taxHint)}</span>
          </div>
          <div class="chip-row">
            ${selCountry.cities.map((ct) => `<button type="button" class="chip" aria-pressed="${ct.id === selCity.id}" data-action="world-city" data-city="${ct.id}">${esc(ct.name)}</button>`).join('')}
          </div>
          <p class="u-text-xs txt-muted u-m-0 num">
            <strong>${esc(selCity.name)}:</strong> ${decisionText(selCity.hint)} · Preis-Niveau <strong>${selCity.priceMult}x</strong> · Miet-Niveau <strong>${selCity.rentMult}x</strong>
          </p>

          <div class="u-grid-auto">
            ${WORLD_PROP_TYPES.map((t) => {
              const pr = Math.round(t.basePrice * selCity.priceMult);
              const rt = Math.round(t.baseRent * selCity.rentMult);
              const yieldPct = pr > 0 && rt > 0 ? ((rt * 12 / pr) * 100).toFixed(1) : '0.0';
              const statusTone = t.initialStatus === 'rented' ? 'gw-badge--good' : t.initialStatus === 'vacant' ? 'gw-badge--warn' : 'gw-badge--info';
              return `<article class="world-prop-card u-stack-xs">
                <div class="u-between">
                  <strong>${decisionText(t.name)}</strong>
                  <strong class="txt-accent num">${formatCompactEUR(pr)}</strong>
                </div>
                <div><span class="gw-badge ${statusTone}">${decisionText(t.statusLabel)}</span></div>
                <div class="u-text-xs num">
                  ${rt > 0 ? `Miete: <strong>+${formatCompactEUR(rt)}/M.</strong> · Rendite: <strong>${yieldPct} % p.a.</strong>` : 'Nach Neubau: bis +15 % höhere Miete als Bestand.'}
                </div>
                <div class="u-text-xs txt-body"><strong>Mehrwert:</strong> ${decisionText(t.benefit)}</div>
                <div class="u-row-tight">
                  ${(t.options || []).map((opt) => `<span class="gw-badge">${decisionText(opt)}</span>`).join('')}
                </div>
                <div class="u-row-tight u-mt-2">
                  <button type="button" class="btn-soft u-flex-1" data-action="world-buy" data-region="${selCountry.id}" data-city="${selCity.id}" data-type="${t.id}" data-owner="company">Firma kaufen</button>
                  <button type="button" class="btn-soft u-flex-1" data-action="world-buy" data-region="${selCountry.id}" data-city="${selCity.id}" data-type="${t.id}" data-owner="private">Privat kaufen</button>
                </div>
              </article>`;
            }).join('')}
          </div>
        </section>

        <h3 class="modal-section-lbl u-mt-0">Globales Immobilien-Portfolio (${ge.worldProps.length})</h3>
        ${ge.worldProps.length === 0
          ? '<p class="u-text-sm txt-muted">Wähle oben ein Land und eine Stadt, um ein Grundstück oder Gebäude zu kaufen.</p>'
          : `<div class="u-stack-sm">${ge.worldProps.map((p) => `<article class="gw-card gw-card--sunk u-stack-xs">
              <div class="u-between">
                <strong class="u-row-tight">
                  <span>${decisionText(p.name)}</span>
                  <span class="gw-badge">${p.owner === 'private' ? 'Privat' : 'Firma'}</span>
                  <span class="gw-badge ${p.typeId === 'plot' ? 'gw-badge--info' : p.rented ? 'gw-badge--good' : 'gw-badge--warn'}">${p.typeId === 'plot' ? 'Unbebaut' : p.rented ? 'Vermietet' : 'Leerstand'}</span>
                  ${p.renovated ? '<span class="gw-badge gw-badge--good">A+</span>' : ''}
                </strong>
                <span class="u-text-xs num">Wert: <strong>${formatCompactEUR(p.value)}</strong> · Miete: <strong>${p.rented ? `+${formatCompactEUR(p.monthlyRent)}/M.` : '0 €/M.'}</strong></span>
              </div>
              <div class="u-row-tight">
                ${p.typeId === 'plot'
                  ? `<button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="mfh">Neubau MFH</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="office">Neubau Hochhaus</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="datacenter">Neubau Rechenzentrum</button>`
                  : `<button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="toggle-rent">${p.rented ? 'Leerstand setzen' : 'Jetzt vermieten'}</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="renovate" ${p.renovated ? 'disabled' : ''}>Sanieren</button>
                     <button type="button" class="btn-soft btn--bad" data-action="world-manage" data-uid="${p.uid}" data-op="demolish">Abreißen</button>`}
                <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="transfer">${p.owner === 'private' ? 'In Firma übertragen' : 'Ins Private übertragen'}</button>
                <button type="button" class="btn-soft btn--good" data-action="world-manage" data-uid="${p.uid}" data-op="sell">Verkaufen (${formatCompactEUR(Math.round(p.value * 0.96))})</button>
              </div>
            </article>`).join('')}</div>`}
      ` : wTab === 'ma' ? `
        <p class="u-text-sm txt-muted u-mt-0">Investiere in andere Unternehmen für laufende Dividenden, kaufe sie vollständig auf oder fusioniere sie für einen dauerhaften Konzern-Multiplikator.</p>
        <div class="u-stack-sm">
          ${TARGET_COMPANIES.map((tc) => {
            const rec = ge.investments[tc.id] || { stakePct: 0, merged: false };
            return `<article class="gw-card ${rec.merged ? 'gw-callout--good' : 'gw-card--sunk'} u-stack-xs">
              <div class="u-between">
                <strong>${decisionText(tc.name)} <span class="u-text-xs txt-muted">(${decisionText(tc.sector)})</span></strong>
                <span class="u-text-xs num">Wert: <strong>${formatCompactEUR(tc.baseVal)}</strong> · Gewinn: <strong>+${formatCompactEUR(tc.baseProfit)}/M.</strong> · Anteil: <strong>${rec.stakePct} %</strong></span>
              </div>
              <div class="u-row-tight">
                ${rec.merged
                  ? '<span class="gw-badge gw-badge--good">Mit dem Konzern fusioniert (+0,45x Multiplikator)</span>'
                  : `${rec.stakePct < 100 ? `<button type="button" class="btn-soft" data-action="ma-invest" data-id="${tc.id}" data-pct="10">+10 % (${formatCompactEUR(Math.round(tc.baseVal * 0.1))})</button>
                     <button type="button" class="btn-soft" data-action="ma-invest" data-id="${tc.id}" data-pct="25">+25 % (${formatCompactEUR(Math.round(tc.baseVal * 0.25))})</button>
                     <button type="button" class="btn-soft btn--accent" data-action="ma-invest" data-id="${tc.id}" data-pct="100">Komplett aufkaufen (${formatCompactEUR(Math.round(tc.baseVal * ((100 - rec.stakePct) / 100)))})</button>` : `<button type="button" class="btn btn--primary" data-action="ma-merge" data-id="${tc.id}">Mit Konzern fusionieren (+0,45x Multiplikator)</button>`}`}
              </div>
            </article>`;
          }).join('')}
        </div>
      ` : `
        <p class="u-text-sm txt-muted u-mt-0">Großprojekte erhöhen den laufenden Ertrag und den Konzern-Multiplikator dauerhaft.</p>
        <div class="u-stack-sm">
          ${MEGA_PROJECTS.map((mp) => {
            const done = ge.megaProjects.includes(mp.id);
            return `<article class="gw-card ${done ? 'gw-callout--good' : 'gw-card--sunk'} u-between">
              <div class="u-stack-xs">
                <strong>${decisionText(mp.name)}</strong>
                <span class="u-text-xs txt-muted">${decisionText(mp.desc)}</span>
                <span class="u-text-xs num">Ertrag: <strong class="txt-good">+${formatCompactEUR(mp.monthlyIncome)}/M.</strong> · Multiplikator: <strong>+${mp.multAdd}x</strong></span>
              </div>
              ${done ? '<span class="gw-badge gw-badge--good">Aktiv im Betrieb</span>' : `<button type="button" class="btn btn--primary" data-action="mega-fund" data-id="${mp.id}">Bauen (${formatCompactEUR(mp.cost)})</button>`}
            </article>`;
          }).join('')}
        </div>
      `}
    </dialog>`;
  }
  if (ui.modal === 'changelog') {
    return `<dialog class="modal-box modal-box--md game-dialog" id="changelog-dialog" data-game-dialog="optional" aria-labelledby="changelog-title">
      <header class="modal-head">
        <h2 id="changelog-title">Was ist neu in GründerWerk?</h2>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Änderungsprotokoll schließen">${icon('close', 16)}</button>
      </header>
      <div class="u-stack-md">
        ${RELEASE_NOTES.map((rn, idx) => `<article class="gw-card ${idx === 0 ? 'gw-card--selected' : 'gw-card--sunk'} u-stack-xs">
          <div class="u-between">
            <strong>v${esc(rn.version)}: ${decisionText(rn.title)}</strong>
            ${idx === 0 ? '<span class="gw-badge gw-badge--accent">Aktuell</span>' : ''}
          </div>
          <ul class="compact-list">
            ${rn.highlights.map((h) => `<li>${decisionText(h)}</li>`).join('')}
          </ul>
        </article>`).join('')}
      </div>
      <div class="month-report__footer">
        <button type="button" class="btn btn--primary" data-action="close-modal">Schließen</button>
      </div>
    </dialog>`;
  }
  if (ui.modal === 'multiplayer') {
    const mp = ui.mp;
    if (!mp.user) {
      const isReg = mp.authMode === 'register';
      return `<dialog class="modal-box modal-box--sm game-dialog" id="multiplayer-dialog" data-game-dialog="optional" aria-labelledby="mp-title">
        <header class="modal-head">
          <h2 id="mp-title">Mehrspieler-Konto</h2>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Mehrspieler schließen">${icon('close', 16)}</button>
        </header>
        <div class="gw-card gw-card--sunk u-between u-mb-3 u-text-xs">
          <span>${mp.mode === 'online' ? '<strong class="txt-good">Online-Server verbunden</strong>' : '<strong>Lokaler Mehrspieler-Modus</strong> (ohne Server nutzbar)'}</span>
          <span class="u-row-tight">
            <label for="mp-server-url" class="sr-only">Server-Adresse</label>
            <input id="mp-server-url" class="clean-input" value="${esc(mp.serverUrl || '')}" placeholder="Optional: http://IP:4173" />
            <button type="button" class="btn-soft btn--sm" data-action="mp-save-server">Verbinden</button>
          </span>
        </div>
        <p class="u-text-sm txt-muted u-mt-0">Mit einem Konto gründest du gemeinsame Koop-Unternehmen, chattest im GründerPhone und sicherst deinen Namen in der Bestenliste.</p>
        <div class="chip-row u-mb-3">
          <button type="button" class="chip" aria-pressed="${!isReg}" data-action="mp-switch-auth" data-mode="login">Einloggen</button>
          <button type="button" class="chip" aria-pressed="${isReg}" data-action="mp-switch-auth" data-mode="register">Neu registrieren</button>
        </div>
        ${mp.error ? `<div class="gw-callout gw-callout--bad u-mb-3">${esc(mp.error)}</div>` : ''}
        <div class="u-stack-sm">
          <label class="field">
            <span class="field__label">Benutzername</span>
            <input id="mp-auth-user" class="field__input" placeholder="Mindestens 3 Zeichen" maxlength="22" />
          </label>
          <label class="field">
            <span class="field__label">Passwort</span>
            <input id="mp-auth-pw" class="field__input" type="password" placeholder="Mindestens 4 Zeichen" maxlength="40" />
          </label>
          ${isReg ? `<label class="field">
            <span class="field__label">Kürzel oder Zeichen</span>
            <input id="mp-auth-avatar" class="field__input" value="GW" placeholder="z. B. GW" maxlength="4" />
          </label>` : ''}
          <button type="button" class="btn btn--primary" data-action="mp-submit-auth">${isReg ? 'Konto erstellen' : 'Einloggen'}</button>
        </div>
      </dialog>`;
    }
    return `<dialog class="modal-box modal-box--lg game-dialog" id="multiplayer-dialog" data-game-dialog="optional" aria-labelledby="mp-title">
      <header class="modal-head">
        <h2 id="mp-title">Mehrspieler und Koop-Unternehmen</h2>
        <div class="u-row-tight">
          <span class="gw-badge gw-badge--accent">${esc(mp.user.displayName)}</span>
          <button type="button" class="btn-soft" data-action="mp-logout">Abmelden</button>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Mehrspieler schließen">${icon('close', 16)}</button>
        </div>
      </header>
      ${mp.error ? `<div class="gw-callout gw-callout--bad u-mb-3">${esc(mp.error)}</div>` : ''}
      <div class="u-grid-2 u-mb-4">
        <section class="gw-card gw-card--sunk u-stack-sm">
          <strong class="u-text-sm">Gemeinsames Unternehmen gründen</strong>
          <label class="field">
            <span class="field__label">Firmenname</span>
            <input id="mp-coop-name" class="field__input" placeholder="z. B. Allianz Tech" maxlength="36" />
          </label>
          <label class="field">
            <span class="field__label">Branche</span>
            <select id="mp-coop-idea" class="clean-input">
              ${STARTUP_IDEAS.map((id) => `<option value="${id.id}">${decisionText(id.name)}</option>`).join('')}
            </select>
          </label>
          <button type="button" class="btn btn--primary u-w-full" data-action="mp-create-coop">Koop-Firma gründen (+10.000 €)</button>
        </section>
        <section class="gw-card gw-card--sunk u-stack-sm">
          <strong class="u-text-sm">Bestehender Firma beitreten</strong>
          <p class="u-text-xs txt-muted u-m-0">Gib den Beitritts-Code deiner Mitgründer ein (z. B. COOP-4821).</p>
          <label class="field">
            <span class="field__label">Beitritts-Code</span>
            <input id="mp-coop-code" class="field__input" placeholder="COOP-1234" maxlength="16" />
          </label>
          <button type="button" class="btn btn--secondary u-w-full" data-action="mp-join-coop">Als Mitgründer beitreten</button>
        </section>
      </div>

      <h3 class="modal-section-lbl u-mt-0">Gemeinsame Unternehmen (${mp.coops.length})</h3>
      ${mp.coops.length === 0
        ? '<p class="u-text-sm txt-muted">Noch keine Koop-Firma vorhanden. Gründe oben eine oder tritt per Code bei.</p>'
        : `<div class="u-stack-sm">${mp.coops.map((c) => `<article class="gw-card gw-card--sunk u-stack-xs">
            <div class="u-between">
              <strong class="u-row-tight"><span>${esc(c.name)}</span><span class="gw-badge">Code: ${esc(c.joinCode)}</span></strong>
              <span class="u-text-xs u-fw-700 num">Kasse ${formatEUR(c.cash)} · Wert ${formatEUR(c.valuation)} · ${c.customers} Kunden</span>
            </div>
            <div class="u-text-xs txt-muted">Mitgründer (${c.members.length}): ${c.members.map((m) => esc(m.displayName)).join(', ')}</div>
            <div class="u-row-tight">
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="deposit">+5.000 € einzahlen</button>
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="campaign">Koop-Kampagne (-8.000 €)</button>
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="upgrade">Ausbau Stufe ${c.level + 1} (-15.000 €)</button>
              <button type="button" class="btn-soft btn--accent" data-action="mp-open-coop-chat" data-coop="${c.id}">Firmen-Chat im Handy</button>
            </div>
            ${(c.log || []).length ? `<div class="u-text-xs txt-muted">${(c.log || []).slice(0, 3).map((l) => `<div>· ${decisionText(l.text)}</div>`).join('')}</div>` : ''}
          </article>`).join('')}</div>`}
    </dialog>`;
  }
  if (ui.modal === 'dynasty') {
    const dyn = ui.dynasty;
    const st = getAlbumStats(dyn);
    const unlocked = new Set(dyn.unlockedUpgrades || []);
    const gotTrophies = new Set(dyn.album?.trophies || []);
    const gotPerks = new Set(dyn.album?.perks || []);
    const gotIdeas = new Set(dyn.album?.ideas || []);
    return `<dialog class="modal-box modal-box--lg game-dialog" id="dynasty-dialog" data-game-dialog="optional" aria-labelledby="dynasty-title">
      <header class="modal-head">
        <h2 id="dynasty-title">Dynastie, Chronik und Sammelalbum</h2>
        <div class="u-row-tight">
          <span class="gw-badge gw-badge--accent num">${dyn.legacyPoints || 0} Vermächtnispunkte</span>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Dynastie schließen">${icon('close', 16)}</button>
        </div>
      </header>

      <h3 class="modal-section-lbl u-mt-0">Vermächtnis-Boni (für künftige Partien)</h3>
      <div class="perk-grid u-mb-4">
        ${LEGACY_UPGRADES.map((u) => {
          const has = unlocked.has(u.id);
          const canBuy = !has && (dyn.legacyPoints || 0) >= u.cost;
          return `<article class="perk-card ${has ? 'owned' : ''} u-stack-xs">
            <div class="perk-top"><strong>${decisionText(u.name)}</strong></div>
            <p class="u-text-xs txt-body u-m-0">${decisionText(u.desc)}</p>
            ${has ? '<span class="gw-badge gw-badge--good">Dauerhaft aktiv</span>' : `<button type="button" class="btn-soft perk-buy-btn" data-action="buy-legacy" data-upgrade="${u.id}" ${canBuy ? '' : 'disabled'}>${u.cost} Punkte</button>`}
          </article>`;
        }).join('')}
      </div>

      <h3 class="modal-section-lbl">Sammelalbum (${st.done}/${st.total} · ${st.pct} %)</h3>
      <div class="album-bar"><div class="album-bar-fill" style="width:${st.pct}%;"></div></div>
      <div class="album-section-title">Trophäen (${gotTrophies.size}/${ALBUM_TROPHIES.length})</div>
      <div class="album-grid">
        ${ALBUM_TROPHIES.map((t) => {
          const has = gotTrophies.has(t.id);
          return `<div class="album-slot ${has ? 'got' : 'locked'}" title="${decisionText(t.hint)}"><div><strong>${has ? decisionText(t.name) : 'Noch offen'}</strong><small>${decisionText(t.hint)}</small></div></div>`;
        }).join('')}
      </div>
      <div class="album-section-title">Entdeckte Vorteile (${gotPerks.size}/${PERK_CATALOG.length})</div>
      <div class="album-pills">
        ${PERK_CATALOG.map((pk) => `<span class="album-pill ${gotPerks.has(pk.id) ? 'got' : 'locked'}">${gotPerks.has(pk.id) ? decisionText(pk.name) : 'Offen'}</span>`).join('')}
      </div>
      <div class="album-section-title">Gespielte Branchen (${gotIdeas.size}/${STARTUP_IDEAS.length})</div>
      <div class="album-pills">
        ${STARTUP_IDEAS.map((id) => `<span class="album-pill ${gotIdeas.has(id.id) ? 'got' : 'locked'}">${gotIdeas.has(id.id) ? decisionText(id.name) : 'Offen'}</span>`).join('')}
      </div>

      <h3 class="modal-section-lbl">Familien-Stammbaum (${(dyn.familyTree || []).length} Generationen)</h3>
      ${(dyn.familyTree || []).length === 0
        ? '<p class="u-text-sm txt-muted">Im Lebensweg ab 14 kannst du dein Erbe über mehrere Generationen weitergeben. Hier erscheint deine Chronik.</p>'
        : `<div class="family-tree-list">${dyn.familyTree.map((ft) => `<div class="family-tree-item"><strong>Gen. ${ft.generation} · ${esc(ft.founderName)}</strong> <span class="ft-years">${esc(ft.years)}</span><div class="u-text-xs txt-muted">${esc(ft.companyName)} · ${decisionText(ft.eraName)} · Vermögen: <strong>${formatEUR(ft.wealth)}</strong></div></div>`).join('')}</div>`}

      <h3 class="modal-section-lbl">Chronik abgeschlossener Leben (${dyn.hallOfFame.length})</h3>
      ${dyn.hallOfFame.length === 0
        ? '<p class="u-text-sm txt-muted">Nach deinem ersten abgeschlossenen Lauf (Exit, Rente oder Neubeginn) erscheint der Eintrag hier.</p>'
        : `<div class="u-stack-xs">${dyn.hallOfFame.slice(0, 8).map((r, i) => `<div class="gw-card gw-card--sunk u-between u-text-sm num"><div><strong>#${i + 1} ${esc(r.founderName)} · ${esc(r.companyName)}</strong> <span class="txt-muted">(${decisionText(r.rankTitle)} · ${r.months} Mon. · ${decisionText(r.phase)})</span></div><strong>${formatEUR(r.wealth)}</strong></div>`).join('')}</div>`}
      <div class="u-row-tight u-mt-4">
        ${g ? '<button type="button" class="btn-soft" data-action="download-career-card">Lebenslauf-Karte (PNG)</button><button type="button" class="btn-soft" data-action="copy-career-text">Aktuelle Bilanz kopieren</button>' : ''}
        <button type="button" class="btn-soft" data-action="export-backup">Backup exportieren</button>
        <button type="button" class="btn-soft" data-action="import-backup">Backup importieren</button>
      </div>
    </dialog>`;
  }
  if (ui.modal === 'strategy' && g && g.engagement) {
    const e = g.engagement;
    const phaseIdx = e.phaseIdx || 0;
    const advice = getMentorAdvice(g);
    const activeSyns = getActiveSynergies(g);
    const activeSynIds = new Set(activeSyns.map((x) => x.id));
    const tagCounts = getActiveTagCounts(g);
    const owned = new Set(e.perks || []);
    return `<dialog class="modal-box modal-box--lg game-dialog" id="strategy-dialog" data-game-dialog="optional" aria-labelledby="strategy-title">
      <header class="modal-head">
        <h2 id="strategy-title">Strategie, Mentor und Synergien</h2>
        <div class="u-row-tight">
          <span class="gw-badge gw-badge--accent num">${e.fame || 0} Ruhm</span>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Strategie schließen">${icon('close', 16)}</button>
        </div>
      </header>

      <div class="strat-phases">${COMPANY_PHASES.map((ph, i) => `<div class="strat-phase ${i === phaseIdx ? 'active' : i < phaseIdx ? 'done' : ''}"><span>${decisionText(ph.name)}</span></div>`).join('')}</div>

      ${(() => {
        const ct = getCharacterTicker(g);
        return ct.length ? `<div class="strat-status-row">${ct.map((t) => `<span class="gw-badge">${decisionText(t.text)}</span>`).join('')}</div>` : '';
      })()}
      <div class="mentor-card mentor-${advice.tone}">
        <div class="mentor-head"><strong>${esc(e.mentor?.name || 'Katja Bergmann')}</strong> <span>${esc(e.mentor?.role || 'Mentor')} · Vertrauen ${e.mentor?.trust ?? 50} %</span></div>
        <p class="u-mt-1 u-mb-0 u-text-sm">„${decisionText(advice.text)}“</p>
      </div>

      ${(() => {
        const mp45 = ensureMasterplan(g);
        const rating = computeCreditRating(g);
        const subOpts = STARTUP_IDEAS.filter((id) => id.id !== g.ideaId && !(mp45.subsidiaries || []).some((x) => x.ideaId === id.id));
        const ratingBadge = rating.score >= 70 ? 'gw-badge--good' : rating.score >= 45 ? 'gw-badge--warn' : 'gw-badge--bad';
        return `<section class="mp45-panel u-stack-sm">
          <div class="u-between">
            <span class="gw-badge ${ratingBadge}">Bonität: ${decisionText(rating.label)}</span>
            <span class="u-text-xs txt-muted u-italic">${decisionText(mp45.lastQuote || '„Jeder Betrieb wächst mit seinen Entscheidungen.“')}</span>
          </div>
          <div class="u-row-tight">
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="weekly">Wochen-Mission (${mp45.weeklyTier}/3)</button>
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="risk-deal" ${mp45.riskDealMonth === g.month ? 'disabled' : ''}>Monats-Risiko-Deal</button>
            <button type="button" class="btn-soft ${mp45.insurance ? 'btn--good' : ''}" data-action="mp45-act" data-act="insurance">Schutzbrief ${mp45.insurance ? '(Aktiv)' : '(-450 €/M.)'}</button>
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="esop" ${mp45.esopActive ? 'disabled' : ''}>${mp45.esopActive ? 'Mitarbeiter-ESOP aktiv' : 'Mitarbeiter-ESOP'}</button>
            <button type="button" class="btn-soft ${mp45.autopilot ? 'btn--accent' : ''}" data-action="mp45-act" data-act="autopilot">Auto-Pilot ${mp45.autopilot ? '(An)' : '(Aus)'}</button>
            ${g.rival?.active ? `<button type="button" class="btn-soft btn--warn" data-action="mp45-act" data-act="takeover">${esc(g.rival.name)} übernehmen</button>` : ''}
            <button type="button" class="btn-soft" data-action="copy-seed">Seed kopieren</button>
          </div>
          <div class="u-row-tight u-text-xs">
            <strong>Multi-Branchen-Holding (${(mp45.subsidiaries || []).length}/3):</strong>
            ${(mp45.subsidiaries || []).map((sb) => `<span class="gw-badge">${decisionText(sb.name)} (+6.000 €/M.)</span>`).join('')}
            ${(mp45.subsidiaries || []).length < 3 && subOpts.length ? `<label for="mp45-sub-idea" class="sr-only">Branche der Tochterfirma</label><select id="mp45-sub-idea" class="clean-input">${subOpts.map((o) => `<option value="${o.id}">${decisionText(o.name)}</option>`).join('')}</select><button type="button" class="btn-soft" data-action="mp45-act" data-act="subsidiary">Tochterfirma gründen (-85.000 €)</button>` : ''}
          </div>
        </section>`;
      })()}

      <h3 class="modal-section-lbl">Synergien (${activeSyns.length}/${SYNERGIES.length} aktiv)</h3>
      <div class="syn-grid">
        ${SYNERGIES.map((syn) => {
          const on = activeSynIds.has(syn.id);
          return `<article class="syn-card ${on ? 'active' : ''}">
            <div><strong>${decisionText(syn.name)}</strong> <span class="syn-req">${decisionText(syn.reqText)}</span></div>
            <div class="u-text-xs txt-muted">${decisionText(syn.effectText)}</div>
          </article>`;
        }).join('')}
      </div>

      <div class="u-row-tight u-mt-3 u-mb-2">
        <strong class="u-text-sm">Vorteils-Deck</strong>
        ${Object.entries(PERK_TAGS).map(([k, t]) => `<span class="perk-tag">${decisionText(t.label)}: ${tagCounts[k] || 0}</span>`).join('')}
      </div>
      <div class="perk-grid">
        ${PERK_CATALOG.map((pk) => {
          const has = owned.has(pk.id);
          const canBuy = !has && (e.fame || 0) >= pk.cost;
          return `<article class="perk-card ${has ? 'owned' : ''} u-stack-xs">
            <div class="perk-top"><strong>${decisionText(pk.name)}</strong><span class="u-text-xs txt-muted">${pk.tags.map((t) => decisionText(PERK_TAGS[t]?.label || '')).filter(Boolean).join(' · ')}</span></div>
            <p class="u-text-xs txt-body u-m-0">${decisionText(pk.effectText)}</p>
            ${has ? '<span class="gw-badge gw-badge--good">Aktiv</span>' : `<button type="button" class="btn-soft perk-buy-btn" data-action="buy-perk" data-perk="${pk.id}" ${canBuy ? '' : 'disabled'}>${pk.cost} Ruhm</button>`}
          </article>`;
        }).join('')}
      </div>
    </dialog>`;
  }
  if (ui.modal === 'milestones' && g) {
    return `<dialog class="modal-box modal-box--md game-dialog" id="milestones-dialog" data-game-dialog="optional" aria-labelledby="milestones-title">
      <header class="modal-head">
        <h2 id="milestones-title">Aufbau-Etappen</h2>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Aufbau-Etappen schließen">${icon('close', 16)}</button>
      </header>
      <div class="u-stack-sm">
        ${MILESTONES.map((ms) => {
          const done = g.completedMilestones.includes(ms.id);
          return `<div class="gw-card ${done ? 'gw-callout--good' : 'gw-card--sunk'} u-between">
            <div class="u-stack-xs">
              <strong>${decisionText(ms.title)}</strong>
              <span class="u-text-xs txt-muted">Wirkung: ${decisionText(ms.rewardText)}</span>
            </div>
            <span class="gw-badge ${done ? 'gw-badge--good' : ''}">${done ? 'Erreicht' : 'Offen'}</span>
          </div>`;
        }).join('')}
      </div>
    </dialog>`;
  }
  if (ui.modal === 'tutorial' && g) {
    const v22 = ensureV22State(g);
    const stepIdx = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, v22.tutorial.step || 0));
    const step = TUTORIAL_STEPS[stepIdx];
    const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
    return `<dialog class="modal-box modal-box--sm game-dialog" id="tutorial-dialog" data-game-dialog="optional" aria-labelledby="tutorial-title">
      <header class="modal-head">
        <div>
          <span class="u-text-xs txt-muted">Einführung · Schritt ${stepIdx + 1} von ${TUTORIAL_STEPS.length}</span>
          <h2 id="tutorial-title">${decisionText(step.title)}</h2>
        </div>
        <button type="button" class="icon-btn" data-action="tutorial-finish" aria-label="Einführung überspringen">${icon('close', 16)}</button>
      </header>
      <p class="txt-body">${decisionText(step.text)}</p>
      <div class="tutorial-dots" aria-hidden="true">
        ${TUTORIAL_STEPS.map((_, idx) => `<span class="tutorial-dot ${idx <= stepIdx ? 'is-active' : ''}"></span>`).join('')}
      </div>
      <div class="u-between">
        <button type="button" class="btn btn--secondary" data-action="tutorial-prev" ${stepIdx === 0 ? 'disabled' : ''}>Zurück</button>
        ${isLast
          ? '<button type="button" class="btn btn--primary" data-action="tutorial-finish">Einführung abschließen</button>'
          : '<button type="button" class="btn btn--primary" data-action="tutorial-next">Weiter</button>'}
      </div>
    </dialog>`;
  }
  if (ui.modal === 'rivals' && g) {
    const v22 = ensureV22State(g);
    const rv = v22.rivals;
    const gb = getGuildBonuses(g);
    const guildCost = 3500 + (v22.guild.level || 1) * 2000;
    return `<dialog class="modal-box modal-box--lg game-dialog" id="rivals-dialog" data-game-dialog="optional" aria-labelledby="rivals-title">
      <header class="modal-head">
        <div>
          <h2 id="rivals-title">Rivalen und Verbände</h2>
          <span class="u-text-xs txt-muted">Wettbewerb, Schutzmaßnahmen und Wirtschaftsverbände</span>
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Rivalen schließen">${icon('close', 16)}</button>
      </header>

      <div class="u-row-tight u-mb-4 num">
        <span class="gw-badge">AP: <strong>${g.actionsLeft || 0}</strong></span>
        <span class="gw-badge">Kasse: <strong>${formatEUR(g.cash)}</strong></span>
        <span class="gw-badge ${rv.defenseMonths > 0 ? 'gw-badge--good' : ''}">Schutz: <strong>${rv.defenseMonths > 0 ? `+${rv.defenseShield} % (${rv.defenseMonths} Mon.)` : 'Keiner aktiv'}</strong></span>
        <span class="gw-badge">Bilanz: <strong>${rv.wins || 0} Siege / ${rv.losses || 0} abgewehrt</strong></span>
        <span class="gw-badge ${gb.def ? 'gw-badge--accent' : ''}">${gb.def ? `${decisionText(gb.def.name)} · Stufe ${gb.level}` : 'Noch kein Verband'}</span>
      </div>

      <h3 class="modal-section-lbl u-mt-0">1. Rivalen angreifen</h3>
      <div class="u-grid-auto u-mb-4">
        ${rv.list.map((r) => `<article class="gw-card gw-card--sunk u-stack-sm">
          <div class="u-between">
            <strong>${decisionText(r.name)}</strong>
            <span class="gw-badge">${decisionText(r.tier)}</span>
          </div>
          <div class="u-text-xs txt-muted num">Stärke: <strong>${r.power}/100</strong> · Marktanteil: <strong>${r.marketShare} %</strong></div>
          <div class="u-stack-xs">
            ${RIVAL_ATTACKS.map((a) => `<button type="button" class="btn-soft dialog-list-btn u-text-xs" data-action="rival-attack" data-rival="${r.id}" data-attack="${a.id}" title="${decisionText(a.desc)}" ${(g.actionsLeft || 0) < a.ap || g.cash < a.cost ? 'disabled' : ''}>
              <span>${decisionText(a.name)}</span>
              <strong class="num">${formatEUR(a.cost)} · ${a.ap} AP</strong>
            </button>`).join('')}
          </div>
        </article>`).join('')}
      </div>

      <h3 class="modal-section-lbl">2. Verteidigung aufbauen</h3>
      <div class="u-grid-auto u-mb-4">
        ${RIVAL_DEFENSES.map((d) => `<article class="gw-card gw-card--sunk u-stack-sm">
          <strong class="u-text-sm">${decisionText(d.name)}</strong>
          <p class="u-text-xs txt-muted u-m-0">${decisionText(d.desc)}</p>
          <button type="button" class="btn btn--secondary u-w-full" data-action="rival-defend" data-defense="${d.id}" ${g.cash < d.cost ? 'disabled' : ''}>Aktivieren (${formatEUR(d.cost)})</button>
        </article>`).join('')}
      </div>

      <h3 class="modal-section-lbl">3. Wirtschaftsverband</h3>
      <div class="u-grid-auto u-mb-3">
        ${GUILD_CATALOG.map((guild) => {
          const isMine = v22.guild.id === guild.id;
          return `<article class="gw-card ${isMine ? 'gw-card--selected' : 'gw-card--sunk'} u-stack-xs">
            <strong class="u-text-sm">${decisionText(guild.name)}${isMine ? ` · Stufe ${gb.level}` : ''}</strong>
            <p class="u-text-xs txt-muted u-m-0">${decisionText(guild.tagline)}</p>
            <div class="u-text-xs u-fw-700 txt-accent">${decisionText(guild.perkLabel)}</div>
            ${isMine
              ? `<button type="button" class="btn btn--primary u-w-full u-mt-2" data-action="guild-contribute" ${g.cash < guildCost ? 'disabled' : ''}>Verbandsprojekt fördern (${formatEUR(guildCost)} · XP ${v22.guild.xp || 0}/${(v22.guild.level || 1) * 100})</button>`
              : `<button type="button" class="btn btn--secondary u-w-full u-mt-2" data-action="guild-join" data-guild="${guild.id}">Beitreten (kostenlos)</button>`}
          </article>`;
        }).join('')}
      </div>

      ${rv.log.length > 0 ? `<section class="u-border-top u-stack-xs">
        <h3 class="u-m-0 u-text-sm">Protokoll</h3>
        <div class="u-stack-xs u-scroll-y">
          ${rv.log.slice(0, 6).map((item) => `<div class="gw-card gw-card--sunk u-text-xs"><strong>Mon. ${item.month}:</strong> ${decisionText(item.text)}</div>`).join('')}
        </div>
      </section>` : ''}
    </dialog>`;
  }
  if (ui.modal === 'feedback') {
    const draft = ui.feedbackDraft || { category: 'extension', rating: 5, author: '', text: '' };
    const defaultAuthor = draft.author || ui.mp.user?.displayName || g?.founderName || '';
    const savedList = loadSubmittedFeedback();
    return `<dialog class="modal-box modal-box--md game-dialog" id="feedback-dialog" data-game-dialog="optional" aria-labelledby="feedback-title">
      <header class="modal-head">
        <div>
          <h2 id="feedback-title">Feedback und Vorschläge</h2>
          <span class="u-text-xs txt-muted">Anregungen, neue Branchen oder Fehlerberichte</span>
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Feedback schließen">${icon('close', 16)}</button>
      </header>
      <div class="gw-callout gw-callout--info u-mb-3">
        Welche Branche, Spielmechanik oder Verbesserung fehlt dir noch? Dein Eintrag wird lokal gespeichert und lässt sich für itch.io kopieren.
      </div>

      <div class="u-stack-md">
        <div>
          <div class="u-text-xs u-fw-700 u-mb-2">1. Thema wählen</div>
          <div class="chip-row">
            ${FEEDBACK_CATEGORIES.map((c) => `<button type="button" class="chip" aria-pressed="${draft.category === c.id}" data-action="fb-cat" data-cat="${c.id}" title="${decisionText(c.hint)}">${decisionText(c.label)}</button>`).join('')}
          </div>
        </div>

        <div>
          <div class="u-text-xs u-fw-700 u-mb-2">2. Bewertung</div>
          <div class="chip-row">
            ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="chip" aria-pressed="${draft.rating === n}" data-action="fb-rate" data-stars="${n}">${n} ${n === 1 ? 'Stern' : 'Sterne'}</button>`).join('')}
          </div>
        </div>

        <div class="u-stack-sm">
          <label class="field">
            <span class="field__label">Spielername oder Kontakt (optional)</span>
            <input id="inp-fb-author" class="field__input" placeholder="Dein Name" value="${esc(defaultAuthor)}" maxlength="40" />
          </label>
          <label class="field">
            <span class="field__label">Deine Rückmeldung</span>
            <textarea id="inp-fb-text" class="clean-input" rows="4" placeholder="Beschreibe deine Idee, deinen Vorschlag oder einen Fehler..." maxlength="1500">${esc(draft.text || '')}</textarea>
          </label>
        </div>

        <div class="u-row-tight">
          <button type="button" class="btn btn--primary" data-action="submit-feedback">Feedback speichern</button>
          <button type="button" class="btn btn--secondary" data-action="copy-feedback">Für itch.io kopieren</button>
          <button type="button" class="btn btn--secondary" data-action="download-feedback">Als .txt exportieren</button>
        </div>
      </div>

      ${savedList.length > 0 ? `<section class="u-border-top u-stack-sm">
        <h3 class="u-m-0 u-text-sm">Eingereichte Vorschläge (${savedList.length})</h3>
        <div class="u-stack-xs u-scroll-y">
          ${savedList.slice(0, 8).map((item) => {
            const cat = FEEDBACK_CATEGORIES.find((c) => c.id === item.category) || FEEDBACK_CATEGORIES[0];
            return `<article class="gw-card gw-card--sunk u-stack-xs u-text-xs">
              <div class="u-between"><strong>${decisionText(cat.label)} · ${item.rating || 5}/5</strong><span class="txt-muted">${esc(item.author)}</span></div>
              <div class="txt-body">${esc(item.text)}</div>
            </article>`;
          }).join('')}
        </div>
      </section>` : ''}
    </dialog>`;
  }
  if (ui.modal === 'leaderboard') {
    const wcCode = getWeeklyChallenge().code;
    const myGroup = g?.groupCode || ui.setup.groupCode || '';
    const liveLb = buildLiveLeaderboard(ui.leaderboardEntries, g, g ? computeMetrics(g) : null, ui.mp.user);
    return `<dialog class="modal-box modal-box--lg game-dialog" id="leaderboard-dialog" data-game-dialog="optional" aria-labelledby="leaderboard-title">
      <header class="modal-head">
        <h2 id="leaderboard-title">Bestenliste</h2>
        <div class="u-row-tight">
          ${g ? '<button type="button" class="btn-soft btn--good" data-action="submit-live-score">Stand speichern</button>' : ''}
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Bestenliste schließen">${icon('close', 16)}</button>
        </div>
      </header>
      ${liveLb.myEntry ? `<div class="gw-callout gw-callout--accent u-between u-mb-3 num">
        <div><strong>Platz #${liveLb.myRank} von ${liveLb.totalPlayers}</strong> · ${esc(liveLb.myEntry.username)}</div>
        <strong>${formatNumber(liveLb.myEntry.finalScore)} Pkt. (${formatCompactEUR(liveLb.myEntry.founderWealth)})</strong>
      </div>` : ''}
      <div class="chip-row u-mb-3">
        <button type="button" class="chip" aria-pressed="${ui.lbFilter === 'global'}" data-action="lb-filter" data-filter="global">Global (${liveLb.totalPlayers})</button>
        <button type="button" class="chip" aria-pressed="${ui.lbFilter === 'weekly'}" data-action="lb-filter" data-filter="weekly">Woche (${esc(wcCode)})</button>
        ${myGroup ? `<button type="button" class="chip" aria-pressed="${ui.lbFilter === 'group'}" data-action="lb-filter" data-filter="group">Gruppe (${esc(myGroup)})</button>` : ''}
      </div>
      ${liveLb.entries.length === 0
        ? '<p class="u-text-sm txt-muted">Für diesen Filter liegen noch keine Einträge vor.</p>'
        : `<div class="u-stack-xs u-scroll-y-lg">
            ${liveLb.entries.slice(0, 30).map((e, idx) => {
              const isMe = Boolean(e.isCurrentPlayer);
              const league = e.league || getPrestigeLeague(e.finalScore).label;
              return `<div class="gw-card ${isMe ? 'gw-card--selected' : 'gw-card--sunk'} u-between num">
                <div><strong>#${idx + 1} ${esc(e.username || e.founderName)}</strong> ${isMe ? '<span class="gw-badge gw-badge--accent">Du</span>' : ''} <span class="u-text-xs txt-muted">· ${esc(e.companyName)} (${decisionText(league)})</span></div>
                <div class="u-text-right"><strong class="txt-accent">${formatNumber(e.finalScore)} Pkt.</strong><div class="u-text-xs txt-muted">${formatCompactEUR(e.founderWealth || 0)}</div></div>
              </div>`;
            }).join('')}
          </div>`}
    </dialog>`;
  }
  if (ui.modal === 'update') {
    const u = ui.update;
    const modeLabel =
      u.installMode === 'git'
        ? 'Lokales Git-Repository'
        : u.installMode === 'npm'
          ? 'Installierte Desktop-App (npm)'
          : 'Browser / PWA-Modus';
    return `
      <dialog class="modal-box modal-box--sm game-dialog" id="update-dialog" data-game-dialog="${u.applying ? 'required' : 'optional'}" aria-labelledby="update-title">
        <header class="modal-head">
          <div>
            <span class="u-text-xs txt-muted">Versionsprüfung</span>
            <h2 id="update-title">Spiel aktuell halten</h2>
          </div>
          <div class="u-row-tight">
            <button type="button" class="btn-soft" data-action="open-modal" data-modal="changelog">Was ist neu?</button>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Versionsprüfung schließen" ${u.applying ? 'disabled' : ''}>${icon('close', 16)}</button>
          </div>
        </header>

        <div class="gw-card gw-card--sunk u-mb-3">
          <div class="stat-line"><span>Installationsart</span><strong>${esc(modeLabel)}</strong></div>
          <div class="stat-line"><span>Installierte Version</span><strong>v${esc(u.currentVersion)}${u.localSha ? ` (${esc(u.localSha)})` : ''}</strong></div>
          <div class="stat-line"><span>Neueste Version auf GitHub</span><strong class="${u.updateAvailable ? 'txt-good' : 'txt-accent'}">v${esc(u.latestVersion)}${u.latestSha ? ` (${esc(u.latestSha)})` : ''}</strong></div>
          ${u.latestCommitMsg ? `<p class="u-text-xs txt-muted u-mt-2 u-mb-0">Letzte Änderung: <strong>${esc(u.latestCommitMsg)}</strong></p>` : ''}
        </div>

        ${
          u.statusMessage
            ? `<div class="gw-callout ${u.updateAvailable ? 'gw-callout--good' : 'gw-callout--info'} u-mb-3 u-fw-700">
                ${decisionText(u.statusMessage)}
              </div>`
            : ''
        }

        <div class="u-row-tight u-mb-4">
          <button type="button" class="btn btn--secondary" data-action="check-update" ${u.checking || u.applying ? 'disabled' : ''}>
            ${u.checking ? 'Prüfe...' : 'Nach Updates suchen'}
          </button>
          <button type="button" class="btn btn--primary" data-action="apply-update" ${u.applying ? 'disabled' : ''}>
            ${u.applying ? 'Installiere Update...' : u.serverSupported ? 'Update installieren und neu laden' : 'Cache leeren und neu laden'}
          </button>
        </div>

        <div class="u-border-top u-stack-xs">
          <div class="u-text-xs txt-muted">Alternativ im Terminal oder in PowerShell aktualisieren (der Spielstand bleibt erhalten):</div>
          <div class="u-row-tight">
            <code class="terminal-cmd-box">${esc(u.updateCommand)}</code>
            <button type="button" class="btn-soft" data-action="copy-update-cmd">Kopieren</button>
          </div>
        </div>
      </dialog>
    `;
  }

  return '';
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;
  try {
    renderInner(root);
  } catch (err) {
    const rep = recordCrashReport({
      kind: 'render-crash',
      version: CURRENT_APP_VERSION,
      screen: ui.screen,
      view: ui.game?.view || '',
      message: err?.message || String(err),
      stack: err?.stack || ''
    });
    ui.lastCrash = rep;
    root.innerHTML = `<section class="crash-card u-stack-md" role="alert">
      <h2 class="u-m-0 txt-bad">GründerWerk hat einen Absturz abgefangen</h2>
      <p class="u-m-0 u-text-sm txt-body">Dein Spielstand ist sicher. Der Fehler wurde im Server-Log (<code>data/crash-reports.log</code>) protokolliert:</p>
      <pre class="crash-pre u-m-0">${esc(rep.message)}</pre>
      <div class="u-row-tight">
        <button type="button" class="btn btn--primary" data-action="recover-safe">Sicher wiederherstellen</button>
        <button type="button" class="btn btn--secondary" data-action="copy-crash-report">Fehlerbericht kopieren</button>
        <button type="button" class="btn btn--secondary" data-action="hard-reload">Cache leeren und neu laden</button>
      </div>
    </section>`;
  }
}

function renderInner(root) {
  let html = '';
  let playMetrics = null;
  if (ui.screen === 'start') html = renderStartScreen();
  else if (ui.screen === 'ideas') html = renderIdeasScreen();
  else if (ui.screen === 'workshop') html = renderWorkshopScreen();
  else if (ui.screen === 'bank-result') html = renderBankResultScreen();
  else if (ui.screen === 'play' && ui.game) {
    initEngagement(ui.game);
    if (getRoomUnlockChapter(ui.game, ui.game.view)) ui.game.view = 'tower';
    if (HQ_ROOM_IDS.has(ui.game.view)) {
      ui.activeRoomId = ui.game.view;
      const targetRm = TOWER_ROOMS.find((r) => r.id === ui.activeRoomId);
      if (targetRm) ui.elevatorFloor = targetRm.floor || 1;
      ui.game.view = 'tower';
    }
    const m = computeMetrics(ui.game);
    m.monthForecast = getMonthForecast(ui.game, m);
    playMetrics = m;
    if (ui.game.view === 'world3d') ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
    if (ui.game.view === 'life-hub' && ui.game.lifecycle?.enabled) html = renderLifeHubView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'school' && ui.game.lifecycle?.enabled) html = renderSchoolAndJobsView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'education' && ui.game.lifecycle?.enabled) html = renderCareerAndEduView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'tower') html = renderTowerOverview(ui.game, m);
    else if (ui.game.view === 'costs') html = renderCostsView(ui.game, m);
    else if (ui.game.view === 'immo-hub') html = renderImmoCompanyView(ui.game, m);
    else if (ui.game.view === 'penthouse') html = renderPenthouseView(ui.game, m);
    else if (ui.game.view === 'privatelife') html = renderPrivateLifeView(ui.game, m);
    else if (ui.game.view === 'job') html = renderJobView(ui.game, m);
    else html = renderRoomDetailView(ui.game, m);
  } else if (ui.screen === 'gameover' && ui.game) {
    html = renderGameOverScreen();
  }

  // Jahreszeiten- & Nachtschicht-Lichtstimmung auf dem gesamten Spiel
  if (ui.screen === 'play' && ui.game) {
    const season = getSeasonTheme(ui.game.month);
    document.body.dataset.season = season.id;
    document.body.classList.toggle('night-atmosphere', Boolean(ui.game.smartphone?.nightMode));
  } else {
    delete document.body.dataset.season;
    document.body.classList.remove('night-atmosphere');
  }
  document.body.classList.toggle('dark-mode', Boolean(ui.darkMode));

  // Ausklappbares GründerPhone und schwebender Nora-Begleiter unten rechts
  const phoneDrawerHtml = ui.screen === 'play' && ui.game && playMetrics ? renderSmartphoneDrawer(ui.game, playMetrics, ui.mp) : '';
  const noraDockHtml = ui.screen === 'play' && ui.game && playMetrics ? renderNoraFloatingDock(ui.game, playMetrics) : '';

  const crashBanner = ui.lastCrash
    ? `<div class="crash-banner" role="alert"><span><strong>Fehler erkannt:</strong> ${esc(ui.lastCrash.message.slice(0, 90))}</span><span class="u-row-tight"><button type="button" class="btn-soft" data-action="copy-crash-report">Bericht kopieren</button><button type="button" class="btn-soft" data-action="dismiss-crash">Schließen</button></span></div>`
    : '';
  const routeKey = `${ui.screen}:${ui.game?.view || ''}`;
  const routeChanged = ui.lastRenderedRoute !== undefined && ui.lastRenderedRoute !== routeKey;
  ui.lastRenderedRoute = routeKey;

  const toastHtml = ui.toast ? `<div class="floating-toast" role="status">${esc(stripEmojis(ui.toast))}</div>` : '';
  root.innerHTML = `${crashBanner}${html}${phoneDrawerHtml}${noraDockHtml}${renderOverlays()}${toastHtml}`;

  if (routeChanged) window.scrollTo(0, 0);
  fitHud();
  bindDynamicInputs();
  applyNoraSpotlight();
  syncSimPulseTimer();
  const dialog = root.querySelector('#month-report, dialog[data-game-dialog]');
  if (dialog?.dataset.gameDialog === 'required') dialog.addEventListener('cancel', (event) => event.preventDefault());
  else if (dialog?.dataset.gameDialog === 'optional') {
    const dismissOptional = () => {
      if (ui.modal === 'tutorial' && ui.game) {
        const v22 = ensureV22State(ui.game);
        v22.tutorial.active = false;
        v22.tutorial.dismissed = true;
      }
      ui.showNovaModal = false;
      ui.showQuitConfirmModal = false;
      ui.selectedEmpId = null;
      ui.inspectContractDeal = null;
      ui.launchShowdown = null;
      ui.modal = null;
      render();
    };
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      dismissOptional();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismissOptional();
    });
  }
  dialog?.showModal();
}

// The tab count (4 to 6) and label lengths change during play, so measure instead of guessing a breakpoint.
let simPulseTimerId = null;
let simPulseCurrentSpeed = 0;
let simPulseTickCount = 0;

function isSimPulseBlocked() {
  if (ui.screen !== 'play' || !ui.game || ui.game.gameOver) return true;
  if (ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany) return true;
  if (typeof document !== 'undefined' && document.hidden) return true;
  if (
    ui.modal ||
    ui.showNovaModal ||
    ui.launchShowdown ||
    ui.selectedEmpId ||
    ui.showQuitConfirmModal ||
    ui.inspectContractDeal ||
    ui.game.pendingEventModal ||
    ui.game.pendingInvestorModal ||
    ui.game.pendingIllnessChoice
  ) {
    return true;
  }
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return false;
}

function triggerRoomLiveBubble(roomId, customText = '') {
  if (!roomId) return;
  const pool = ROOM_LIVING_LINES[roomId] || ROOM_LIVING_LINES.lab;
  const text = customText || pool[simPulseTickCount % pool.length];
  ui.roomBubbles = { [roomId]: text };
}

async function runWeeklyPulseTick() {
  if (!ui.simSpeed || isSimPulseBlocked()) return;
  simPulseTickCount += 1;

  const wr = advanceDeskOrdersWeek(ui.game);
  for (const ord of wr.completed) {
    playTone('win');
    spawnConfetti();
    spawnFloatText(`+${formatCompactEUR(ord.rewardCash)} · +${ord.rewardCustomers} Kunden`, 'gain');
    showToast(`Auftrag „${ord.title}“ geliefert: +${formatEUR(ord.rewardCash)}.`);
    triggerRoomLiveBubble(ord.roomId, `Fertig! +${formatCompactEUR(ord.rewardCash)}`);
  }
  for (const ord of wr.expired) {
    playTone('warn');
    showToast(`Frist verpasst: ${ord.title} (-4 Ruf).`);
    triggerRoomLiveBubble(ord.roomId, 'Frist verpasst...');
  }

  if (wr.completed.length === 0 && wr.expired.length === 0) {
    // Organische Sprechblase in einem aktiven Raum (deterministisch, null Math.random!)
    const activeRooms = TOWER_ROOMS.filter((r) => !getRoomUnlockChapter(ui.game, r.id));
    const workingOrder = wr.progressed[0];
    if (workingOrder) {
      const pct = Math.min(100, Math.round(((workingOrder.workDone || 0) / Math.max(1, workingOrder.workNeeded)) * 100));
      triggerRoomLiveBubble(workingOrder.roomId, `${pct} % erledigt!`);
    } else if (activeRooms.length > 0 && simPulseTickCount % 2 === 1) {
      const pick = activeRooms[(ui.game.month + simPulseTickCount) % activeRooms.length];
      triggerRoomLiveBubble(pick.id);
    } else {
      ui.roomBubbles = {};
    }
  }

  if ((ui.weekInMonth || 1) < 4) {
    ui.weekInMonth = (ui.weekInMonth || 1) + 1;
    saveGame();
    render();
  } else {
    await completeSingleMonthEnd({ fromAutoPulse: true });
  }
}

function syncSimPulseTimer() {
  const desired = ui.screen === 'play' && ui.game && !ui.game.gameOver ? Number(ui.simSpeed || 0) : 0;
  if (desired === simPulseCurrentSpeed && (desired === 0 || simPulseTimerId !== null)) return;
  if (simPulseTimerId !== null) {
    clearInterval(simPulseTimerId);
    simPulseTimerId = null;
  }
  simPulseCurrentSpeed = desired;
  if (desired > 0) {
    const ms = desired === 2 ? 1900 : 4000;
    simPulseTimerId = setInterval(() => {
      runWeeklyPulseTick().catch(() => {});
    }, ms);
  }
}

function fitHud() {
  const hud = document.querySelector('.tycoon-hud');
  if (!hud) return;
  hud.classList.remove('is-stacked');
  if (hud.scrollWidth > hud.clientWidth) hud.classList.add('is-stacked');
  document.documentElement.style.setProperty('--gw-hud-h', `${hud.offsetHeight + 10}px`);
}

function applyNoraSpotlight() {
  document.querySelectorAll('.nora-spotlight').forEach((node) => node.classList.remove('nora-spotlight'));
  if (!ui.noraDockOpen || ui.screen !== 'play' || !ui.game || ui.game.view !== 'tower') return;
  if (ui.modal || ui.showNovaModal || ui.game.pendingEventModal || ui.game.monthReport || ui.game.smartphone?.isOpen) return;
  const v22 = ensureV22State(ui.game);
  if (!v22.tutorial.active || v22.tutorial.dismissed) return;
  const stepIdx = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, v22.tutorial.step || 0));
  const sel = TUTORIAL_STEPS[stepIdx]?.targetSelector;
  if (!sel) return;
  document.querySelectorAll(sel).forEach((node) => node.classList.add('nora-spotlight'));
}

window.addEventListener('resize', fitHud);

function bindDynamicInputs() {
  const marketingOptions = document.getElementById('marketing-options');
  marketingOptions?.addEventListener('toggle', () => { ui.marketingOptionsOpen = marketingOptions.open; });
  const bossInp = document.getElementById('inp-boss-name');
  if (bossInp) bossInp.addEventListener('input', (e) => (ui.setup.founderName = e.target.value));

  const groupInp = document.getElementById('inp-group-code');
  if (groupInp) groupInp.addEventListener('input', (e) => (ui.setup.groupCode = e.target.value.toUpperCase()));

  const compInp = document.getElementById('inp-company-name');
  if (compInp) compInp.addEventListener('input', (e) => (ui.setup.companyName = e.target.value));

  const ceoRng = document.getElementById('rng-ceo-salary');
  if (ceoRng) {
    ceoRng.addEventListener('input', (e) => {
      const lbl = document.getElementById('lbl-ceo-sal');
      if (lbl) lbl.textContent = formatEUR(Number(e.target.value));
    });
  }

  const mktBudgetRng = document.getElementById('rng-mkt-budget');
  if (mktBudgetRng) {
    mktBudgetRng.addEventListener('input', (e) => {
      const lbl = document.getElementById('lbl-mkt-budget');
      if (lbl) lbl.textContent = formatEUR(Number(e.target.value));
    });
  }

  document.querySelectorAll('.rng-mkt-weight').forEach((rng) => {
    rng.addEventListener('input', (e) => {
      const ch = e.target.dataset.ch;
      const lbl = document.getElementById(`lbl-w-${ch}`);
      if (lbl) lbl.textContent = e.target.value;
    });
  });

  const editFounderInp = document.getElementById('inp-edit-founder');
  if (editFounderInp && ui.game) {
    editFounderInp.addEventListener('input', (e) => {
      ui.game.founderName = e.target.value;
      saveGame();
    });
  }
  const editMottoInp = document.getElementById('inp-edit-motto');
  if (editMottoInp && ui.game) {
    editMottoInp.addEventListener('input', (e) => {
      ui.game.founderMotto = e.target.value;
      saveGame();
    });
  }

  const launchTitleInp = document.getElementById('inp-launch-title');
  if (launchTitleInp && ui.launchShowdown) {
    launchTitleInp.addEventListener('input', (e) => {
      ui.launchShowdown.title = e.target.value;
    });
  }
  const launchQ = document.getElementById('rng-launch-quality');
  if (launchQ && ui.launchShowdown) {
    launchQ.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      ui.launchShowdown.qualityFocus = v;
      const lbl = document.getElementById('lbl-launch-q');
      if (lbl) lbl.textContent = `${v >= 70 ? 'Feinschliff & Perfektion' : v <= 35 ? 'Schneller Marktstart' : 'Ausgewogene Reife'} (${v} %)`;
    });
  }
  const launchH = document.getElementById('rng-launch-hype');
  if (launchH && ui.launchShowdown) {
    launchH.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      ui.launchShowdown.hypeFocus = v;
      const lbl = document.getElementById('lbl-launch-h');
      if (lbl) lbl.textContent = `${v >= 70 ? 'Große Inszenierung' : v <= 35 ? 'Ehrliche Preis-Leistung' : 'Stimmiger Auftritt'} (${v} %)`;
    });
  }
}

async function completeSingleMonthEnd({ fromAutoPulse = false } = {}) {
  if (!ui.game) return;
  if (ui.game.pendingIllnessChoice || ui.game.pendingInvestorModal || ui.game.pendingEventModal) return;
  const v22End = ensureV22State(ui.game);
  if (v22End.tutorial.active) {
    v22End.tutorial.active = false;
    v22End.tutorial.dismissed = true;
  }
  // Restliche Wochen des laufenden Monats sauber auf aktive Schreibtisch-Aufträge anrechnen (vor endMonth -> 0 € Prognose-Drift!)
  const remainingWeeks = Math.max(0, 5 - (ui.weekInMonth || 1));
  const deskDone = [];
  const deskMissed = [];
  for (let w = 0; w < remainingWeeks; w++) {
    const wr = advanceDeskOrdersWeek(ui.game);
    deskDone.push(...wr.completed);
    deskMissed.push(...wr.expired);
  }
  for (const ord of deskDone) {
    spawnFloatText(`+${formatCompactEUR(ord.rewardCash)} (${ord.title})`, 'gain');
  }
  if (deskDone.length > 0) {
    showToast(`${deskDone.length} Auftrag abgeschlossen: +${formatEUR(deskDone.reduce((s, o) => s + o.rewardCash, 0))}.`);
  } else if (deskMissed.length > 0) {
    showToast(`Frist verpasst: ${deskMissed[0].title} (-4 Ruf).`);
  }
  const res = endMonth(ui.game);
  ensureDeskState(ui.game);
  ui.weekInMonth = 1;
  ui.tickerIndex = 0;

  const rep = res.report || ui.game.monthReport;
  const finishedMonth = rep?.lastMonth || Math.max(1, ui.game.month - 1);
  const isQuarterly = finishedMonth % 3 === 0;
  const isCrisis = Boolean(
    res.gameOver ||
      rep?.bankrupt ||
      (rep?.hasCompany && rep.cashAfter < 0) ||
      (rep?.privateRunway != null && rep.privateRunway < 2)
  );
  const shouldOpenModal = Boolean(
    res.gameOver ||
      isQuarterly ||
      isCrisis ||
      ui.alwaysShowMonthReport ||
      !rep?.hasCompany
  );

  if (rep?.hasCompany) {
    ui.lastQuietMonthBanner = {
      month: finishedMonth,
      cashDelta: rep.cashDelta || 0,
      cashAfter: rep.cashAfter ?? ui.game.cash,
      customersDelta: (rep.customersAfter ?? ui.game.customers) - (rep.customersBefore ?? ui.game.customers)
    };
  }

  if (shouldOpenModal) {
    ui.modal = 'month-report';
    if (fromAutoPulse) ui.simSpeed = 0;
  } else {
    ui.modal = null;
    if (rep?.hasCompany) {
      const sign = (rep.cashDelta || 0) >= 0 ? '+' : '';
      spawnFloatText(`Monat ${finishedMonth}: ${sign}${formatEUR(rep.cashDelta || 0)}`, (rep.cashDelta || 0) >= 0 ? 'gain' : 'loss');
    }
  }

  saveGame();
  if (res.gameOver) {
    ui.simSpeed = 0;
    playTone('warn');
    clearSavedGame();
    ui.screen = 'gameover';
    await submitScoreOnce();
  } else {
    playTone('month', ui.game.engagement?.streak || 0);
    applyMonthMilestones([res.engagement]);
    if (ui.game.pendingEventModal || ui.game.pendingInvestorModal || ui.game.pendingIllnessChoice) {
      ui.simSpeed = 0;
    }
  }
  render();
}

function startGameFromSetup(incorporateImmediate = false, turnaroundMode = false, carryWealth = 15000) {
  const arch = FOUNDER_ARCHETYPES[ui.archIndex];
  ui.game = createNewGame({
    mode: ui.setup.mode,
    founderName: ui.setup.founderName,
    companyName: turnaroundMode ? `${ui.setup.companyName} Sanierung` : ui.setup.companyName,
    archetypeId: arch.id,
    ideaId: ui.setup.ideaId,
    sideHustle: ui.setup.sideHustle,
    groupCode: ui.setup.groupCode,
    chosenPrice: ui.setup.bpEffects.chosenPrice,
    bpDemandBonus: ui.setup.bpEffects.bpDemandBonus,
    bpKnowledge: ui.setup.bpEffects.bpKnowledge,
    bpHype: ui.setup.bpEffects.bpHype,
    bpDevPenalty: ui.setup.bpEffects.bpDevPenalty,
    bpChurnBonus: ui.setup.bpEffects.bpChurnBonus,
    sixMonthGoal: ui.setup.bpEffects.sixMonthGoal,
    planGrade: ui.setup.planGrade,
    bankGrant: ui.setup.bankGrant,
    incorporateImmediate,
    turnaroundMode,
    carryWealth,
    hardwareTier: ui.setup.hardwareTier || 0,
    softwareTier: ui.setup.softwareTier || 0,
    serialBonus: ui.serialBonusNext
  });
  ui.serialBonusNext = 0;
  ui.lastEarnedLegacy = 0;
  ui.welcomeBack = null;
  initEngagement(ui.game);
  const v22Start = ensureV22State(ui.game);
  if (!ui.game.lifecycle?.enabled) {
    v22Start.tutorial.active = true;
    v22Start.tutorial.step = 0;
    v22Start.tutorial.dismissed = false;
    ui.noraDockOpen = true;
  }
  ui.game.engagement.victoryGoal = ui.setup.victoryGoal || 'sandbox';
  applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
  ui.elevatorFloor = 1;
  ui.activeRoomId = 'lab';
  ui.mobileDockOpen = false;
  ui.lastQuietMonthBanner = null;
  ui.launchShowdown = null;
  ui.simSpeed = 0;
  ui.weekInMonth = 1;
  ui.roomBubbles = {};
  ui.scoreSubmitted = false;
  ui.hudMenuOpen = false;
  ui.speedMenuOpen = false;
  ui.treasuryMenuOpen = false;
  ui.tickerIndex = 0;
  ui.tickerPaused = false;
  ui.tickerCycleVersion += 1;
  ui.screen = 'play';
  saveGame();
}

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) {
    if ((ui.hudMenuOpen || ui.speedMenuOpen || ui.treasuryMenuOpen) && !e.target.closest('.hud-popover')) {
      ui.hudMenuOpen = false;
      ui.speedMenuOpen = false;
      ui.treasuryMenuOpen = false;
      render();
    }
    return;
  }
  const act = el.dataset.action;
  if (act !== 'toggle-hud-menu' && act !== 'toggle-speed-menu' && act !== 'toggle-treasury-menu') {
    ui.hudMenuOpen = false;
    ui.speedMenuOpen = false;
    ui.treasuryMenuOpen = false;
  }
  try {
  switch (act) {
    case 'toggle-hud-menu':
      playTone('click');
      ui.speedMenuOpen = false;
      ui.treasuryMenuOpen = false;
      ui.hudMenuOpen = !ui.hudMenuOpen;
      render();
      break;
    case 'toggle-speed-menu':
      playTone('click');
      ui.hudMenuOpen = false;
      ui.treasuryMenuOpen = false;
      ui.speedMenuOpen = !ui.speedMenuOpen;
      render();
      break;
    case 'toggle-treasury-menu':
      playTone('click');
      ui.hudMenuOpen = false;
      ui.speedMenuOpen = false;
      ui.treasuryMenuOpen = !ui.treasuryMenuOpen;
      render();
      break;
    case 'install-pwa':
      if (ui.deferredInstallPrompt) {
        const promptEvent = ui.deferredInstallPrompt;
        ui.deferredInstallPrompt = null;
        promptEvent.prompt();
        const choice = await promptEvent.userChoice.catch(() => ({ outcome: 'dismissed' }));
        if (choice?.outcome === 'accepted') showToast('GründerWerk wird als Desktop-App installiert.');
        render();
      }
      break;
    case 'prev-arch':
      playTone('click');
      ui.archIndex = (ui.archIndex - 1 + FOUNDER_ARCHETYPES.length) % FOUNDER_ARCHETYPES.length;
      render();
      break;
    case 'next-arch':
      playTone('click');
      ui.archIndex = (ui.archIndex + 1) % FOUNDER_ARCHETYPES.length;
      render();
      break;
    case 'pick-mode':
      playTone('click');
      ui.setup.mode = el.dataset.mode;
      render();
      break;
    case 'toggle-sidehustle':
      playTone('click');
      ui.setup.sideHustle = !ui.setup.sideHustle;
      render();
      break;
    case 'toggle-group-box':
      playTone('click');
      ui.showGroupBox = !ui.showGroupBox;
      render();
      break;
    case 'toggle-more-options': // UX-Demo: Zustand im ui-Objekt, weil render() das DOM komplett neu aufbaut
      playTone('click');
      ui.showMoreOptions = !ui.showMoreOptions;
      render();
      break;
    case 'random-group': {
      playTone('click');
      const codeNum = 100 + ((Date.now() + (floatTextSeq++ * 137)) % 900);
      ui.setup.groupCode = `GW-${codeNum}`;
      render();
      break;
    }
    case 'start-weekly-challenge':
      playTone('win');
      ui.setup.groupCode = WEEKLY_CHALLENGE.code;
      ui.setup.ideaId = WEEKLY_CHALLENGE.ideaId;
      ui.setup.companyName = WEEKLY_CHALLENGE.companyName;
      ui.archIndex = Math.max(0, FOUNDER_ARCHETYPES.findIndex((a) => a.id === WEEKLY_CHALLENGE.archetypeId));
      startGameFromSetup(true);
      showToast(`${WEEKLY_CHALLENGE.title} gestartet.`);
      render();
      break;
    case 'resume-saved': {
      const saved = loadGame();
      if (saved) {
        playTone('action');
        ui.game = saved;
        initEngagement(ui.game);
        const checkin = claimDailyCheckin(ui.game);
        if (checkin) showToast(`Täglicher Check-in: +${checkin.fame} Ruhm.`);
        ui.welcomeBack = saved.gameOver ? null : buildWelcomeBackNote(ui.game, saved.lastSavedAt);
        ui.screen = saved.gameOver ? 'gameover' : 'play';
        render();
      }
      break;
    }
    case 'go-ideas':
      playTone('action');
      ui.screen = 'ideas';
      render();
      break;
    case 'back-start':
      playTone('click');
      ui.screen = 'start';
      render();
      break;
    case 'filter-idea-sector':
      playTone('click');
      ui.ideaSectorFilter = el.dataset.sec || 'all';
      render();
      break;
    case 'select-idea': {
      playTone('click');
      const idea = STARTUP_IDEAS.find((i) => i.id === el.dataset.id);
      if (idea) {
        ui.setup.ideaId = idea.id;
        ui.setup.companyName = idea.defaultCompany;
      }
      render();
      break;
    }
    case 'confirm-idea':
      playTone('month');
      if (ui.setup.mode === 'ceo') {
        ui.setup.bpStepIdx = 0;
        ui.setup.bpScore = 0;
        ui.setup.bpFeedback = null;
        ui.setup.bpEffects = { chosenPrice: null, bpDemandBonus: 0, bpKnowledge: 0, bpHype: 0, bpDevPenalty: 0, bpChurnBonus: 0, sixMonthGoal: 45 };
        ui.screen = 'workshop';
      } else {
        ui.setup.bankGrant = 12000;
        startGameFromSetup(true);
      }
      render();
      break;
    case 'answer-bp': {
      playTone('action');
      const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
      const opt = getSectorBusinessPlanSteps(idea)[ui.setup.bpStepIdx].options[Number(el.dataset.idx)];
      if (!opt) break;
      ui.setup.bpScore += opt.score;
      ui.setup.bpFeedback = opt.feedback;
      const fx = opt.effects || {};
      if (fx.chosenPrice) ui.setup.bpEffects.chosenPrice = fx.chosenPrice;
      if (fx.demandBonus) ui.setup.bpEffects.bpDemandBonus += fx.demandBonus;
      if (fx.knowledge) ui.setup.bpEffects.bpKnowledge += fx.knowledge;
      if (fx.hype) ui.setup.bpEffects.bpHype += fx.hype;
      if (fx.devCostPenalty) ui.setup.bpEffects.bpDevPenalty += fx.devCostPenalty;
      if (fx.churnBonus) ui.setup.bpEffects.bpChurnBonus += fx.churnBonus;
      if (fx.sixMonthGoal) ui.setup.bpEffects.sixMonthGoal = fx.sixMonthGoal;
      render();
      break;
    }
    case 'next-bp-step':
      playTone('click');
      ui.setup.bpFeedback = null;
      if (ui.setup.bpStepIdx < 5) ui.setup.bpStepIdx += 1;
      else {
        ui.setup.planGrade = ui.setup.bpScore >= 9 ? 'A' : ui.setup.bpScore >= 6 ? 'B' : 'C';
        ui.setup.bankGrant = ui.setup.bpScore >= 9 ? 12000 : ui.setup.bpScore >= 6 ? 8000 : 4000;
        playTone('win');
        spawnConfetti();
        ui.screen = 'bank-result';
      }
      render();
      break;
    case 'launch-from-workshop':
      playTone('month');
      startGameFromSetup(false);
      render();
      break;
    case 'incorporate':
      if (ui.game) {
        playTone('win');
        incorporateCompany(ui.game, el.dataset.form);
        saveGame();
        spawnConfetti();
        render();
      }
      break;

    // NAVIGATION (Split-Screen Kontor-Cockpit: kein Seitenwechsel für HQ-Räume!)
    case 'enter-room': {
      if (!ui.game) break;
      const roomId = el.dataset.room;
      if (!selectKontorRoom(roomId, { openMobile: true })) break;
      playTone('click');
      render();
      break;
    }
    case 'close-mobile-dock':
      playTone('click');
      ui.mobileDockOpen = false;
      render();
      break;
    case 'toggle-ledger-panel':
      playTone('click');
      ui.ledgerExpanded = !ui.ledgerExpanded;
      render();
      break;
    case 'dismiss-quiet-month-banner':
      playTone('click');
      ui.lastQuietMonthBanner = null;
      render();
      break;
    case 'toggle-always-month-report':
      ui.alwaysShowMonthReport = !ui.alwaysShowMonthReport;
      try { localStorage.setItem('gw_always_month_dialog', ui.alwaysShowMonthReport ? '1' : '0'); } catch {}
      playTone('click');
      showToast(ui.alwaysShowMonthReport ? 'Monatsbericht öffnet nun jeden Monat automatisch.' : 'Monatsbericht öffnet nur noch bei Quartal, Krise oder auf Klick.');
      render();
      break;
    case 'search-investor':
      if (ui.game) {
        const res = searchForInvestors(ui.game, el.dataset.profile);
        playTone(res.ok ? 'win' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-ap-tier':
      if (ui.game) {
        const res = developApUpgrade(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-ap-sprint':
      if (ui.game) {
        const res = runAutomationApSprint(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-cost-rd':
      if (ui.game) {
        const res = developCostUpgrade(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'team-idea-workshop':
      if (ui.game) {
        const res = triggerTeamIdeaWorkshop(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'resolve-emp-idea':
      if (ui.game) {
        const res = resolveEmployeeIdea(ui.game, el.dataset.id, el.dataset.dec);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'sell-spinoff':
      if (ui.game) {
        const res = sellSpinoffStake(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'cost-emp-hours':
      if (ui.game) {
        updateEmployeeProfile(ui.game, el.dataset.emp, { hoursPct: Number(el.dataset.hours || 100) });
        playTone('action');
        saveGame();
        showToast(`⏱️ Stundenumfang auf ${el.dataset.hours}% angepasst!`);
        render();
      }
      break;
    case 'cost-cut-mkt':
      if (ui.game) {
        updateMarketingConfig(ui.game, { monthlyBudget: Number(el.dataset.val || 0) });
        playTone('action');
        saveGame();
        showToast('Monats-Marketingbudget angepasst.');
        render();
      }
      break;
    case 'cost-cut-ceo':
      if (ui.game) {
        const res = setCeoSalary(ui.game, Number(el.dataset.val || 0));
        playTone('action');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-immo-hub':
      if (ui.game) {
        playTone('click');
        ui.game.view = 'immo-hub';
        if (ui.game.realEstate.portfolioBuildings.length === 0 && ui.game.realEstate.devProjects.length === 0 && ui.game.ideaId !== 'immo-dev') {
          ui.game.immoHubSubTab = 'market';
        }
        render();
      }
      break;
    case 'set-immo-subtab':
      if (ui.game) {
        playTone('click');
        ui.game.immoHubSubTab = el.dataset.sub || 'market';
        render();
      }
      break;
    case 'pick-fin-mode':
      playTone('click');
      ui.selectedFinancingMode = el.dataset.mode || 'balanced';
      render();
      break;
    case 'immo-refresh-market':
      if (ui.game) {
        playTone('click');
        refreshPropertyMarket(ui.game);
        saveGame();
        showToast('Neue Immobilien-Exposés eingetroffen.');
        render();
      }
      break;
    case 'immo-inspect':
      if (ui.game) {
        const res = inspectPropertyDeal(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'immo-negotiate':
      if (ui.game) {
        const res = negotiatePropertyDeal(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'immo-buy':
      if (ui.game) {
        const res = acquirePortfolioBuilding(ui.game, el.dataset.id, ui.selectedFinancingMode, { fromUi: true });
        playTone(res.ok ? 'win' : 'warn');
        if (res.message) showToast(res.message);
        if (res.ok) ui.game.immoHubSubTab = 'portfolio';
        saveGame();
        render();
      }
      break;
    case 'immo-manage':
      if (ui.game) {
        const res = managePortfolioBuilding(ui.game, el.dataset.id, el.dataset.act, Number(el.dataset.val || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-bautraeger':
      if (ui.game) {
        const res = startBautraegerProject(ui.game, el.dataset.id, { fromUi: true });
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'step-bautraeger':
      if (ui.game) {
        const res = stepBautraegerProject(ui.game, el.dataset.uid, el.dataset.choice, { fromUi: true });
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'upgrade-legal':
      if (ui.game) {
        const res = upgradeToHoldingOrVvGmbh(ui.game, el.dataset.form);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti(true);
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-view':
      if (ui.game) {
        playTone('click');
        ui.game.view = el.dataset.view;
        render();
      }
      break;
    case 'toggle-theme':
      ui.darkMode = !ui.darkMode;
      saveDarkMode(ui.darkMode);
      playTone('click');
      render();
      break;
    case 'quick-nav':
      if (ui.game) {
        playTone('click');
        if (!selectKontorRoom(el.dataset.room, { openMobile: true })) {
          ui.game.view = el.dataset.room;
        }
        render();
      }
      break;
    case 'quick-bank-tab':
      if (ui.game) {
        playTone('click');
        ui.game.bankSubTab = el.dataset.tab;
        selectKontorRoom('bank', { openMobile: true });
        render();
      }
      break;
    case 'set-bank-tab':
      if (ui.game) {
        playTone('click');
        ui.game.bankSubTab = el.dataset.tab;
        render();
      }
      break;
    case 'back-to-tower':
      if (ui.game) {
        playTone('click');
        ui.mobileDockOpen = false;
        ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
        render();
      }
      break;

    // NOVA ASSISTENTIN
    case 'open-nova':
      playTone('click');
      ui.showNovaModal = true;
      render();
      break;
    case 'close-nova':
      playTone('click');
      ui.showNovaModal = false;
      render();
      document.querySelector('[data-action="open-nova"]')?.focus();
      break;
    case 'nova-jump':
      if (ui.game) {
        playTone('click');
        const t = el.dataset.target;
        if (t === 'nora-tasks') {
          document.getElementById('nora-tasks-section')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          break;
        }
        ui.showNovaModal = false;
        if (t === 'end-month') {
          render();
          document.querySelector('[data-action="end-month"]')?.click();
          break;
        }
        if (t === 'taxes' || t === 'realestate') {
          ui.game.view = 'bank';
          ui.game.bankSubTab = t;
        } else if (t === 'immo-hub') {
          ui.game.view = 'immo-hub';
          if (ui.game.realEstate.portfolioBuildings.length === 0) ui.game.immoHubSubTab = 'market';
        } else {
          ui.game.view = t;
        }
        render();
      }
      break;
    case 'nova-task':
      if (ui.game) {
        const res = runAssistantDirectTask(ui.game, el.dataset.task);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-nova-auto':
      if (ui.game) {
        playTone('click');
        toggleAssistantAutopilot(ui.game, el.dataset.id);
        saveGame();
        render();
        document.querySelector(`#nora-dialog [data-id="${CSS.escape(el.dataset.id)}"]`)?.focus();
      }
      break;
    case 'upgrade-nova':
      if (ui.game) {
        const res = upgradeAssistant(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // HAUPTBERUF & PRIVATLEBEN
    case 'boss-notify':
      if (ui.game) {
        const res = notifyEmployer(ui.game, el.dataset.honest === 'true');
        playTone('action');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'do-job-duty':
      if (ui.game) {
        const res = performEmployerDuty(ui.game);
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-job-hours':
      if (ui.game) {
        const res = setJobHours(ui.game, Number(el.dataset.pct));
        playTone('action');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-quit-modal':
      playTone('click');
      ui.showQuitConfirmModal = true;
      render();
      break;
    case 'close-quit-modal':
      playTone('click');
      ui.showQuitConfirmModal = false;
      render();
      break;
    case 'confirm-quit-job':
      if (ui.game) {
        ui.showQuitConfirmModal = false;
        const res = quitDayJob(ui.game, true);
        playTone('win');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        ui.game.view = 'tower';
        saveGame();
        render();
      }
      break;
    case 'negotiate-severance':
      if (ui.game) {
        const res = negotiateSeveranceExit(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        if (res.ok) ui.game.view = 'tower';
        saveGame();
        render();
      }
      break;
    case 'apply-ceo-salary':
      if (ui.game) {
        const val = document.getElementById('rng-ceo-salary')?.value || 0;
        const res = setCeoSalary(ui.game, Number(val));
        playTone('action');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'pay-dividend':
      if (ui.game) {
        const res = payDividendToPrivate(ui.game, Number(el.dataset.amt));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'priv-home':
      if (ui.game) {
        const res = changePrivateHome(ui.game, el.dataset.id, el.dataset.buy === 'true');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'priv-car':
      if (ui.game) {
        const res = selectPrivateCar(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'rel-act':
      if (ui.game) {
        const res = advanceRelationshipAction(ui.game, el.dataset.type);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // MARKETING-STEUERPULT
    case 'save-mkt-config':
      if (ui.game) {
        const b = Number(document.getElementById('rng-mkt-budget')?.value || 0);
        const weights = {};
        document.querySelectorAll('.rng-mkt-weight').forEach((inp) => {
          weights[inp.dataset.ch] = Number(inp.value);
        });
        updateMarketingConfig(ui.game, { monthlyBudget: b, weights });
        playTone('action');
        saveGame();
        showToast(`Dauer-Marketing aktiviert: ${formatEUR(b)}/Monat.`);
        render();
      }
      break;
    case 'set-mkt-pos':
      if (ui.game) {
        updateMarketingConfig(ui.game, { positioningFocus: el.dataset.pos });
        playTone('click');
        saveGame();
        render();
      }
      break;
    case 'toggle-ab-test':
      if (ui.game) {
        updateMarketingConfig(ui.game, { abTestingActive: !ui.game.marketing.abTestingActive });
        playTone('click');
        saveGame();
        render();
      }
      break;

    // STEUERN & NACHBELEIHUNG
    case 'form-iab':
      if (ui.game) {
        const res = formIabTaxReserve(ui.game, 15000);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'refinance-re':
      if (ui.game) {
        const res = refinanceRealEstate(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // PERSONAL
    case 'filter-role':
      playTone('click');
      ui.peopleRoleFilter = el.dataset.role;
      render();
      break;
    case 'refresh-applicants':
      if (ui.game) {
        playTone('click');
        refreshApplicantPool(ui.game);
        saveGame();
        showToast('Neue Bewerberprofile eingetroffen.');
        render();
      }
      break;
    case 'hire-applicant':
      if (ui.game) {
        const res = hireApplicant(ui.game, el.dataset.id, el.dataset.contract);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        else if (res.employee) showToast(`${res.employee.name} eingestellt.`);
        saveGame();
        render();
      }
      break;
    case 'open-emp-dossier':
      playTone('click');
      ui.selectedEmpId = el.dataset.emp;
      render();
      break;
    case 'close-emp-dossier':
      playTone('click');
      ui.selectedEmpId = null;
      render();
      break;
    case 'save-emp-profile':
      if (ui.game) {
        const res = updateEmployeeProfile(ui.game, el.dataset.emp, {
          name: document.getElementById('emp-inp-name')?.value,
          customTitle: document.getElementById('emp-inp-title')?.value,
          role: document.getElementById('emp-sel-role')?.value,
          workModel: document.getElementById('emp-sel-wm')?.value,
          hoursPct: Number(document.getElementById('emp-sel-hours')?.value || 100),
          goalFocus: document.getElementById('emp-sel-goal')?.value
        });
        playTone('action');
        saveGame();
        showToast(res.wishTriggered ? 'Gespeichert und persönlicher Mitarbeiterwunsch erfüllt.' : 'Personalakte aktualisiert.');
        render();
      }
      break;
    case 'emp-care':
      if (ui.game) {
        const res = careForEmployee(ui.game, el.dataset.emp, el.dataset.care);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-train':
      if (ui.game) {
        const res = trainEmployee(ui.game, el.dataset.emp, el.dataset.course);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-promote':
      if (ui.game) {
        const res = promoteEmployee(ui.game, el.dataset.emp);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-dismiss':
      if (ui.game) {
        const res = dismissEmployee(ui.game, el.dataset.emp);
        if (res.ok) {
          ui.selectedEmpId = null;
          saveGame();
          showToast('Arbeitsverhältnis beendet.');
        } else if (res.message) showToast(res.message);
        render();
      }
      break;

    // STEUERN, IMMOBILIEN & PENTHOUSE
    case 'toggle-tax-reserve':
      if (ui.game) {
        toggleAutoTaxReserve(ui.game);
        saveGame();
        render();
      }
      break;
    case 'set-tax-advisor':
      if (ui.game) {
        setTaxAdvisorTier(ui.game, el.dataset.tier);
        saveGame();
        render();
      }
      break;
    case 'claim-rnd':
      if (ui.game) {
        const res = claimResearchTaxCredit(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'rent-hq':
      if (ui.game) {
        const res = rentHqProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-hq':
      if (ui.game) {
        const res = buyHqProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-upgrade':
      if (ui.game) {
        const res = installBuildingUpgrade(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-sublease':
      if (ui.game) {
        toggleSubleaseDesks(ui.game);
        saveGame();
        render();
      }
      break;
    case 'repay-mortgage':
      if (ui.game) {
        const res = repayMortgageChunk(ui.game, 15000);
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-inv-prop':
      if (ui.game) {
        const res = buyInvestmentProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'execute-ipo':
      if (ui.game) {
        const res = executeIpo(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti(true);
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'angel-invest':
      if (ui.game) {
        const res = investAsBusinessAngel(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'launch-vc-fund':
      if (ui.game) {
        const res = launchVcFund(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-pledge':
      if (ui.game) {
        setLegacyPledgePct(ui.game, Number(el.dataset.pct));
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'fund-legacy':
      if (ui.game) {
        const res = fundLegacyProject(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'abandon-serial':
      playTone('action');
      ui.serialBonusNext = 25000;
      clearSavedGame();
      ui.screen = 'ideas';
      showToast('Serien-Gründer-Bonus (+25.000 € Startkapital) für deinen nächsten Anlauf aktiviert.');
      render();
      break;
    case 'start-turnaround':
      if (ui.game) {
        const carry = ui.game.privateLife.savings;
        startGameFromSetup(true, true, carry);
        showToast('Sanierungs-Mission gestartet.');
        render();
      }
      break;
    case 'toggle-edit-profile':
      ui.editingProfile = !ui.editingProfile;
      render();
      break;

    // BASIS-AKTIONEN
    case 'hotspot-tip':
      playTone('click');
      ui.hideBubble = false;
      ui.roomBubbleOverride = el.dataset.tip;
      render();
      break;
    case 'hide-bubble':
      ui.hideBubble = true;
      render();
      document.querySelector('[data-action="show-bubble"]')?.focus();
      break;
    case 'show-bubble':
      ui.hideBubble = !ui.hideBubble;
      ui.roomBubbleOverride = null;
      render();
      document.querySelector('[data-action="show-bubble"]')?.focus();
      break;
    case 'price-pct':
      if (ui.game) {
        const res = adjustPriceByPct(ui.game, Number(el.dataset.pct));
        playTone('action');
        saveGame();
        showToast(`Abo-Preis: ${res.price} €/Monat`);
        render();
      }
      break;
    case 'toggle-esg':
      if (ui.game) {
        toggleEsgMeasure(ui.game, el.dataset.id);
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'take-loan':
      if (ui.game) {
        takeCreditLine(ui.game, Number(el.dataset.amt));
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'repay-loan':
      if (ui.game) {
        repayCreditLine(ui.game);
        playTone('click');
        saveGame();
        render();
      }
      break;
    case 'set-sim-speed': {
      const spd = Math.max(0, Math.min(2, Number(el.dataset.speed || 0)));
      ui.simSpeed = spd;
      playTone('click');
      if (spd > 0 && ui.game) {
        triggerRoomLiveBubble(ui.activeRoomId || 'lab', spd === 2 ? 'Doppeltes Tempo aktiv!' : 'Wochen-Puls läuft!');
      }
      render();
      break;
    }
    case 'room-act':
      if (ui.game) {
        const res = executeRoomAction(ui.game, el.dataset.room, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.ok) {
          triggerRoomLiveBubble(el.dataset.room);
        }
        if (res.message) showToast(res.message);
        saveGame();
        render();
        if (res.ok) document.getElementById('room-action-result')?.focus({ preventScroll: true });
      }
      break;
    case 'inspect-contract':
      ui.inspectContractDeal = el.dataset.deal;
      render();
      break;
    case 'close-contract-detail':
      ui.inspectContractDeal = null;
      render();
      break;
    case 'pick-investor':
      if (ui.game) {
        const res = resolveInvestorOffer(ui.game, el.dataset.deal);
        playTone('win');
        if (res.confetti) spawnConfetti();
        ui.inspectContractDeal = null;
        saveGame();
        render();
      }
      break;
    case 'toggle-ultimate-life':
      playTone('click');
      ui.setup.ultimateLifePath = !ui.setup.ultimateLifePath;
      if (ui.setup.ultimateLifePath) ui.setup.sideHustle = false;
      render();
      break;
    case 'pick-lc-diff':
      playTone('click');
      ui.setup.lifecycleDifficulty = el.dataset.diff || 'realistic';
      render();
      break;
    case 'start-ultimate-life': {
      playTone('win');
      const arch = FOUNDER_ARCHETYPES[ui.archIndex];
      ui.game = createNewGame({
        mode: ui.setup.mode,
        founderName: ui.setup.founderName,
        archetypeId: arch.id,
        groupCode: ui.setup.groupCode,
        ultimateLifePath: true,
        lifecycleDifficulty: ui.setup.lifecycleDifficulty,
        generation: 1
      });
      ui.scoreSubmitted = false;
      ui.screen = 'play';
      saveGame();
      spawnConfetti();
      showToast('Willkommen mit 14 Jahren im Elternhaus. Dein Lebensweg beginnt.');
      render();
      break;
    }
    case 'start-next-generation': {
      if (ui.game?.lifecycle?.enabled) {
        playTone('win');
        const prev = ui.game;
        const mPrev = computeMetrics(prev);
        const nextGen = (prev.lifecycle.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const heirName = prev.lifecycle.childrenProfiles?.[0]?.name || `${prev.founderName} Jr.`;
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, true);
        // Nur eigenes Start-Sparkonto: das volle Eltern-Erbe geht erst beim Tod beider Eltern über.
        const startYouthCash = Math.max(400, 600 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: heirName,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle.difficulty,
          generation: nextGen,
          carryWealth: startYouthCash,
          parentLegacy,
          familyLegacyNote: parentLegacy.parent2?.alive
            ? `Als Generation ${nextGen} startest du mit eigenem Sparkonto (${startYouthCash.toLocaleString('de-DE')} €). ${parentLegacy.parent2.name} verwaltet das Familienvermögen weiter, das Erbe geht erst nach dem Tod beider Eltern über.`
            : `Als Generation ${nextGen} übernimmst du das Familienerbe.`
        });
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`Generation ${nextGen} (${nextStartYear}): Du spielst jetzt als ${heirName}.`);
        render();
      }
      break;
    }
    case 'play-as-child': {
      if (ui.game) {
        const prev = ui.game;
        const roster = ensureChildrenRoster(prev);
        const child = roster.find((c) => c.id === el.dataset.child) || roster[0];
        if (!child || Math.floor((child.ageMonths || 0) / 12) < 14) {
          showToast('Dein Kind muss mindestens 14 Jahre alt sein, um zu übernehmen!');
          break;
        }
        playTone('win');
        const mPrev = computeMetrics(prev);
        const nextGen = (prev.lifecycle?.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, false);
        const childStartCash = Math.max(500, 800 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: child.name,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle?.difficulty || 'realistic',
          generation: nextGen,
          carryWealth: childStartCash,
          parentLegacy,
          familyLegacyNote: `Du spielst jetzt als ${child.name} (Gen. ${nextGen}). Beide Eltern leben noch und verwalten das Familienvermögen (${formatCompactEUR(parentLegacy.estateGross)}). Das Erbe geht erst über, sobald beide Eltern verstorben sind.`
        });
        if (ui.game.lifecycle?.enabled && child.ageMonths > 168) {
          ui.game.lifecycle.ageMonths = child.ageMonths;
        }
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`Du spielst jetzt als ${child.name}. Das Eltern-Erbe geht erst beim Tod beider Eltern über.`);
        render();
      }
      break;
    }
    case 'request-parent-allowance': {
      if (ui.game) {
        const res = requestParentAllowance(ui.game);
        playTone(res.ok ? 'cash' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    }
    case 'select-start-hw':
      ui.setup.hardwareTier = Number(el.dataset.tier || 0);
      render();
      break;
    case 'select-start-sw':
      ui.setup.softwareTier = Number(el.dataset.tier || 0);
      render();
      break;
    case 'upgrade-hw':
      if (ui.game) {
        const res = upgradeHardwareTier(ui.game, Number(el.dataset.tier || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'upgrade-sw':
      if (ui.game) {
        const res = upgradeSoftwareTier(ui.game, Number(el.dataset.tier || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'hire-temp':
      if (ui.game) {
        const res = hireTempWorker(ui.game, el.dataset.role, STAFF_ROLES, computeMetrics);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'end-temp':
      if (ui.game) {
        const res = endTempWorker(ui.game, el.dataset.emp);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-select-country':
      ui.emigrateTarget = el.dataset.country || 'ch';
      if (ui.game) cancelEmigrationPlan(ui.game);
      render();
      break;
    case 'emigrate-company-mode':
      ui.emigrateCompanyMode = el.dataset.mode === 'stay_de' ? 'stay_de' : 'move';
      if (ui.game) cancelEmigrationPlan(ui.game);
      render();
      break;
    case 'emigrate-council':
      if (ui.game) {
        const mCur = computeMetrics(ui.game);
        const res = startEmigrationCouncil(ui.game, el.dataset.country || ui.emigrateTarget, ui.emigrateCompanyMode, mCur.valuation);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-convince':
      if (ui.game) {
        const res = convinceFamilyEmigration(ui.game, el.dataset.kind || 'vacation');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-exec':
      if (ui.game) {
        const res = executeEmigration(ui.game, {
          paymentMode: el.dataset.pay === 'lump' ? 'lump' : 'installment',
          forceAgainstFamily: el.dataset.force === '1'
        });
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-cancel':
      if (ui.game) {
        const res = cancelEmigrationPlan(ui.game);
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-study':
      if (ui.game) {
        const res = performSchoolStudy(ui.game, el.dataset.subject || 'weakest');
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-extra':
      if (ui.game) {
        const res = performSchoolExtraTask(ui.game, el.dataset.type || 'presentation');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'join-club':
      if (ui.game) {
        const res = joinSchoolClub(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-graduate':
      if (ui.game) {
        const res = chooseSchoolGraduation(ui.game, 'graduate');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        if (res.ok) ui.game.view = 'education';
        saveGame();
        render();
      }
      break;
    case 'parent-act':
      if (ui.game) {
        const res = interactWithParents(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'pick-sidejob':
      if (ui.game) {
        const res = selectYouthSideJob(ui.game, el.dataset.id || null);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'holiday-job':
      if (ui.game) {
        const res = doHolidayJob(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'found-youth-startup':
      if (ui.game) {
        const res = foundYouthStartup(ui.game, el.dataset.id, '', el.dataset.secret === 'true');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'youth-startup-act':
      if (ui.game) {
        const res = runYouthStartupAction(ui.game, el.dataset.type);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'transition-youth-startup':
      if (ui.game) {
        const res = transitionYouthStartup(ui.game, el.dataset.mode || 'scale-big');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-dream-career':
      if (ui.game) {
        const res = setDreamCareer(ui.game, el.dataset.id);
        playTone('click');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'take-tms':
      if (ui.game) {
        const res = takeTmsExam(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'second-chance':
      if (ui.game) {
        const res = startSecondChanceSchool(ui.game, el.dataset.degree || 'abitur');
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-career-edu':
      if (ui.game) {
        const res = startCareerEducation(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'edu-act':
      if (ui.game) {
        const res = doEducationAction(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-career-job':
      if (ui.game) {
        const res = startCareerJob(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'promote-career-job':
      if (ui.game) {
        const res = promoteCareerJob(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'launch-big-co':
      if (ui.game) {
        const res = launchBigCompanyFromLifecycle(ui.game, el.dataset.id, '', Number(el.dataset.invest || 2500));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'life-wellness':
      if (ui.game) {
        const res = doLifeWellnessAction(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-civic':
      if (ui.game) {
        const res = toggleCivicRole(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'enter-retirement':
      if (ui.game) {
        const res = enterRetirement(ui.game, el.dataset.succ || 'none');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'finish-life-legacy':
      if (ui.game) {
        const res = finishLifeLegacy(ui.game);
        if (!res.ok) showToast(res.message);
        else {
          playTone('win');
          spawnConfetti();
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        }
        render();
      }
      break;
    case 'fast-forward':
      if (ui.game) {
        const months = Number(el.dataset.months || 3);
        const res = endMonths(ui.game, months);
        if (res.report) ui.modal = 'month-report';
        saveGame();
        if (res.gameOver) {
          playTone('warn');
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        } else {
          playTone('month');
          applyMonthMilestones(res.engagements);
        }
        render();
      }
      break;
    case 'retrain-course':
      if (ui.game) {
        const res = performRetraining(ui.game, el.dataset.course, { scheduled: true });
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'take-fortbildung':
      if (ui.game) {
        const res = performFortbildung(ui.game, el.dataset.fb);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'switch-sector':
      if (ui.game) {
        const res = switchSectorWithQualification(ui.game, el.dataset.idea, { fromUi: true });
        playTone(res.ok ? 'win' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'illness-treat':
      if (ui.game) {
        const cost = 1200;
        if (ui.game.privateLife.savings >= cost) ui.game.privateLife.savings -= cost;
        else ui.game.cash = Math.max(0, ui.game.cash - cost);
        if (ui.game.lifecycle?.enabled) ui.game.lifecycle.health = Math.min(100, (ui.game.lifecycle.health || 25) + 32);
        if (ui.game.privateLife?.deep) ui.game.privateLife.deep.stress = Math.max(10, (ui.game.privateLife.deep.stress || 80) - 38);
        ui.game.pendingIllnessChoice = null;
        playTone('win');
        showToast('Intensiv-Therapie abgeschlossen: Gesundheit stabilisiert (+32 %).');
        saveGame();
        render();
      }
      break;
    case 'illness-play-child':
    case 'play-as-child-gameover': {
      if (ui.game) {
        playTone('win');
        const prev = ui.game;
        const mPrev = computeMetrics(prev);
        const roster = ensureChildrenRoster(prev);
        const child = roster[0];
        const nextGen = (prev.lifecycle?.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const heirName = child?.name || prev.lifecycle?.childrenProfiles?.[0]?.name || `${prev.founderName} Jr.`;
        const isDead = act === 'play-as-child-gameover';
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, isDead);
        const startYouthCash = Math.max(500, 800 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: heirName,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle?.difficulty || 'realistic',
          generation: nextGen,
          carryWealth: startYouthCash,
          parentLegacy,
          familyLegacyNote: `Du spielst jetzt als ${heirName} (Gen. ${nextGen})! Das Eltern-Erbe geht erst nach dem Tod beider Eltern über.`
        });
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`Generation ${nextGen}: Du spielst jetzt als ${heirName} weiter.`);
        render();
      }
      break;
    }
    case 'toggle-skip-ap-confirm': {
      try {
        const next = localStorage.getItem('gw_skip_ap_confirm') === '1' ? '0' : '1';
        localStorage.setItem('gw_skip_ap_confirm', next);
      } catch {}
      break;
    }
    case 'end-month':
    case 'confirm-end-month-go':
      if (ui.game) {
        if (ui.game.pendingIllnessChoice || ui.game.pendingInvestorModal || ui.game.pendingEventModal) break;
        const skipApGuard = act === 'confirm-end-month-go' || (() => { try { return localStorage.getItem('gw_skip_ap_confirm') === '1'; } catch { return false; } })();
        const hasBigCompanyNow = !ui.game.lifecycle?.enabled || Boolean(ui.game.lifecycle.hasBigCompany);
        if (!skipApGuard && hasBigCompanyNow && (ui.game.actionsLeft || 0) > 0 && ui.modal !== 'confirm-end-month') {
          playTone('click');
          ui.modal = 'confirm-end-month';
          render();
          break;
        }
        ui.modal = null;
        await completeSingleMonthEnd({ fromAutoPulse: false });
      }
      break;
    case 'resolve-event':
      if (ui.game) {
        const res = resolveWorldEvent(ui.game, Number(el.dataset.idx));
        saveGame();
        if (res.gameOver) {
          playTone('warn');
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        } else {
          if (res.gambleWin === true) {
            playTone('win');
            spawnConfetti();
          } else if (res.gambleWin === false) {
            playTone('warn');
            shakeScreen();
          } else playTone('action');
          showToast(res.text);
        }
        render();
      }
      break;
    case 'trigger-exit':
      if (ui.game) {
        const res = triggerCompanyExit(ui.game, { asStiftungTransfer: isNonProfitForm(ui.game.legalForm) });
        if (!res.ok) showToast(res.message);
        else {
          playTone('win');
          spawnConfetti(true);
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        }
        render();
      }
      break;
    case 'open-lex':
      ui.glossaryKey = el.dataset.key || null;
      ui.modal = 'glossary';
      render();
      break;
    case 'open-modal':
      ui.modal = el.dataset.modal;
      if (ui.modal === 'news') ui.newsFilter = 'all';
      if (ui.modal === 'strategy' && ui.game && markEngagementFlag(ui.game, 'strategy')) {
        spawnFloatText('Startziel geschafft! +300 €', 'goal');
        saveGame();
      }
      render();
      break;
    case 'set-news-filter':
      ui.newsFilter = el.dataset.filter || 'all';
      playTone('click');
      render();
      break;
    case 'toggle-nora-dock':
      playTone('click');
      ui.noraDockOpen = !ui.noraDockOpen;
      render();
      break;
    case 'ticker-toggle-pause':
      ui.tickerPaused = !ui.tickerPaused;
      playTone('click');
      render();
      break;
    case 'ticker-open': {
      if (!ui.game) break;
      const kind = el.dataset.kind || 'open-modal';
      ui.modal = null;
      ui.showNovaModal = false;
      playTone('click');
      if (kind === 'claim-flash-deal') {
        const res = claimFlashDeal(ui.game);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      } else if (kind === 'nora-direct-scout') {
        const res = runAssistantDirectTask(ui.game, 'scout-customers');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      } else if (kind === 'end-month') {
        render();
        document.querySelector('[data-action="end-month"]')?.click();
      } else if (kind === 'open-nova') {
        ui.showNovaModal = true;
        render();
      } else if (kind === 'open-view' && el.dataset.view) {
        ui.game.view = el.dataset.view;
        saveGame();
        render();
      } else if (kind === 'open-bank-tab') {
        ui.game.bankSubTab = el.dataset.bankTab || 'funding';
        ui.game.view = 'bank';
        saveGame();
        render();
      } else if (kind === 'enter-room' && el.dataset.room) {
        const roomId = el.dataset.room;
        if (getRoomUnlockChapter(ui.game, roomId)) {
          ui.modal = 'news';
          render();
        } else {
          ui.game.view = roomId;
          ui.roomBubbleOverride = null;
          ui.hideBubble = false;
          saveGame();
          render();
        }
      } else {
        ui.modal = el.dataset.modal || 'news';
        if (ui.modal === 'news') ui.newsFilter = 'all';
        render();
      }
      break;
    }
    case 'craft-op':
      if (ui.game) {
        const res = performCraftOpAction(ui.game, el.dataset.op, { fromUi: true });
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'bitlife-act':
      if (ui.game) {
        const res = performBitlifeAction(ui.game, el.dataset.op, el.dataset.arg);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'switch-legal-form':
      if (ui.game) {
        const res = switchLegalForm(ui.game, el.dataset.form);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(true); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'tax-office-act':
      if (ui.game) {
        const res = runTaxOfficeAction(ui.game, el.dataset.op);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (el.dataset.op === 'trigger-voluntary-audit') ui.modal = null;
          if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'world-tab':
      ui.worldTab = el.dataset.tab || 'map';
      playTone('click');
      render();
      break;
    case 'world-region': {
      const cid = el.dataset.region || 'de';
      ui.worldRegion = cid;
      const c = WORLD_COUNTRIES.find((x) => x.id === cid) || WORLD_COUNTRIES[0];
      ui.worldCity = c.cities[0]?.id || 'berlin';
      playTone('click');
      render();
      break;
    }
    case 'world-city':
      ui.worldCity = el.dataset.city || 'berlin';
      playTone('click');
      render();
      break;
    case 'world-buy':
      if (ui.game) {
        const res = buyWorldProperty(ui.game, el.dataset.region, el.dataset.type, el.dataset.owner, el.dataset.city);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'world-manage':
      if (ui.game) {
        const res = manageWorldProperty(ui.game, el.dataset.uid, el.dataset.op, el.dataset.build);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'ma-invest':
      if (ui.game) {
        const res = investInCompany(ui.game, el.dataset.id, Number(el.dataset.pct || 10));
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'ma-merge':
      if (ui.game) {
        const res = mergeCompany(ui.game, el.dataset.id);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'mega-fund':
      if (ui.game) {
        const res = fundMegaProject(ui.game, el.dataset.id);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'family-act':
      if (ui.game) {
        const res = performFamilyInteraction(ui.game, el.dataset.op, ui.dynasty);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'priv-tab':
      ui.privTab = el.dataset.tab || 'home';
      playTone('click');
      render();
      break;
    case 'priv-deep':
      if (ui.game) {
        const res = performPrivateDeepAction(ui.game, el.dataset.op, el.dataset.arg);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'select-victory-goal':
      ui.setup.victoryGoal = el.dataset.goal || 'sandbox';
      playTone('click');
      render();
      break;
    case 'desk-accept-order':
      if (ui.game) {
        const res = acceptDeskOrder(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'desk-dismiss-order':
      if (ui.game) {
        const res = dismissDeskOrder(ui.game, el.dataset.id);
        playTone('click');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'desk-work-order':
      if (ui.game) {
        const res = workOnDeskOrder(ui.game, el.dataset.id);
        playTone(res.ok ? (res.completed ? 'win' : 'action') : 'warn');
        if (res.completed && res.order) {
          spawnConfetti();
          spawnFloatText(`+${formatCompactEUR(res.order.rewardCash)} · +${res.order.rewardCustomers} Kunden`, 'gain');
        }
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-launch-showdown':
    case 'launch-sector-release':
      if (ui.game) {
        const info = getLaunchShowdownReadiness(ui.game);
        if (!info.ready) {
          playTone('warn');
          showToast(`Noch nicht bereit (${info.progress}/${info.target} Entwicklungs-Schritte im Labor).`);
          break;
        }
        ui.simSpeed = 0;
        ui.launchShowdown = {
          phase: 'config',
          kind: info.kind,
          label: info.label,
          title: info.title,
          qualityFocus: 65,
          hypeFocus: 55,
          result: null
        };
        playTone('click');
        render();
      }
      break;
    case 'close-launch-showdown':
      playTone('click');
      ui.launchShowdown = null;
      render();
      break;
    case 'execute-launch-showdown':
      if (ui.game && ui.launchShowdown) {
        const res = executeLaunchShowdown(ui.game, {
          title: ui.launchShowdown.title,
          qualityFocus: ui.launchShowdown.qualityFocus,
          hypeFocus: ui.launchShowdown.hypeFocus
        });
        if (!res.ok) {
          playTone('warn');
          showToast(res.message);
          render();
        } else {
          ui.launchShowdown = { ...ui.launchShowdown, phase: 'result', result: res.result };
          playTone('win');
          spawnConfetti(res.result.avgScore >= 80);
          spawnFloatText(`Launch ${res.result.avgScore}/100 · +${formatCompactEUR(res.result.revenue)}`, 'gain');
          saveGame();
          render();
        }
      }
      break;
    case 'sector-op':
      if (ui.game) {
        const res = performSectorOpAction(ui.game, el.dataset.op, { fromUi: true });
        if (!res.ok) {
          playTone('warn');
          showToast(res.message);
        } else {
          playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'recover-safe':
      ui.modal = null;
      ui.showNovaModal = false;
      ui.lastCrash = null;
      if (ui.game) {
        ui.game.pendingEventModal = null;
        ui.game.pendingInvestorModal = null;
        ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
        ui.screen = 'play';
        saveGame();
      } else {
        ui.screen = 'start';
      }
      showToast('Sicher wiederhergestellt.');
      render();
      break;
    case 'copy-crash-report': {
      const rep = ui.lastCrash || getCrashLog()[0];
      const txt = formatCrashReportForChat(rep);
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      showToast('Fehlerbericht kopiert. Du kannst ihn direkt im Chat einfügen.');
      break;
    }
    case 'hard-reload':
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
      } catch {}
      location.reload();
      break;
    case 'dismiss-crash':
      ui.lastCrash = null;
      render();
      break;
    case 'clear-crash-log':
      clearCrashLog();
      ui.lastCrash = null;
      showToast('Fehlerprotokoll geleert.');
      render();
      break;
    case 'dismiss-welcome':
      ui.welcomeBack = null;
      render();
      break;
    case 'buy-legacy': {
      const res = buyLegacyUpgrade(ui.dynasty, el.dataset.upgrade);
      if (!res.ok) {
        playTone('warn');
        showToast(res.message);
      } else {
        playTone('win');
        spawnConfetti();
        showToast(`Vermächtnis „${res.upgrade.name}“ dauerhaft freigeschaltet.`);
        render();
      }
      break;
    }
    case 'start-weekly-challenge': {
      const wc = getWeeklyChallenge();
      playTone('win');
      ui.game = createNewGame({
        mode: wc.mode || 'ceo',
        ultimateLifePath: Boolean(wc.ultimateLifePath),
        turnaroundMode: Boolean(wc.turnaroundMode),
        founderName: ui.setup.founderName || 'Gründer:in',
        companyName: `${ui.setup.companyName || 'GründerWerk'} (${wc.code})`,
        ideaId: wc.ideaId,
        archetypeId: ui.setup.archetypeId || 'visionary',
        groupCode: wc.code
      });
      initEngagement(ui.game);
      applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
      ui.welcomeBack = null;
      ui.lastEarnedLegacy = 0;
      ui.scoreSubmitted = false;
      ui.screen = 'play';
      saveGame();
      showToast(`Wöchentliche Herausforderung ${wc.code}: ${wc.title}.`);
      render();
      break;
    }
    case 'download-career-card':
      if (ui.game) {
        const dip = buildFounderDiploma(ui.game);
        const url = renderCareerCardDataUrl(ui.game, dip);
        if (url) {
          const a = document.createElement('a');
          a.href = url;
          a.download = `gruenderwerk-${(ui.game.companyName || 'karte').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
          a.click();
          playTone('win');
          showToast('Lebenslauf-Karte als PNG gespeichert.');
        }
      }
      break;
    case 'copy-career-text':
      if (ui.game) {
        const dip = buildFounderDiploma(ui.game);
        const txt = buildShareSummaryText(ui.game, dip);
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        playTone('action');
        showToast('Lebenslauf-Bilanz in die Zwischenablage kopiert.');
      }
      break;
    case 'buy-perk':
      if (ui.game) {
        const res = buyPerkWithFame(ui.game, el.dataset.perk);
        if (!res.ok) {
          playTone('warn');
          showToast(res.message);
        } else {
          saveGame();
          if (res.newSynergy) {
            playTone('win');
            spawnConfetti();
            spawnFloatText(`Synergie aktiv: ${res.newSynergy.name}`, 'goal');
            showToast(`${res.perk.name} geholt · Synergie „${res.newSynergy.name}“ aktiviert.`);
          } else {
            playTone('action');
            spawnFloatText(`${res.perk.name} aktiv`, 'gain');
            showToast(`Vorteil „${res.perk.name}“ freigeschaltet.`);
          }
          render();
        }
      }
      break;
    case 'open-leaderboard':
      ui.lbFilter = 'global';
      await fetchLeaderboard('');
      ui.modal = 'leaderboard';
      render();
      break;
    case 'lb-filter': {
      ui.lbFilter = el.dataset.filter || 'global';
      const code = ui.lbFilter === 'weekly' ? getWeeklyChallenge().code : ui.lbFilter === 'group' ? (ui.game?.groupCode || ui.setup.groupCode || '') : '';
      await fetchLeaderboard(code);
      render();
      break;
    }
    case 'submit-live-score':
      if (ui.game) {
        await submitScoreOnce(true);
        const code = ui.lbFilter === 'weekly' ? getWeeklyChallenge().code : ui.lbFilter === 'group' ? (ui.game?.groupCode || '') : '';
        await fetchLeaderboard(code);
        playTone('win');
        spawnConfetti();
        showToast('Dein aktueller Stand wurde in die Bestenliste eingetragen.');
        render();
      }
      break;
    case 'claim-flash-deal':
      if (ui.game) {
        const res = claimFlashDeal(ui.game);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'mp-save-server': {
      const val = (document.getElementById('mp-server-url')?.value || '').trim();
      ui.mp.serverUrl = val;
      try { localStorage.setItem(MP_SERVER_KEY, val); } catch {}
      showToast(val ? `Server-URL gesetzt: ${val}` : 'Standard-Server aktiv.');
      await syncMpProfile();
      render();
      break;
    }
    case 'quick-start-now':
      playTone('win');
      startGameFromSetup(false);
      render();
      break;
    case 'copy-seed': {
      const seed = ui.game?.groupCode || ui.game?.seedBase || 'GRW-SEED';
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(String(seed)).catch(() => {});
      playTone('action');
      showToast(`Spiel-Seed „${seed}“ kopiert. Teile ihn für identische Läufe.`);
      break;
    }
    case 'mp45-act':
      if (ui.game) {
        const act = el.dataset.act;
        let res = { ok: false, message: 'Unbekannt.' };
        if (act === 'insurance') res = toggleInsurance(ui.game);
        else if (act === 'esop') res = activateEsop(ui.game);
        else if (act === 'autopilot') res = toggleAutopilot(ui.game);
        else if (act === 'takeover') res = executeHostileTakeover(ui.game);
        else if (act === 'risk-deal') res = runHighRiskDeal(ui.game);
        else if (act === 'weekly') res = claimWeeklyMission(ui.game, ui.dynasty, saveDynasty);
        else if (act === 'subsidiary') {
          const sid = document.getElementById('mp45-sub-idea')?.value || STARTUP_IDEAS[0].id;
          res = foundSubsidiary(ui.game, sid);
        }
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (res.confetti) { playTone('win'); spawnConfetti(); }
          else if (res.win === false) { playTone('warn'); shakeScreen(); }
          else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'import-backup': {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'application/json';
      inp.onchange = async () => {
        const f = inp.files?.[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          if (parsed.dynasty) { ui.dynasty = parsed.dynasty; saveDynasty(ui.dynasty); }
          if (parsed.game && parsed.game.companyName) {
            ui.game = ensureV6State(parsed.game);
            initEngagement(ui.game);
            ui.screen = ui.game.gameOver ? 'gameover' : 'play';
            saveGame();
          }
          ui.modal = null;
          playTone('win');
          showToast('Backup wiederhergestellt.');
          render();
        } catch {
          playTone('warn');
          showToast('Ungültige Backup-Datei.');
        }
      };
      inp.click();
      break;
    }
    case 'export-backup': {
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), version: CURRENT_APP_VERSION, game: ui.game, dynasty: ui.dynasty }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gruenderwerk-backup-v${CURRENT_APP_VERSION}.json`;
      a.click();
      playTone('action');
      showToast('Spielstand und Dynastie als JSON-Backup gespeichert.');
      break;
    }
    case 'toggle-ui-mode': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.uiMode = v22.uiMode === 'pro' ? 'beginner' : 'pro';
      saveGame();
      playTone('click');
      showToast(v22.uiMode === 'pro' ? 'Profi-Ansicht aktiv. Alle Räume sind geöffnet.' : 'Einsteiger-Ansicht aktiv.');
      render();
      break;
    }
    case 'toggle-plain-mode': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.plainLanguage = !v22.plainLanguage;
      saveGame();
      playTone('click');
      showToast(v22.plainLanguage ? 'Klartext-Sprache ist an.' : 'BWL-Fachbegriffe sind wieder an.');
      render();
      break;
    }
    case 'toggle-nora-autopilot': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.noraTaxAutopilot = !v22.noraTaxAutopilot;
      saveGame();
      playTone('click');
      showToast(v22.noraTaxAutopilot ? 'Steuer-Autopilot an: Nora kümmert sich um die Kleinigkeiten.' : 'Steuer-Autopilot aus.');
      render();
      break;
    }
    case 'start-tutorial': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = 0;
      v22.tutorial.active = true;
      v22.tutorial.dismissed = false;
      ui.noraDockOpen = true;
      ui.showNovaModal = false;
      ui.modal = null;
      ui.game.view = 'tower';
      saveGame();
      playTone('click');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'tutorial-goto': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      const nextStep = Number(el.dataset.step);
      if (Number.isFinite(nextStep)) {
        v22.tutorial.step = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, nextStep));
      }
      playTone('click');
      render();
      break;
    }
    case 'tutorial-try': {
      if (!ui.game) break;
      const kind = el.dataset.kind || '';
      playTone('click');
      if (kind === 'open-nova') {
        ui.showNovaModal = true;
        render();
      } else if (kind === 'toggle-treasury-menu') {
        ui.treasuryMenuOpen = !ui.treasuryMenuOpen;
        render();
      } else if (kind === 'open-modal' && el.dataset.modal) {
        ui.modal = el.dataset.modal;
        if (ui.modal === 'news') ui.newsFilter = 'all';
        render();
      } else if (kind === 'enter-room' && el.dataset.room && !getRoomUnlockChapter(ui.game, el.dataset.room)) {
        ui.game.view = el.dataset.room;
        ui.roomBubbleOverride = null;
        ui.hideBubble = false;
        saveGame();
        render();
      }
      break;
    }
    case 'nora-quickstart': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.active = false;
      v22.tutorial.completed = true;
      v22.tutorial.dismissed = true;
      const move = el.dataset.move || 'hype';
      if (move === 'scout' || move === 'tax-audit') {
        const taskId = move === 'tax-audit' ? 'tax-audit-prep' : 'scout-customers';
        const res = runAssistantDirectTask(ui.game, taskId);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      } else if (move === 'nova') {
        playTone('click');
        ui.showNovaModal = true;
        saveGame();
        render();
      } else {
        playTone('click');
        ui.game.view = move === 'lab' ? 'lab' : 'hype';
        ui.roomBubbleOverride = null;
        ui.hideBubble = false;
        saveGame();
        render();
      }
      break;
    }
    case 'dismiss-tutorial-offer': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.active = false;
      v22.tutorial.dismissed = true;
      saveGame();
      playTone('click');
      showToast('Einweisung ausgeblendet. Du kannst sie jederzeit über Nora neu starten.');
      render();
      break;
    }
    case 'tutorial-next': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = Math.min(TUTORIAL_STEPS.length - 1, (v22.tutorial.step || 0) + 1);
      saveGame();
      playTone('click');
      render();
      break;
    }
    case 'tutorial-prev': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = Math.max(0, (v22.tutorial.step || 0) - 1);
      saveGame();
      playTone('click');
      render();
      break;
    }
    case 'tutorial-finish': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.active = false;
      v22.tutorial.completed = true;
      v22.tutorial.dismissed = true;
      ui.noraDockOpen = false;
      ui.modal = null;
      saveGame();
      playTone('win');
      showToast('Einweisung abgeschlossen. Nora bleibt oben rechts jederzeit für dich erreichbar.');
      render();
      break;
    }
    case 'story-jump': {
      if (!ui.game) break;
      const ch = STORY_CHAPTERS.find((c) => c.id === el.dataset.chapter);
      if (!ch) break;
      if (ch.jump?.modal) {
        ui.modal = ch.jump.modal;
      } else if (ch.jump?.view) {
        ui.modal = null;
        ui.game.view = ch.jump.view;
      }
      playTone('click');
      render();
      break;
    }
    case 'claim-story-chapter': {
      if (!ui.game) break;
      const mNow = computeMetrics(ui.game);
      const res = claimStoryChapter(ui.game, mNow, el.dataset.chapter);
      if (res.ok) {
        saveGame();
        playTone('win');
        spawnConfetti(true);
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'rival-attack': {
      if (!ui.game) break;
      const res = runRivalAttack(ui.game, el.dataset.rival, el.dataset.attack);
      if (res.ok) {
        saveGame();
        playTone(res.won ? 'win' : 'warn');
        if (res.won) spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'rival-defend': {
      if (!ui.game) break;
      const res = activateRivalDefense(ui.game, el.dataset.defense);
      if (res.ok) {
        saveGame();
        playTone('win');
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'guild-join': {
      if (!ui.game) break;
      const res = joinGuild(ui.game, el.dataset.guild);
      if (res.ok) {
        saveGame();
        playTone('win');
        spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'guild-contribute': {
      if (!ui.game) break;
      const res = contributeGuildProject(ui.game);
      if (res.ok) {
        saveGame();
        playTone('win');
        if (res.leveledUp) spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'fb-cat': {
      const aInp = document.getElementById('inp-fb-author');
      const tInp = document.getElementById('inp-fb-text');
      if (aInp) ui.feedbackDraft.author = aInp.value;
      if (tInp) ui.feedbackDraft.text = tInp.value;
      ui.feedbackDraft.category = el.dataset.cat || 'extension';
      playTone('click');
      render();
      break;
    }
    case 'fb-rate': {
      const aInp = document.getElementById('inp-fb-author');
      const tInp = document.getElementById('inp-fb-text');
      if (aInp) ui.feedbackDraft.author = aInp.value;
      if (tInp) ui.feedbackDraft.text = tInp.value;
      ui.feedbackDraft.rating = Number(el.dataset.stars || 5);
      playTone('click');
      render();
      break;
    }
    case 'submit-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || '';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const ctx = ui.game ? `${ui.game.companyName} · Mon. ${ui.game.month} · ${ui.game.ideaId}` : 'Startbildschirm';
      const saved = saveFeedbackEntry({
        category: ui.feedbackDraft.category,
        rating: ui.feedbackDraft.rating,
        author,
        text,
        version: CURRENT_APP_VERSION,
        context: ctx
      });
      if (!saved.ok) {
        playTone('warn');
        showToast(saved.message);
        break;
      }
      const delivery = await submitFeedbackToServer(saved.entry);
      ui.feedbackDraft = { category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text: '' };
      playTone('win');
      spawnConfetti();
      showToast(
        delivery?.ok
          ? 'Vielen Dank. Dein Feedback wurde übermittelt.'
          : 'Danke. Dein Feedback wurde lokal gespeichert (offline kannst du es kopieren oder als .txt exportieren).'
      );
      render();
      break;
    }
    case 'copy-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || 'Spieler:in';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const list = loadSubmittedFeedback();
      const target = text.trim().length >= 4
        ? { category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text, version: CURRENT_APP_VERSION }
        : list[0];
      if (!target) {
        playTone('warn');
        showToast('Schreibe zuerst dein Feedback oder deinen Vorschlag ins Textfeld.');
        break;
      }
      const formatted = formatFeedbackText(target);
      try {
        await navigator.clipboard.writeText(formatted);
        playTone('action');
        showToast('Feedback-Text kopiert. Du kannst ihn direkt auf itch.io einfügen.');
      } catch {
        showToast('Bitte kopiere den Text manuell aus dem Textfeld.');
      }
      break;
    }
    case 'download-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || 'Spieler:in';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const list = loadSubmittedFeedback();
      const entries = text.trim().length >= 4
        ? [{ category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text, version: CURRENT_APP_VERSION }, ...list]
        : list;
      if (!entries.length) {
        playTone('warn');
        showToast('Noch kein Feedback zum Exportieren vorhanden.');
        break;
      }
      const content = entries.map(formatFeedbackText).join('\n\n==============================\n\n');
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gruenderwerk-feedback-v${CURRENT_APP_VERSION}.txt`;
      a.click();
      playTone('action');
      showToast('Feedback als .txt-Datei heruntergeladen.');
      break;
    }
    case 'mp-switch-auth':
      ui.mp.authMode = el.dataset.mode === 'register' ? 'register' : 'login';
      ui.mp.error = '';
      render();
      break;
    case 'mp-submit-auth': {
      const username = document.getElementById('mp-auth-user')?.value || '';
      const password = document.getElementById('mp-auth-pw')?.value || '';
      const avatar = document.getElementById('mp-auth-avatar')?.value || 'GW';
      const ep = ui.mp.authMode === 'register' ? '/register' : '/login';
      const res = await mpApi(ep, { method: 'POST', body: JSON.stringify({ username, password, avatar }) });
      if (!res.ok) {
        ui.mp.error = res.error || 'Anmeldung fehlgeschlagen.';
        playTone('warn');
        render();
      } else {
        ui.mp.token = res.token;
        ui.mp.user = res.user;
        ui.mp.error = '';
        try { localStorage.setItem(MP_TOKEN_KEY, res.token); } catch {}
        await syncMpProfile();
        await loadMpMessages('global');
        playTone('win');
        showToast(`Willkommen, ${res.user.displayName}.`);
        render();
      }
      break;
    }
    case 'mp-logout':
      ui.mp.token = '';
      ui.mp.user = null;
      ui.mp.coops = [];
      ui.mp.messages = [];
      try { localStorage.removeItem(MP_TOKEN_KEY); } catch {}
      showToast('Abgemeldet.');
      render();
      break;
    case 'mp-create-coop': {
      const name = document.getElementById('mp-coop-name')?.value || '';
      const ideaId = document.getElementById('mp-coop-idea')?.value || 'ki-suite';
      const res = await mpApi('/coop/create', { method: 'POST', body: JSON.stringify({ name, ideaId, initialDeposit: 10000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('win');
        spawnConfetti();
        showToast(`Koop-Firma „${res.coop.name}“ gegründet. Code: ${res.coop.joinCode}`);
        render();
      }
      break;
    }
    case 'mp-join-coop': {
      const joinCode = document.getElementById('mp-coop-code')?.value || '';
      const res = await mpApi('/coop/join', { method: 'POST', body: JSON.stringify({ joinCode, deposit: 5000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('win');
        spawnConfetti();
        showToast(`Du bist „${res.coop.name}“ beigetreten.`);
        render();
      }
      break;
    }
    case 'mp-coop-act': {
      const res = await mpApi('/coop/action', { method: 'POST', body: JSON.stringify({ coopId: el.dataset.coop, action: el.dataset.act, amount: 5000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('action');
        showToast(`Koop-Aktion in „${res.coop.name}“ ausgeführt.`);
        render();
      }
      break;
    }
    case 'mp-open-coop-chat':
      ui.modal = null;
      if (ui.game) {
        if (!ui.game.smartphone?.isOpen) toggleSmartphoneOpen(ui.game);
        switchSmartphoneApp(ui.game, 'mpchat');
        await loadMpMessages(`coop:${el.dataset.coop}`);
        saveGame();
        render();
      }
      break;
    case 'mp-select-channel':
      await loadMpMessages(el.dataset.channel || 'global');
      break;
    case 'mp-refresh-chat':
      await syncMpProfile();
      await loadMpMessages(ui.mp.activeChannel || 'global');
      break;
    case 'mp-send-msg': {
      const inp = document.getElementById('mp-chat-input');
      const text = inp?.value || '';
      if (!text.trim()) break;
      const res = await mpApi('/messages', { method: 'POST', body: JSON.stringify({ channel: ui.mp.activeChannel || 'global', text }) });
      if (res.ok) {
        if (inp) inp.value = '';
        await loadMpMessages(ui.mp.activeChannel || 'global');
        playTone('click');
      } else {
        showToast(res.error || 'Senden fehlgeschlagen.');
      }
      break;
    }
    case 'open-update-modal':
      playTone('click');
      ui.modal = 'update';
      render();
      checkForAppUpdates(false);
      break;
    case 'check-update':
      playTone('click');
      await checkForAppUpdates(false);
      break;
    case 'apply-update':
      playTone('action');
      await applyAppUpdate();
      break;
    case 'copy-update-cmd':
      try {
        await navigator.clipboard.writeText(ui.update.updateCommand);
        playTone('action');
        showToast('Update-Befehl in die Zwischenablage kopiert.');
      } catch {
        showToast(`Befehl: ${ui.update.updateCommand}`);
      }
      render();
      break;
    case 'toggle-phone':
      if (ui.game) {
        playTone('click');
        toggleSmartphoneOpen(ui.game);
        if (ui.game.smartphone?.isOpen && markEngagementFlag(ui.game, 'phone')) {
          spawnFloatText('Startziel geschafft', 'goal');
        }
        saveGame();
        render();
      }
      break;
    case 'phone-app':
      if (ui.game) {
        playTone('click');
        switchSmartphoneApp(ui.game, el.dataset.app || 'home');
        saveGame();
        render();
      }
      break;
    case 'toggle-phone-night':
      if (ui.game) {
        playTone('click');
        const res = togglePhoneNightMode(ui.game);
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-select-contact':
      if (ui.game) {
        playTone('click');
        switchSmartphoneApp(ui.game, 'chat', el.dataset.id);
        saveGame();
        render();
      }
      break;
    case 'phone-contact-act':
      if (ui.game) {
        const res = interactPhoneContact(ui.game, el.dataset.id, el.dataset.type || 'call');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-scam':
      if (ui.game) {
        const res = resolvePhoneChatPrompt(ui.game, el.dataset.choice);
        playTone(res.confetti ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-post':
      if (ui.game) {
        const res = publishSocialPost(ui.game, el.dataset.id, el.dataset.promo === 'true');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-sponsor':
      if (ui.game) {
        const res = resolveSponsorDeal(ui.game, el.dataset.accept === 'true');
        playTone(res.confetti ? 'win' : 'action');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-hustle':
      if (ui.game) {
        const res = runOnlineHustleAction(ui.game, el.dataset.mode, el.dataset.id);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-buy':
      if (ui.game) {
        const res = buySmartphoneOrGear(ui.game, el.dataset.kind, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-depot':
      if (ui.game) {
        const res = manageNeoDepot(ui.game, el.dataset.type, el.dataset.asset, Number(el.dataset.amt || 0));
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'close-modal':
      ui.modal = null;
      render();
      break;
    case 'close-month-report':
      closeMonthReport();
      break;
    case 'toggle-sound':
      toggleSound();
      render();
      break;
    case 'go-home':
      saveGame();
      ui.screen = 'start';
      render();
      break;
    case 'restart-fresh':
      ui.screen = 'start';
      render();
      break;
  }
  } catch (err) {
    const rep = recordCrashReport({
      kind: 'action-crash',
      version: CURRENT_APP_VERSION,
      screen: ui.screen,
      view: ui.game?.view || '',
      action: act,
      message: err?.message || String(err),
      stack: err?.stack || ''
    });
    ui.lastCrash = rep;
    showToast(`Aktion „${act}“ abgefangen: Bericht protokolliert.`);
    try { render(); } catch {}
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.getElementById('month-report')?.open) {
      e.preventDefault();
      closeMonthReport();
      return;
    }
    if (document.querySelector('dialog[data-game-dialog="required"][open]')) {
      e.preventDefault();
      return;
    }
    if (document.getElementById('nora-dialog')?.open) {
      e.preventDefault();
      document.querySelector('#nora-dialog [data-action="close-nova"]')?.click();
      return;
    }
    ui.hudMenuOpen = false;
    ui.speedMenuOpen = false;
    ui.treasuryMenuOpen = false;
    ui.showNovaModal = false;
    ui.showQuitConfirmModal = false;
    ui.selectedEmpId = null;
    ui.inspectContractDeal = null;
    ui.launchShowdown = null;
    ui.modal = null;
    if (ui.game) {
      const v22Esc = ensureV22State(ui.game);
      if (v22Esc.tutorial.active) {
        v22Esc.tutorial.active = false;
        v22Esc.tutorial.dismissed = true;
        saveGame();
      }
    }
    if (ui.game?.smartphone?.isOpen) ui.game.smartphone.isOpen = false;
    render();
    return;
  }
  if (e.key === 'Enter' || e.key === ' ') {
    const active = document.activeElement;
    if (active && active.matches('[role="button"][data-action]')) {
      e.preventDefault();
      active.click();
    }
  }
});

render();

// ==================== TASTATUR-SHORTCUTS (FLOW) ====================
document.addEventListener('keydown', (e) => {
  if (document.querySelector('#month-report[open], dialog[data-game-dialog][open]')) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'A' && ui.screen === 'play' && ui.game && !ui.modal && !ui.launchShowdown && !ui.showNovaModal && !ui.game.pendingEventModal && !ui.game.pendingInvestorModal) {
    const hasBigCo = !ui.game.lifecycle?.enabled || Boolean(ui.game.lifecycle.hasBigCompany);
    if (hasBigCo) {
      e.preventDefault();
      ui.simSpeed = ui.simSpeed > 0 ? 0 : 1;
      playTone('click');
      render();
      return;
    }
  }
  if (['1', '2', '3', '4', '5'].includes(e.key) && ui.screen === 'play' && ui.game && !ui.modal && !ui.game.pendingEventModal) {
    const btns = document.querySelectorAll('.tycoon-hud__worlds .hud-world-btn, .topbar-segments .seg-btn');
    const target = btns[Number(e.key) - 1];
    if (target) target.click();
  }
});
