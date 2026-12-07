// Ansichten für den Lebens- & Karriere-Modus (14 bis 85+ Jahre):
// - Lebens-Zentrale (Gesundheit, Familie, Ehrenamt, Ruhestand, Biografie)
// - Schule, Elternhaus, Nebenjobs & Jugend-Projekt
// - Vorlieben, 13 Wunschberufe, Studium, 2. Bildungsweg & Unternehmensgründung

import { STARTUP_IDEAS } from './data.js';
import {
  SCHOOL_SUBJECTS,
  SCHOOL_CLUBS,
  YOUTH_SIDE_JOBS,
  YOUTH_STARTUPS,
  MODERN_CAREERS,
  CIVIC_ROLES,
  getDifficultyConfig,
  getDegreeObj,
  getAgeYears,
  formatAgeLabel,
  getSeasonLabel,
  computeGpa,
  getPhaseMeta,
  getTopInterests,
  checkCareerEligibility,
  computeYouthStartupMetrics
} from './youth_and_lifecycle.js';
import { renderLifecycleHubSceneSVG, renderClayDioramaBanner, getSeasonTheme } from './scenes.js';
import { formatEUR, formatCompactEUR } from './prng.js';
import { icon, stripEmojis } from './ui/icons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Abwärtskompatibler Export (Monatssteuerung sitzt nun im einheitlichen Top-HUD).
export function renderFloatingControlDock() {
  return '';
}

export function renderLifeHubView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const ageLabel = formatAgeLabel(lc.ageMonths);
  const phaseMeta = getPhaseMeta(lc.phase);
  const diff = getDifficultyConfig(lc.difficulty);
  const gpa = computeGpa(lc.school.grades);
  const deg = getDegreeObj(lc.school.highestDegree);
  const dream = MODERN_CAREERS.find((c) => c.id === lc.dreamCareerId) || MODERN_CAREERS[0];
  const dreamCheck = checkCareerEligibility(lc, dream);
  const ys = lc.youthStartup;
  const ym = computeYouthStartupMetrics(ys);
  const activeSideJob = YOUTH_SIDE_JOBS.find((j) => j.id === lc.sideJob.activeJobId);
  const topInterests = getTopInterests(lc.interests).slice(0, 3);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <div class="u-row-tight u-mb-1">
              <span class="gw-badge gw-badge--accent">${esc(stripEmojis(phaseMeta.badge))}</span>
              <span class="gw-badge">${esc(stripEmojis(diff.short))} · Gen. ${lc.generation}</span>
              <span class="gw-badge gw-badge--good">${esc(stripEmojis(getSeasonLabel(g.month)))} · ${esc(ageLabel)}</span>
            </div>
            <h2 class="u-m-0">Lebensweg von ${esc(g.founderName)}</h2>
          </div>
          <div class="u-row-tight">
            ${
              lc.hasBigCompany
                ? `<button type="button" class="btn btn--primary" data-action="open-view" data-view="tower">${icon('hq', 15)}<span>Zur Zentrale (${esc(g.companyName)})</span></button>`
                : ''
            }
            ${
              lc.school.inSchool
                ? `<button type="button" class="btn-soft" data-action="open-view" data-view="school">${icon('school', 15)}<span>Schule &amp; Nebenjobs</span></button>`
                : `<button type="button" class="btn-soft" data-action="open-view" data-view="education">${icon('award', 15)}<span>Berufe &amp; Gründung</span></button>`
            }
          </div>
        </div>

        ${renderLifecycleHubSceneSVG(lc, g.privateLife, g.founderName, ageLabel, g.smartphone, g.month)}

        <div class="immo-kpi-strip">
          <div class="immo-kpi-card">
            <span>Erspartes</span>
            <strong class="txt-accent">${formatEUR(g.privateLife.savings)}</strong>
            <small class="${m.priv.monthlySavingsDelta >= 0 ? 'txt-good' : 'txt-bad'} u-fw-700 num">
              ${m.priv.monthlySavingsDelta >= 0 ? '+' : ''}${formatEUR(m.priv.monthlySavingsDelta)}/Mon.
            </small>
          </div>
          <div class="immo-kpi-card">
            <span>Gesundheit &amp; Energie</span>
            <strong class="${lc.health < 45 ? 'txt-bad' : 'txt-good'}">${lc.health} % · ${lc.energy} %</strong>
            <small class="txt-muted">${lc.burnoutMonthsLeft > 0 ? 'Erholungspause aktiv' : `Zufriedenheit ${g.privateLife.happiness} %`}</small>
          </div>
          <div class="immo-kpi-card">
            <span>${lc.school.inSchool ? 'Schule & Schnitt' : 'Abschluss & Beruf'}</span>
            <strong>${lc.school.inSchool ? `Klasse ${lc.school.gradeClass} · Schnitt ${gpa.toFixed(2)}` : esc(stripEmojis(deg.short))}</strong>
            <small class="txt-muted">${lc.education.active ? `Ausbildung/Studium: ${lc.education.monthsDone}/${lc.education.monthsTotal} M.` : g.job.employed ? esc(g.job.positionTitle) : `Wunschberuf: ${esc(stripEmojis(dream.name))}`}</small>
          </div>
          <div class="immo-kpi-card">
            <span>${ageYears < 18 ? 'Elternhaus & Vertrauen' : 'Gesamtvermögen'}</span>
            <strong>${ageYears < 18 ? `${lc.parents.trust} % · +${lc.parents.allowance} €` : formatCompactEUR(m.totalFounderWealth)}</strong>
            <small class="txt-muted">${ageYears < 18 ? (lc.parents.startupConsent ? 'Gründung erlaubt' : 'Einwilligung offen') : `Gemeinwohl ${m.impactMultiplier}x`}</small>
          </div>
        </div>

        <div class="room-columns">
          <div class="u-stack-md">
            <div class="white-panel">
              <h3>Nächste Stationen (${esc(stripEmojis(phaseMeta.label))})</h3>
              <div class="u-stack-sm">
                ${
                  lc.school.inSchool
                    ? `
                  <div class="life-action-banner">
                    <div>
                      <strong>Schule (${lc.school.gradeClass}. Klasse · Monat ${lc.school.monthInSchoolYear}/12)</strong>
                      <div class="u-text-xs txt-body">
                        Notenschnitt: <strong>${gpa.toFixed(2)}</strong>${lc.school.blueLetterWarning ? ' · Versetzung gefährdet' : ''} · ${activeSideJob ? `Nebenjob: ${esc(stripEmojis(activeSideJob.name))}` : 'Kein Nebenjob aktiv'}
                      </div>
                    </div>
                    <button type="button" class="btn btn--primary" data-action="open-view" data-view="school">Schule öffnen</button>
                  </div>`
                    : ''
                }

                <div class="life-action-banner">
                  <div>
                    <strong>Wunschberuf: ${esc(stripEmojis(dream.name))}</strong>
                    <div class="u-text-xs txt-body">
                      ${dreamCheck.eligible ? 'Voraussetzungen erfüllt' : esc(stripEmojis(dreamCheck.reasons[0]))} · Schwerpunkte: ${topInterests.map((i) => esc(stripEmojis(i.name))).join(', ')}
                    </div>
                  </div>
                  <button type="button" class="btn-soft" data-action="open-view" data-view="education">Berufswelt</button>
                </div>

                <div class="life-action-banner">
                  <div>
                    <strong>${ys && !ys.scaledToBig && !ys.soldFor ? `Jugend-Projekt: ${esc(ys.companyName)}` : lc.hasBigCompany ? `Unternehmen: ${esc(g.companyName)}` : 'Eigenes Unternehmen'}</strong>
                    <div class="u-text-xs txt-body">
                      ${
                        lc.hasBigCompany
                          ? `Kasse ${formatEUR(g.cash)} · Firmenwert ${formatCompactEUR(m.valuation)} · Team ${g.employees.length}`
                          : ys && !ys.scaledToBig && !ys.soldFor
                            ? `Stufe ${ys.level} · ${ys.customers} Kunden · Ergebnis ${ym.monthlyProfit >= 0 ? '+' : ''}${formatEUR(ym.monthlyProfit)}/Mon. · Wert ${formatEUR(ym.valuation)}`
                            : ageYears < 18
                              ? 'Spare über Nebenjobs 250 bis 550 € an und bitte deine Eltern um Zustimmung für dein erstes Projekt.'
                              : 'Ab 18 Jahren steht dir die reguläre Unternehmensgründung in allen Branchen offen.'
                      }
                    </div>
                  </div>
                  <button type="button" class="btn-soft" data-action="open-view" data-view="${lc.hasBigCompany ? 'tower' : ageYears < 18 ? 'school' : 'education'}">
                    ${lc.hasBigCompany ? 'Zur Zentrale' : 'Ansehen'}
                  </button>
                </div>
              </div>
            </div>

            <div class="white-panel">
              <h3>Gesundheit, Mobilität &amp; Engagement</h3>
              <div class="u-row u-mb-3">
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="sport" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  Sport &amp; Bewegung (-${ageYears < 18 ? 20 : 65} € · +10 Ges., +18 En.)
                </button>
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="vacation" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  Erholungsurlaub (-${ageYears < 18 ? 150 : 1200} € · Abbau Erschöpfung)
                </button>
                <button type="button" class="btn-soft" data-action="life-wellness" data-type="checkup" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                  Vorsorgeuntersuchung (-180 € · +16 Gesundheit)
                </button>
                ${
                  !lc.hasDriversLicense && ageYears >= 17
                    ? `<button type="button" class="btn-soft" data-action="life-wellness" data-type="drivers-license" ${g.actionsLeft < 1 || g.privateLife.savings < 2400 ? 'disabled' : ''}>
                        Führerschein erwerben (-2.400 €)
                      </button>`
                    : `<span class="gw-badge">Führerschein: ${lc.hasDriversLicense ? 'Vorhanden' : 'ab 17 Jahren'}</span>`
                }
              </div>

              ${
                ageYears >= 28
                  ? `
                <div class="u-mt-3">
                  <strong class="u-text-sm u-mb-2 u-flex">Ehrenamt &amp; gesellschaftliche Aufgaben</strong>
                  <div class="u-stack-xs">
                    ${CIVIC_ROLES.map((r) => {
                      const active = lc.civicRoles.includes(r.id);
                      const locked = ageYears < r.minAge;
                      return `
                        <button type="button" class="gw-card gw-card--sunk gw-card--interactive u-between ${active ? 'gw-card--selected' : ''}" data-action="toggle-civic" data-id="${r.id}" ${locked ? 'disabled' : ''}>
                          <div>
                            <strong class="u-text-sm">${esc(stripEmojis(r.name))} ${locked ? `(ab ${r.minAge} J.)` : ''}</strong>
                            <div class="u-text-xs txt-muted">${esc(stripEmojis(r.desc))} (+${r.impactAdd.toFixed(2)}x Gemeinwohl${r.cost > 0 ? ` · -${r.cost} €/M.` : ''})</div>
                          </div>
                          <span class="gw-badge ${active ? 'gw-badge--good' : ''}">${active ? 'Aktiv' : 'Wählen'}</span>
                        </button>`;
                    }).join('')}
                  </div>
                </div>`
                  : ''
              }
            </div>

            ${
              lc.childrenProfiles.length > 0
                ? `
              <div class="white-panel">
                <h3>Familie &amp; Kinder</h3>
                <div class="u-stack-xs">
                  ${lc.childrenProfiles
                    .map((c) => {
                      const cy = Math.floor(c.ageMonths / 12);
                      const stage = cy < 6 ? 'Kleinkind' : cy < 15 ? 'Schulkind' : cy < 19 ? 'Jugendalter' : 'Erwachsen (Nachfolge möglich)';
                      return `<div class="stat-line"><span><strong>${esc(c.name)}</strong> · ${cy} Jahre (${stage})</span><span class="rank-badge">Neigung: ${esc(stripEmojis(c.interest))}</span></div>`;
                    })
                    .join('')}
                </div>
              </div>`
                : ''
            }

            ${
              ageYears >= 63
                ? `
              <div class="white-panel">
                <h3>Ruhestand, Rente &amp; Unternehmensnachfolge</h3>
                <p class="u-text-sm txt-body u-mt-0">
                  ${
                    lc.retired
                      ? `Du befindest dich im Ruhestand. Monatliche Rente: <strong>+${formatEUR(lc.pensionMonthly)}</strong>.`
                      : `Beitragsjahre: <strong>${Math.round((lc.careerContributionMonths || 0) / 12)} Jahre</strong>. Wähle den Übergang in den Ruhestand${lc.hasBigCompany ? ' samt Nachfolgeregelung' : ''}:`
                  }
                </p>
                <div class="u-row">
                  ${
                    !lc.retired && !lc.hasBigCompany
                      ? `<button type="button" class="btn btn--primary" data-action="enter-retirement" data-succ="none">In den Ruhestand eintreten</button>`
                      : ''
                  }
                  ${
                    lc.hasBigCompany && !lc.successionChoice
                      ? `
                    <button type="button" class="btn-soft" data-action="enter-retirement" data-succ="family">Familien-Nachfolge</button>
                    <button type="button" class="btn-soft" data-action="enter-retirement" data-succ="mbo">Management-Buyout</button>
                    <button type="button" class="btn-soft" data-action="enter-retirement" data-succ="foundation">Gemeinwohl-Stiftung (+0,90x)</button>`
                      : ''
                  }
                  ${
                    ageYears >= 65
                      ? `<button type="button" class="btn btn--primary" data-action="finish-life-legacy">Lebenswerk abschließen &amp; Bilanz ziehen</button>`
                      : ''
                  }
                </div>
              </div>`
                : ''
            }
          </div>

          <div class="white-panel">
            <h3>Lebenschronik (${lc.biographyLog.length} Einträge)</h3>
            <p class="u-text-xs txt-muted u-mt-0">
              Wichtige Stationen ab dem 14. Lebensjahr in zeitlicher Folge.
            </p>
            <div class="u-stack-sm">
              ${lc.biographyLog
                .slice(0, 30)
                .map(
                  (ev) => `
                <div class="gw-card gw-card--sunk u-stack-xs">
                  <div class="u-between u-text-xs txt-muted">
                    <strong class="txt-ink">${esc(stripEmojis(ev.title))}</strong>
                    <span>${esc(ev.age)}</span>
                  </div>
                  <div class="u-text-xs txt-body">${esc(stripEmojis(ev.detail))}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderSchoolAndJobsView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const gpa = computeGpa(lc.school.grades);
  const deg = getDegreeObj(lc.school.highestDegree);
  const ys = lc.youthStartup;
  const ym = computeYouthStartupMetrics(ys);
  const diff = getDifficultyConfig(lc.difficulty);
  const mInYear = ((g.month - 1) % 12) + 1;
  const isHolidaySeason = [2, 11, 12].includes(mInYear);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">Schule, Elternhaus, Nebenjobs &amp; Jugend-Projekt</h2>
            <span class="u-text-sm txt-muted">
              ${esc(formatAgeLabel(lc.ageMonths))} · ${lc.school.inSchool ? `${lc.school.gradeClass}. Klasse (Monat ${lc.school.monthInSchoolYear}/12) · Schnitt <strong>${gpa.toFixed(2)}</strong>` : `Abschluss: <strong>${esc(stripEmojis(deg.label))}</strong>`} · Erspartes <strong>${formatEUR(g.privateLife.savings)}</strong>
            </span>
          </div>
          <div class="u-row-tight">
            <button type="button" class="btn-soft" data-action="open-view" data-view="education">Wunschberufe</button>
            <button type="button" class="btn-soft" data-action="open-view" data-view="life-hub">${icon('arrowLeft', 14)}<span>Übersicht</span></button>
          </div>
        </div>

        ${renderClayDioramaBanner({
          imgSrc: './assets/scene_kontor_youth.svg',
          badgeLeft: lc.school.inSchool ? `${lc.school.gradeClass}. Klasse · Schnitt ${gpa.toFixed(2)}` : stripEmojis(deg.short),
          title: 'Schulalltag, Nebenjobs & erste Projektwerkstatt',
          subtitle: 'Arbeite auf deinen Wunschabschluss hin und baue dir erstes Startkapital auf.',
          seasonLabel: stripEmojis(getSeasonTheme(g.month).label),
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        <div class="room-columns">
          <div class="u-stack-md">
            ${
              lc.school.inSchool
                ? `
              <div class="white-panel">
                <div class="u-between u-mb-2">
                  <h3 class="u-m-0">Schule · ${lc.school.gradeClass}. Klasse</h3>
                  <span class="gw-badge ${gpa <= 2.0 ? 'gw-badge--good' : gpa <= 3.5 ? 'gw-badge--accent' : 'gw-badge--bad'}">
                    Gesamtschnitt: ${gpa.toFixed(2)}
                  </span>
                </div>
                <p class="u-text-xs txt-muted u-mt-0">
                  Halbjahreszeugnis in Monat 6, Jahreszeugnis in Monat 12. Gute Noten öffnen den Zugang zu zulassungsbeschränkten Berufen.
                </p>

                <div class="u-stack-xs u-mb-3">
                  ${SCHOOL_SUBJECTS.map((s) => {
                    const gr = lc.school.grades[s.id] || 3.0;
                    const cls = gr <= 2.0 ? 'txt-good' : gr <= 3.4 ? 'txt-accent' : 'txt-bad';
                    return `
                      <div class="gw-card gw-card--sunk u-between">
                        <div>
                          <strong class="u-text-sm">${esc(stripEmojis(s.name))}</strong>
                          <span class="u-fw-800 num ${cls}"> · Note ${gr.toFixed(1)}</span>
                        </div>
                        <button type="button" class="btn-soft u-text-xs" data-action="school-study" data-subject="${s.id}" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                          Lernen (1 AP)
                        </button>
                      </div>`;
                  }).join('')}
                </div>

                <div class="u-between u-mb-2">
                  <strong class="u-text-sm">Zusatzleistungen &amp; Wettbewerbe (max. 2 pro Monat)</strong>
                  <span class="u-text-xs txt-accent u-fw-700">Ab 70 % Energie + AG: +1 Zusatz-AP</span>
                </div>
                <div class="u-row u-mb-3">
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="homework-sprint" ${lc.school.homeworkSprintDoneThisMonth ? 'disabled' : ''}>
                    Hausaufgaben-Runde (0 AP · -0,22 Note)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="tutoring" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 || g.privateLife.savings < 35 ? 'disabled' : ''}>
                    Nachhilfe (-35 € · -0,45 Note)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="exam-prep" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    Probeklausur &amp; Lernplan (-0,18 alle Fächer)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="presentation" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    Referat halten (-0,32 Note)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="study-group" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 ? 'disabled' : ''}>
                    Lerngruppe (+Noten &amp; Zufriedenheit)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="school-extra" data-type="competition" ${g.actionsLeft < 1 || (lc.school.extraTasksCount || 0) >= 2 || lc.school.competitionDoneYear === lc.school.gradeClass ? 'disabled' : ''}>
                    Schülerwettbewerb (1× jährlich)
                  </button>
                </div>

                <strong class="u-text-sm u-flex u-mb-2">Arbeitsgemeinschaften (monatlicher Bonus)</strong>
                <div class="u-grid-2">
                  ${SCHOOL_CLUBS.map((cl) => {
                    const active = lc.school.clubId === cl.id;
                    return `
                      <button type="button" class="gw-card gw-card--sunk gw-card--interactive u-stack-xs ${active ? 'gw-card--selected' : ''}" data-action="join-club" data-id="${cl.id}">
                        <strong class="u-text-xs">${esc(stripEmojis(cl.name))}${active ? ' (Aktiv)' : ''}</strong>
                        <span class="u-text-xs txt-muted">${esc(stripEmojis(cl.desc))}</span>
                      </button>`;
                  }).join('')}
                </div>

                ${
                  lc.school.gradeClass >= 9 && gpa <= 4.0
                    ? `
                  <div class="u-between u-mt-3">
                    <span class="u-text-xs txt-muted">Ab Klasse 9 kannst du mit dem erreichten Abschluss abgehen oder bis zum Abitur bleiben.</span>
                    <button type="button" class="btn-soft" data-action="school-graduate">
                      Mit aktuellem Abschluss abgehen
                    </button>
                  </div>`
                    : ''
                }
              </div>`
                : `
              <div class="white-panel">
                <h3>Schulzeit abgeschlossen (${esc(stripEmojis(deg.label))})</h3>
                <p class="u-text-sm txt-body">Abschlussnote: <strong>${(lc.school.finalGpa || gpa).toFixed(2)}</strong>. Wechsle in die Berufswelt für Ausbildung, Studium oder Gründung.</p>
                <button type="button" class="btn btn--primary" data-action="open-view" data-view="education">Zur Berufswelt wechseln</button>
              </div>`
            }

            <div class="white-panel">
              <h3>Elternhaus &amp; Rückhalt</h3>
              <div class="stat-line"><span>Wohnsituation</span><strong>${lc.parents.livingWithParents ? 'Elternhaus (mietfrei unter 18)' : 'Eigener Haushalt'}</strong></div>
              <div class="stat-line"><span>Vertrauen</span><strong class="${lc.parents.trust >= 65 ? 'txt-good' : 'txt-bad'}">${lc.parents.trust} / 100</strong></div>
              <div class="stat-line"><span>Taschengeld</span><strong class="txt-good">+${lc.parents.allowance} €/Mon.</strong></div>
              <div class="stat-line"><span>Geschäftsfähigkeit (§ 112 BGB)</span><strong>${lc.parents.startupConsent ? 'Einwilligung erteilt' : 'Noch offen'}</strong></div>
              <div class="u-row u-mt-3">
                <button type="button" class="btn-soft" data-action="parent-act" data-type="help-home" ${g.actionsLeft < 1 || lc.parents.helpedThisMonth ? 'disabled' : ''}>
                  Im Haushalt mitanpacken (+9 Vertrauen · 1 AP)
                </button>
                ${
                  !lc.parents.startupConsent
                    ? `<button type="button" class="btn-soft" data-action="parent-act" data-type="ask-startup-consent">
                        Einwilligung für Jugend-Projekt erbitten
                      </button>`
                    : ''
                }
                ${
                  lc.parents.loanTaken === 0
                    ? `<button type="button" class="btn-soft" data-action="parent-act" data-type="ask-loan" ${lc.parents.trust < 75 ? 'disabled' : ''}>
                        500 € Familien-Darlehen anfragen (ab 75 %)
                      </button>`
                    : ''
                }
              </div>
            </div>
          </div>

          <div class="u-stack-md">
            <div class="white-panel">
              <div class="u-between u-mb-2">
                <h3 class="u-m-0">Nebenjobs in Stadt &amp; Nachbarschaft</h3>
                ${
                  lc.sideJob.activeJobId
                    ? `<button type="button" class="btn-soft u-text-xs" data-action="pick-sidejob" data-id="">Kündigen</button>`
                    : ''
                }
              </div>
              <p class="u-text-xs txt-muted u-mt-0">
                Mit 15, 16 und 18 Jahren stehen dir besser vergütete Tätigkeiten offen.
              </p>

              <div class="u-stack-xs">
                ${YOUTH_SIDE_JOBS.map((sj) => {
                  const active = lc.sideJob.activeJobId === sj.id;
                  const lockedAge = ageYears < sj.minAge;
                  const lockedGpa = sj.minGpaMax && lc.school.inSchool && gpa > sj.minGpaMax;
                  const pay = Math.round(sj.monthlyPay * diff.payMult);
                  return `
                    <div class="gw-card gw-card--sunk u-stack-xs ${active ? 'gw-card--selected' : ''}">
                      <div class="u-between">
                        <div>
                          <strong class="u-text-sm">${esc(stripEmojis(sj.name))}</strong>
                          <span class="gw-badge">${esc(stripEmojis(sj.zone))} · ab ${sj.minAge} J.</span>
                        </div>
                        <strong class="txt-good num">+${pay} €/Mon.</strong>
                      </div>
                      <div class="u-text-xs txt-body">${esc(stripEmojis(sj.desc))}</div>
                      <div>
                        <button type="button" class="btn-soft u-text-xs" data-action="pick-sidejob" data-id="${sj.id}" ${active || lockedAge || lockedGpa ? 'disabled' : ''}>
                          ${active ? 'Aktiver Nebenjob' : lockedAge ? `Erst ab ${sj.minAge} Jahren` : lockedGpa ? `Schnitt max. ${sj.minGpaMax} nötig` : 'Tätigkeit annehmen'}
                        </button>
                      </div>
                    </div>`;
                }).join('')}
              </div>

              <div class="u-mt-3">
                <button type="button" class="btn-soft u-w-full" data-action="holiday-job" ${ageYears < 15 || !isHolidaySeason || g.actionsLeft < 1 ? 'disabled' : ''}>
                  Ferienarbeit annehmen (${isHolidaySeason ? 'Ferienzeit aktiv: +980 bis 1.350 € · 1 AP' : 'Nur in Ferienmonaten Jul/Aug/Okt ab 15 J.'})
                </button>
              </div>
            </div>

            <div class="white-panel">
              <h3>Eigenes Jugend-Projekt</h3>
              ${
                ys && !ys.scaledToBig && !ys.soldFor
                  ? `
                <div class="gw-callout gw-callout--accent u-mb-3">
                  <div class="u-between">
                    <strong class="u-text-md">${esc(ys.companyName)}</strong>
                    <span class="rank-badge">Stufe ${ys.level} · ${ys.customers} Kunden</span>
                  </div>
                  <div class="u-text-xs txt-muted">${esc(stripEmojis(ys.name))} · Mithilfe: ${ys.helpers}/3 Mitschüler</div>
                  <div class="stat-line u-mt-2"><span>Monatsumsatz / Ausgaben</span><strong class="num">+${formatEUR(ym.monthlyRevenue)} / -${formatEUR(ym.monthlyCost)}</strong></div>
                  <div class="stat-line"><span>Überschuss aufs Privatkonto</span><strong class="num ${ym.monthlyProfit >= 0 ? 'txt-good' : 'txt-bad'}">${ym.monthlyProfit >= 0 ? '+' : ''}${formatEUR(ym.monthlyProfit)}/Mon.</strong></div>
                  <div class="stat-line"><span>Schätzwert</span><strong class="num txt-accent">${formatEUR(ym.valuation)}</strong></div>
                </div>

                <div class="u-row u-mb-3">
                  <button type="button" class="btn-soft u-text-xs" data-action="youth-startup-act" data-type="improve" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                    Angebot ausbauen (-${120 + ys.level * 90} € · 1 AP)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="youth-startup-act" data-type="promote" ${g.actionsLeft < 1 ? 'disabled' : ''}>
                    Bekanntmachen (-60 € · 1 AP)
                  </button>
                  <button type="button" class="btn-soft u-text-xs" data-action="youth-startup-act" data-type="hire-friend" ${g.actionsLeft < 1 || ys.helpers >= 3 ? 'disabled' : ''}>
                    Mitschüler einbinden (${ys.helpers}/3 · 1 AP)
                  </button>
                </div>

                <div class="u-stack-xs">
                  <strong class="u-text-xs">Ab 18 Jahren: Übergang in ein reguläres Unternehmen</strong>
                  <div class="u-row">
                    <button type="button" class="btn btn--primary" data-action="transition-youth-startup" data-mode="scale-big" ${ageYears < 18 || lc.hasBigCompany ? 'disabled' : ''}>
                      In Kapitalgesellschaft überführen (ab 18)
                    </button>
                    <button type="button" class="btn-soft" data-action="transition-youth-startup" data-mode="sell-exit" ${ageYears < 18 ? 'disabled' : ''}>
                      Verkaufen (ca. ${formatEUR(ym.valuation)})
                    </button>
                  </div>
                </div>`
                  : ys && (ys.scaledToBig || ys.soldFor)
                    ? `<div class="gw-callout gw-callout--good">
                        Dein Jugend-Projekt „${esc(ys.companyName)}“ wurde ${ys.scaledToBig ? 'in dein Hauptunternehmen überführt.' : `für ${formatEUR(ys.soldFor)} veräußert.`}
                      </div>`
                    : `
                <p class="u-text-xs txt-body u-mt-0">
                  Starte erste unternehmerische Schritte im kleinen Rahmen. ${ageYears < 18 ? (lc.parents.startupConsent ? 'Die Einwilligung deiner Eltern liegt vor.' : 'Ohne Eltern-Einwilligung bleibt nur der inoffizielle Start auf eigenes Risiko.') : 'Du bist volljährig und kannst frei starten.'}
                </p>
                <div class="u-stack-xs">
                  ${YOUTH_STARTUPS.map((tpl) => {
                    const canAfford = g.privateLife.savings >= tpl.setupCost;
                    const needsConsent = ageYears < 18 && !lc.parents.startupConsent;
                    return `
                      <div class="gw-card gw-card--sunk u-stack-xs">
                        <div class="u-between">
                          <strong class="u-text-sm">${esc(stripEmojis(tpl.name))}</strong>
                          <span class="rank-badge">Startbedarf: ${tpl.setupCost} €</span>
                        </div>
                        <div class="u-text-xs txt-body">${esc(stripEmojis(tpl.desc))}</div>
                        <div class="u-row-tight">
                          <button type="button" class="btn-soft u-text-xs" data-action="found-youth-startup" data-id="${tpl.id}" data-secret="false" ${!canAfford || needsConsent ? 'disabled' : ''}>
                            ${needsConsent ? 'Eltern-Einwilligung nötig' : !canAfford ? `Noch ${tpl.setupCost - g.privateLife.savings} € fehlen` : `Offiziell starten (-${tpl.setupCost} €)`}
                          </button>
                          ${
                            needsConsent && canAfford
                              ? `<button type="button" class="btn-soft u-text-xs txt-bad" data-action="found-youth-startup" data-id="${tpl.id}" data-secret="true">
                                  Inoffiziell starten (Risiko)
                                </button>`
                              : ''
                          }
                        </div>
                      </div>`;
                  }).join('')}
                </div>`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderCareerAndEduView(g, m, renderTopGameBar) {
  const lc = g.lifecycle;
  const ageYears = getAgeYears(lc.ageMonths);
  const deg = getDegreeObj(lc.school.highestDegree);
  const topInterests = getTopInterests(lc.interests);
  const edu = lc.education;
  const activeEduCareer = edu.careerId ? MODERN_CAREERS.find((c) => c.id === edu.careerId) : null;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 class="u-m-0">Neigungen, Berufswelt, Studium &amp; Unternehmensgründung</h2>
            <span class="u-text-sm txt-muted">
              Abschluss: <strong>${esc(stripEmojis(deg.label))}</strong> · Schnitt <strong>${(lc.school.finalGpa || computeGpa(lc.school.grades)).toFixed(2)}</strong>${edu.tmsPassed ? ' · Medizinertest bestanden (-0,6 NC)' : ''}${edu.hasMeister ? ' · Meisterbrief vorhanden' : ''}
            </span>
          </div>
          <div class="u-row-tight">
            ${lc.school.inSchool ? `<button type="button" class="btn-soft" data-action="open-view" data-view="school">Zur Schule</button>` : ''}
            <button type="button" class="btn-soft" data-action="open-view" data-view="life-hub">${icon('arrowLeft', 14)}<span>Übersicht</span></button>
          </div>
        </div>

        ${renderClayDioramaBanner({
          imgSrc: './assets/scene_kontor_youth.svg',
          badgeLeft: stripEmojis(deg.label),
          title: 'Campus, Handwerkskammer & Berufseinstieg',
          subtitle: '13 Berufswege, Duales Studium, Zweiter Bildungsweg und der Schritt ins eigene Unternehmen.',
          seasonLabel: stripEmojis(getSeasonTheme(g.month).label),
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        <div class="room-columns">
          <div class="u-stack-md">
            <div class="white-panel">
              <h3>Ausgeprägte Neigungen &amp; Stärken</h3>
              <div class="u-stack-sm">
                ${topInterests
                  .map(
                    (it) => `
                  <div>
                    <div class="u-between u-text-xs u-fw-700">
                      <span>${esc(stripEmojis(it.name))}</span>
                      <span class="num">${it.score} %</span>
                    </div>
                    <div class="mini-progress">
                      <span style="width:${it.score}%;"></span>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            ${
              edu.active
                ? `
              <div class="white-panel">
                <h3>Laufend: ${edu.mode === 'second_chance' ? `Zweiter Bildungsweg (${esc(stripEmojis(getDegreeObj(edu.targetDegree).short))})` : activeEduCareer ? esc(stripEmojis(activeEduCareer.name)) : 'Ausbildung'}</h3>
                <div class="stat-line"><span>Zeitraum</span><strong>${edu.monthsDone} / ${edu.monthsTotal} Monate (${Math.round((edu.monthsDone / Math.max(1, edu.monthsTotal)) * 100)} %)</strong></div>
                <div class="stat-line"><span>Prüfungsvorbereitung</span><strong>${edu.examScore} / 100</strong></div>
                <div class="stat-line"><span>Vergütung / Förderung</span><strong class="txt-good">+${formatEUR(m.priv.educationIncome)}/Mon.</strong></div>
                <div class="u-row u-mt-3">
                  <button type="button" class="btn-soft" data-action="edu-act" data-type="study-exam" ${g.actionsLeft < 1 || edu.actionDoneThisMonth ? 'disabled' : ''}>
                    Für Prüfung lernen (+9 Punkte · 1 AP)
                  </button>
                  <button type="button" class="btn-soft" data-action="edu-act" data-type="abroad" ${g.actionsLeft < 1 || edu.abroadDone || g.privateLife.savings < 2400 ? 'disabled' : ''}>
                    ${edu.abroadDone ? 'Auslandsaufenthalt absolviert' : 'Auslandssemester (-2.400 € · Karriere-Bonus)'}
                  </button>
                </div>
              </div>`
                : ''
            }

            <div class="white-panel">
              <h3>Zweiter Bildungsweg, Eignungstest &amp; Meisterbrief</h3>
              <p class="u-text-xs txt-muted u-mt-0">
                Abschlüsse lassen sich berufsbegleitend nachholen; der Medizinertest verbessert den NC um 0,6 Notenpunkte.
              </p>
              <div class="u-row">
                <button type="button" class="btn-soft u-text-xs" data-action="take-tms" ${edu.tmsPassed || ageYears < 17 || g.actionsLeft < 1 || g.privateLife.savings < 180 ? 'disabled' : ''}>
                  ${edu.tmsPassed ? 'Eignungstest bestanden (-0,6 NC)' : 'TMS-Eignungstest ablegen (-180 € · ab 17 J.)'}
                </button>
                ${
                  !lc.school.inSchool && !edu.active && deg.rank < 4
                    ? `
                  ${deg.rank < 2 ? `<button type="button" class="btn-soft u-text-xs" data-action="second-chance" data-degree="realschule">Mittlere Reife nachholen (12 M.)</button>` : ''}
                  ${deg.rank < 3 ? `<button type="button" class="btn-soft u-text-xs" data-action="second-chance" data-degree="fachabi">Fachhochschulreife nachholen</button>` : ''}
                  <button type="button" class="btn-soft u-text-xs" data-action="second-chance" data-degree="abitur">Abendgymnasium: Abitur</button>`
                    : ''
                }
                ${
                  !edu.hasMeister && edu.completedCareers.some((id) => MODERN_CAREERS.find((c) => c.id === id)?.canMeister)
                    ? `<button type="button" class="btn-soft u-text-xs" data-action="edu-act" data-type="meister" ${g.actionsLeft < 1 || g.privateLife.savings < 3500 ? 'disabled' : ''}>
                        Meisterprüfung ablegen (-3.500 € · +22 % Gehalt)
                      </button>`
                    : ''
                }
              </div>
            </div>

            ${
              !lc.hasBigCompany
                ? `
              <div class="white-panel">
                <h3>Unternehmen gründen (ab 18 Jahren)</h3>
                <p class="u-text-xs txt-body u-mt-0">
                  Eröffnet das vollständige Kontor-Hauptquartier mit Personal, Steuerrecht, Immobilienbestand und Bauträger-Projekten. Erworbene Berufsvorteile bleiben erhalten.
                </p>
                <div class="u-grid-2">
                  ${STARTUP_IDEAS.map((idea) => {
                    const minCap = idea.isRealEstateStartup ? 15000 : 2500;
                    const canStart = ageYears >= 18 && g.privateLife.savings >= minCap;
                    return `
                      <div class="gw-card gw-card--sunk u-stack-xs">
                        <strong class="u-text-sm">${esc(stripEmojis(idea.name))}</strong>
                        <div class="u-text-xs txt-muted">ab ${formatEUR(minCap)} Eigenkapital${idea.isRealEstateStartup ? ' (+Objektkreditrahmen)' : ''}</div>
                        <button type="button" class="btn btn--primary u-text-xs" data-action="launch-big-co" data-id="${idea.id}" data-invest="${minCap}" ${!canStart ? 'disabled' : ''}>
                          ${ageYears < 18 ? 'Ab 18 Jahren' : !canStart ? `${formatEUR(minCap)} nötig` : 'Gründen'}
                        </button>
                      </div>`;
                  }).join('')}
                </div>
              </div>`
                : ''
            }
          </div>

          <div class="white-panel">
            <h3>Berufswege (13 Fachrichtungen)</h3>
            <p class="u-text-xs txt-muted u-mt-0">
              Jeder abgeschlossene Berufsweg bringt dauerhafte Fachvorteile für deine spätere Unternehmensführung.
            </p>
            <div class="u-stack-sm">
              ${MODERN_CAREERS.map((c) => {
                const isDream = lc.dreamCareerId === c.id;
                const isCompleted = edu.completedCareers.includes(c.id);
                const isWorking = lc.activeCareerId === c.id && g.job.employed;
                const chk = checkCareerEligibility(lc, c);
                const pathTxt =
                  c.pathType === 'uni'
                    ? 'Studium'
                    : c.pathType === 'dual'
                      ? 'Duales Studium'
                      : c.pathType === 'quereinstieg'
                        ? 'Quereinstieg'
                        : c.pathType === 'ausbildung_or_uni'
                          ? 'Ausbildung / Studium'
                          : 'Ausbildung';

                return `
                  <div class="gw-card gw-card--sunk u-stack-xs ${isWorking || isDream ? 'gw-card--selected' : ''}">
                    <div class="u-between-start">
                      <div>
                        <strong class="u-text-sm">${esc(stripEmojis(c.name))}</strong>
                        <div class="u-text-xs txt-muted">${pathTxt} (${Math.round(c.trainingMonths / 12)} J.) · Einstieg ${formatEUR(c.entrySalary)} bis ${formatEUR(c.topSalary)}/M.</div>
                      </div>
                      <span class="gw-badge ${isCompleted ? 'gw-badge--good' : chk.eligible ? 'gw-badge--accent' : 'gw-badge--bad'}">
                        ${isCompleted ? 'Abgeschlossen' : chk.eligible ? 'Zulassung erfüllt' : `${stripEmojis(chk.reqDeg.short)} bis ${c.maxGpa.toFixed(1)}`}
                      </span>
                    </div>
                    <p class="u-text-xs txt-body u-m-0">${esc(stripEmojis(c.desc))}</p>
                    <div class="u-text-xs u-fw-700 txt-accent">Fachvorteil: ${esc(stripEmojis(c.perkLabel))}</div>
                    ${!chk.eligible && !isCompleted ? `<div class="u-text-xs txt-bad">${esc(stripEmojis(chk.reasons.join(' · ')))}</div>` : ''}
                    <div class="u-row-tight">
                      <button type="button" class="btn-soft u-text-xs" data-action="set-dream-career" data-id="${c.id}" ${isDream ? 'disabled' : ''}>
                        ${isDream ? 'Aktives Berufsziel' : 'Als Ziel vormerken'}
                      </button>
                      ${
                        isCompleted
                          ? `<button type="button" class="btn btn--primary u-text-xs" data-action="start-career-job" data-id="${c.id}" ${isWorking ? 'disabled' : ''}>
                              ${isWorking ? 'Aktive Anstellung' : 'Stelle antreten'}
                            </button>`
                          : !lc.school.inSchool && !edu.active
                            ? `<button type="button" class="btn-soft u-text-xs" data-action="start-career-edu" data-id="${c.id}" ${!chk.eligible ? 'disabled' : ''}>
                                ${pathTxt} beginnen
                              </button>`
                            : ''
                      }
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
