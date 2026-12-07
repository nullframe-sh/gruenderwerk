// GründerPhone: Ausklappbares In-Game-Gerät (FunkChat, ClipStrom, Online-Aufträge, GearShop, NeoDepot & Stadtkarte).
// Vollständig auf Design-Tokens und Kontor-SVG-Icons umgestellt (keine System-Emojis, keine Inline-Farben).

import {
  PHONE_TIERS,
  GEAR_SHOP_ITEMS,
  FRIEND_CONTACTS,
  SOCIAL_POST_FORMATS,
  FLIPPING_DEALS,
  FREELANCE_GIGS,
  DIGITAL_PRODUCTS,
  getPhoneTierObj,
  getMarketWeatherObj,
  computeGearMultipliers,
  computePhonePassiveIncome,
  computeDepotTotal
} from './smartphone.js';
import { getAgeYears, getSeasonLabel } from './youth_and_lifecycle.js';
import { renderCharacterAvatar } from './avatars.js';
import { formatEUR, formatCompactEUR, formatNumber } from './prng.js';
import { icon, stripEmojis } from './ui/icons.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSmartphoneDrawer(g, m, mpState = null) {
  const ph = g.smartphone;
  if (!ph || !ph.isOpen) return '';
  const tierObj = getPhoneTierObj(ph.tier);
  const gear = computeGearMultipliers(ph);
  const passive = computePhonePassiveIncome(ph);
  const depotSum = computeDepotTotal(ph);
  const weather = getMarketWeatherObj(ph.marketWeather.currentId);
  const isLc = Boolean(g.lifecycle?.enabled);
  const ageYears = isLc ? getAgeYears(g.lifecycle.ageMonths) : 28;

  let appBody = '';
  if (ph.activeApp === 'chat') appBody = renderChatApp(g, ph, isLc, ageYears, mpState);
  else if (ph.activeApp === 'mpchat') appBody = renderMultiplayerChatApp(mpState);
  else if (ph.activeApp === 'social') appBody = renderSocialApp(g, ph, gear, passive);
  else if (ph.activeApp === 'hustle') appBody = renderHustleApp(g, ph, gear, passive, ageYears);
  else if (ph.activeApp === 'shop') appBody = renderShopApp(g, ph, ageYears);
  else if (ph.activeApp === 'depot') appBody = renderDepotApp(g, ph, depotSum, weather, ageYears);
  else if (ph.activeApp === 'map') appBody = renderKiezMapApp(g, m, ph, weather, isLc);
  else appBody = renderPhoneHomeApp(g, ph, tierObj, gear, passive, depotSum, weather, mpState);

  const chatUnread =
    (ph.parentChat.unread || 0) +
    ph.friends.reduce((s, f) => s + (f.unread || 0), 0) +
    (ph.pendingChatPrompt ? 1 : 0);

  return `
    <aside class="smartphone-shell ${ph.nightMode ? 'phone-dark' : ''}" aria-label="GründerPhone">
      <div class="phone-bezel">
        <div class="phone-statusbar">
          <span>${esc(stripEmojis(getSeasonLabel(g.month)))}</span>
          <div class="phone-notch" aria-hidden="true"></div>
          <span>${ph.freeActionsLeft}/${gear.freeActionsMax} frei · ${isLc ? `${g.lifecycle.energy} %` : '98 %'}</span>
        </div>

        <div class="phone-app-header">
          ${
            ph.activeApp !== 'home'
              ? `<button type="button" class="phone-nav-mini" data-action="phone-app" data-app="home">${icon('arrowLeft', 12)} Übersicht</button>`
              : `<strong class="u-text-xs">${esc(stripEmojis(tierObj.name))}</strong>`
          }
          <div class="u-row-tight">
            <button type="button" class="phone-nav-mini" data-action="toggle-phone-night" aria-label="Nachtmodus im GründerPhone umschalten" title="Nachtmodus umschalten">
              ${icon(ph.nightMode ? 'sun' : 'moon', 13)}
            </button>
            <button type="button" class="phone-nav-mini" data-action="toggle-phone" aria-label="GründerPhone schließen" title="Schließen">
              ${icon('close', 13)}
            </button>
          </div>
        </div>

        <div class="phone-screen-body">
          ${appBody}
        </div>

        <div class="phone-bottom-dock" role="tablist" aria-label="GründerPhone-Apps">
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'home' ? 'active' : ''}" data-action="phone-app" data-app="home" aria-label="Übersicht" title="Übersicht">${icon('home', 16)}</button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'chat' ? 'active' : ''}" data-action="phone-app" data-app="chat" aria-label="FunkChat" title="FunkChat & Kontakte">
            ${icon('chat', 16)}${chatUnread > 0 ? '<span class="mini-dot"></span>' : ''}
          </button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'social' ? 'active' : ''}" data-action="phone-app" data-app="social" aria-label="ClipStrom" title="ClipStrom Reichweite">
            ${icon('megaphone', 16)}${ph.social.pendingSponsor ? '<span class="mini-dot"></span>' : ''}
          </button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'hustle' ? 'active' : ''}" data-action="phone-app" data-app="hustle" aria-label="Online-Aufträge" title="Online-Aufträge">${icon('briefcase', 16)}</button>
          <button type="button" class="phone-dock-icon ${ph.activeApp === 'depot' ? 'active' : ''}" data-action="phone-app" data-app="depot" aria-label="NeoDepot" title="NeoDepot">${icon('trendUp', 16)}</button>
        </div>
      </div>
    </aside>
  `;
}

function renderPhoneHomeApp(g, ph, tierObj, gear, passive, depotSum, weather, mpState = null) {
  const chatBadge =
    (ph.parentChat.unread || 0) +
    ph.friends.reduce((s, f) => s + (f.unread || 0), 0) +
    (ph.pendingChatPrompt ? 1 : 0);
  const socialBadge = ph.social.pendingSponsor ? 1 : 0;

  return `
    <div class="phone-widget-card u-stack-xs">
      <div class="u-between u-text-xs">
        <span>Privatkonto</span>
        <span>${esc(stripEmojis(weather.name))}</span>
      </div>
      <div class="u-text-lg u-fw-800 num">${formatEUR(g.privateLife.savings)}</div>
      <div class="u-between u-text-xs">
        <span>Passiv: <strong>+${formatEUR(passive.total)}/M.</strong></span>
        <span>Depot: <strong>${formatCompactEUR(depotSum)}</strong></span>
      </div>
    </div>

    <div class="phone-apps-grid">
      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="chat">
        <div class="tile-icon">${icon('chat', 18)}${chatBadge > 0 ? `<span class="tile-badge">${chatBadge}</span>` : ''}</div>
        <strong>FunkChat</strong>
        <small>Kontakte</small>
      </button>

      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="social">
        <div class="tile-icon">${icon('megaphone', 18)}${socialBadge > 0 ? `<span class="tile-badge">${socialBadge}</span>` : ''}</div>
        <strong>ClipStrom</strong>
        <small>${formatNumber(ph.social.followers)} Fol.</small>
      </button>

      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="hustle">
        <div class="tile-icon">${icon('briefcase', 18)}</div>
        <strong>Aufträge</strong>
        <small>Handel &amp; Shop</small>
      </button>

      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="depot">
        <div class="tile-icon">${icon('trendUp', 18)}</div>
        <strong>NeoDepot</strong>
        <small>ETF &amp; Aktien</small>
      </button>

      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="shop">
        <div class="tile-icon">${icon('wrench', 18)}</div>
        <strong>Ausstattung</strong>
        <small>${ph.gearOwned.length}/4 aktiv</small>
      </button>

      <button type="button" class="phone-app-tile" data-action="phone-app" data-app="map">
        <div class="tile-icon">${icon('world', 18)}</div>
        <strong>Stadtkarte</strong>
        <small>Orte &amp; Archiv</small>
      </button>
    </div>

    <button type="button" class="phone-btn u-w-full u-mt-2 u-between" data-action="phone-app" data-app="mpchat">
      <span class="u-row-tight">${icon('usersGlobe', 14)}<span>Spieler-Chat &amp; Koop</span></span>
      <span class="txt-muted">${mpState?.user ? esc(mpState.user.displayName) : 'Öffnen'}</span>
    </button>

    <div class="phone-card-lite u-mt-2 u-stack-xs">
      <strong class="u-text-xs">Freie Aktionen (${ph.freeActionsLeft}/${gear.freeActionsMax} übrig)</strong>
      <div class="u-text-xs txt-muted">
        Kurze Nachrichten, Anrufe, Beiträge und Ankäufe verbrauchen keine Monats-AP. Bessere Geräte unter Ausstattung erhöhen dein Kontingent.
      </div>
    </div>
  `;
}

function renderMultiplayerChatApp(mp) {
  if (!mp || !mp.user) {
    return `
      <div class="phone-card-lite u-stack-sm u-text-center">
        <strong class="u-text-sm">Spieler-Chat &amp; Koop</strong>
        <p class="u-text-xs txt-muted u-m-0">Melde dich mit deinem Spielerkonto an, um Nachrichten auszutauschen und gemeinsame Unternehmen zu führen.</p>
        <button type="button" class="phone-btn primary u-w-full" data-action="open-modal" data-modal="multiplayer">Konto öffnen</button>
      </div>
    `;
  }
  const ch = mp.activeChannel || 'global';
  const dmUsers = (mp.users || []).filter((u) => u.username !== mp.user.username);
  const coops = mp.coops || [];
  const msgs = mp.messages || [];
  const makeDm = (other) => `dm:${[mp.user.username, other].sort().join(':')}`;

  return `
    <div class="u-between u-mb-2">
      <strong class="u-text-xs">${esc(mp.user.displayName)}</strong>
      <div class="u-row-tight">
        <button type="button" class="phone-nav-mini" data-action="mp-refresh-chat" aria-label="Chat aktualisieren" title="Aktualisieren">${icon('refresh', 12)}</button>
        <button type="button" class="phone-nav-mini" data-action="open-modal" data-modal="multiplayer">Koop</button>
      </div>
    </div>
    <div class="phone-contact-strip">
      <button type="button" class="phone-contact-pill ${ch === 'global' ? 'active' : ''}" data-action="mp-select-channel" data-channel="global">Alle</button>
      ${coops.map((c) => `<button type="button" class="phone-contact-pill ${ch === `coop:${c.id}` ? 'active' : ''}" data-action="mp-select-channel" data-channel="coop:${esc(c.id)}">${esc(c.name)}</button>`).join('')}
      ${dmUsers.slice(0, 8).map((u) => {
        const dmCh = makeDm(u.username);
        return `<button type="button" class="phone-contact-pill ${ch === dmCh ? 'active' : ''}" data-action="mp-select-channel" data-channel="${esc(dmCh)}">${esc(u.displayName)}</button>`;
      }).join('')}
    </div>
    <div class="phone-chat-log">
      ${
        msgs.length === 0
          ? `<div class="u-text-center u-text-xs txt-muted">Noch keine Nachrichten in diesem Kanal.</div>`
          : msgs
              .map((m) => {
                const mine = m.sender === mp.user.username;
                return `<div class="chat-bubble ${mine ? 'me' : 'them'}">
                  <div class="u-text-xs u-fw-700">${esc(m.senderName)}</div>
                  <div>${esc(m.text)}</div>
                </div>`;
              })
              .join('')
      }
    </div>
    <div class="inline-form u-mt-2">
      <label for="mp-chat-input" class="sr-only">Nachricht eingeben</label>
      <input id="mp-chat-input" class="clean-input" type="text" maxlength="260" placeholder="Nachricht schreiben..." />
      <button type="button" class="phone-btn primary" data-action="mp-send-msg">Senden</button>
    </div>
  `;
}

function renderChatApp(g, ph, isLc, ageYears) {
  const sel = ph.selectedContactId || 'parents';
  const activeFriendMeta = FRIEND_CONTACTS.find((f) => f.id === sel);
  const activeFriendState = ph.friends.find((f) => f.id === sel);

  return `
    ${
      ph.pendingChatPrompt
        ? `
      <div class="phone-alert-box u-stack-xs">
        <strong class="u-text-xs txt-bad">Verdächtige Nachricht: ${esc(stripEmojis(ph.pendingChatPrompt.sender))}</strong>
        <div class="u-text-xs">${esc(stripEmojis(ph.pendingChatPrompt.text))}</div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn primary" data-action="phone-scam" data-choice="report">Melden (+2 Wissen)</button>
          <button type="button" class="phone-btn danger" data-action="phone-scam" data-choice="fall">Überweisen</button>
        </div>
      </div>`
        : ''
    }

    <div class="u-between u-mb-2">
      <span class="u-text-xs txt-muted">Kontakte</span>
      <button type="button" class="phone-nav-mini" data-action="phone-app" data-app="mpchat">Spieler-Chat</button>
    </div>

    <div class="phone-contact-strip">
      <button type="button" class="phone-contact-pill ${sel === 'parents' ? 'active' : ''}" data-action="phone-select-contact" data-id="parents">
        Eltern${ph.parentChat.unread ? ' •' : ''}
      </button>
      ${FRIEND_CONTACTS.map((fc) => {
        const fs = ph.friends.find((x) => x.id === fc.id);
        return `
          <button type="button" class="phone-contact-pill ${sel === fc.id ? 'active' : ''}" data-action="phone-select-contact" data-id="${fc.id}">
            ${esc(fc.name.split(' ')[0])}${fs?.unread ? ' •' : ''}
          </button>`;
      }).join('')}
    </div>

    ${
      sel === 'parents'
        ? `
      <div class="phone-card-lite u-stack-sm">
        <div class="u-between">
          <strong class="u-text-sm">Elternhaus</strong>
          ${isLc ? `<span class="rank-badge">Vertrauen ${g.lifecycle.parents.trust} %</span>` : ''}
        </div>
        <div class="phone-chat-log">
          ${ph.parentChat.messages
            .slice(-5)
            .map((msg) => `<div class="chat-bubble ${msg.from === 'me' ? 'me' : 'them'}">${esc(stripEmojis(msg.text))}</div>`)
            .join('')}
        </div>
        <div class="u-stack-xs">
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="parents" data-type="call" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            Anrufen (0 AP · +Zufriedenheit &amp; Vertrauen)
          </button>
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="parents" data-type="sunday-dinner" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            Sonntagsessen besuchen (0 AP · +Energie &amp; Vertrauen)
          </button>
          ${
            !ph.depot.unlocked
              ? `<button type="button" class="phone-btn primary" data-action="phone-contact-act" data-id="parents" data-type="junior-depot" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
                  Junior-ETF-Depot freischalten (+50 € Startguthaben)
                </button>`
              : ''
          }
        </div>
      </div>`
        : activeFriendMeta && activeFriendState
          ? `
      <div class="phone-card-lite u-stack-sm">
        <div class="u-row">
          <div class="emp-avatar">
            ${renderCharacterAvatar(`friend-${activeFriendMeta.id}`, '', '#e6dac5')}
          </div>
          <div>
            <strong class="u-text-sm">${esc(activeFriendMeta.name)}</strong>
            <div class="u-text-xs txt-muted">Verbundenheit: <strong>${activeFriendState.affinity}/100</strong>${activeFriendState.coFounderJoined ? ' · Mitgründer' : ''}</div>
          </div>
        </div>
        <div class="gw-callout gw-callout--accent u-text-xs">
          ${esc(stripEmojis(activeFriendMeta.networkPerk))}
        </div>

        <div class="phone-chat-log">
          ${activeFriendState.messages
            .slice(-5)
            .map((msg) => `<div class="chat-bubble ${msg.from === 'me' ? 'me' : 'them'}">${esc(stripEmojis(msg.text))}</div>`)
            .join('')}
        </div>

        <div class="u-stack-xs">
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="call" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            Anrufen &amp; austauschen (0 AP · +9 Verbundenheit)
          </button>
          <button type="button" class="phone-btn" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="hangout" ${ph.freeActionsLeft < 1 ? 'disabled' : ''}>
            Treffen in der Stadt (-${isLc && ageYears < 18 ? 15 : 40} € · 0 AP · +14 Verbundenheit)
          </button>
          ${
            !activeFriendState.coFounderJoined
              ? `<button type="button" class="phone-btn primary" data-action="phone-contact-act" data-id="${activeFriendMeta.id}" data-type="recruit-cofounder" ${activeFriendState.affinity < 72 || (isLc && (!g.lifecycle.hasBigCompany || ageYears < 18)) ? 'disabled' : ''}>
                  Als Mitgründer gewinnen (${activeFriendMeta.equityAskPct} % Anteil · ab 72 Verbundenheit)
                </button>`
              : ''
          }
        </div>
      </div>`
          : ''
    }
  `;
}

function renderSocialApp(g, ph, gear, passive) {
  const s = ph.social;
  return `
    <div class="phone-widget-card u-stack-xs">
      <div class="u-between u-text-xs">
        <span>ClipStrom Kanal</span>
        <span>Glaubwürdigkeit ${s.credibility} %</span>
      </div>
      <div class="u-text-lg u-fw-800 num">${formatNumber(s.followers)} Abonnenten</div>
      <div class="u-between u-text-xs">
        <span>Einnahmen: <strong>+${formatEUR(passive.affiliate)}/M.</strong></span>
        <span>Faktor: <strong>${gear.socialMult}x</strong></span>
      </div>
    </div>

    ${
      s.pendingSponsor
        ? `
      <div class="gw-callout gw-callout--warn u-mt-2 u-stack-xs">
        <strong class="u-text-xs">Kooperationsanfrage: ${esc(stripEmojis(s.pendingSponsor.brand))} (+${formatEUR(s.pendingSponsor.payout)})</strong>
        <div class="u-text-xs">${esc(stripEmojis(s.pendingSponsor.desc))}</div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn primary" data-action="phone-sponsor" data-accept="true">Annehmen (+${formatEUR(s.pendingSponsor.payout)})</button>
          <button type="button" class="phone-btn" data-action="phone-sponsor" data-accept="false">Ablehnen (+Glaubwürdigkeit)</button>
        </div>
      </div>`
        : ''
    }

    <div class="u-stack-sm u-mt-2">
      ${SOCIAL_POST_FORMATS.map((fmt) => {
        const disabled = (fmt.apCost > 0 && g.actionsLeft < fmt.apCost) || (fmt.freeSlotCost > 0 && ph.freeActionsLeft < fmt.freeSlotCost);
        return `
          <div class="phone-card-lite u-stack-xs">
            <div class="u-between">
              <strong class="u-text-xs">${esc(stripEmojis(fmt.name))}</strong>
              <span class="rank-badge">${fmt.apCost > 0 ? `${fmt.apCost} AP` : '0 AP'}</span>
            </div>
            <div class="u-text-xs txt-muted">${esc(stripEmojis(fmt.desc))}</div>
            <div class="u-row-tight">
              <button type="button" class="phone-btn" data-action="phone-post" data-id="${fmt.id}" data-promo="false" ${disabled ? 'disabled' : ''}>
                Privat veröffentlichen
              </button>
              <button type="button" class="phone-btn primary" data-action="phone-post" data-id="${fmt.id}" data-promo="true" ${disabled ? 'disabled' : ''}>
                Für Unternehmen werben
              </button>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderHustleApp(g, ph, gear, passive, ageYears) {
  return `
    <div class="phone-widget-card u-stack-xs">
      <div class="u-between u-text-xs">
        <span>Online-Einnahmen</span>
        <span>Ausstattung ${gear.onlineMult}x</span>
      </div>
      <div class="u-text-lg u-fw-800 num">Shop: +${formatEUR(passive.digitalShop)}/Mon.</div>
      <div class="u-text-xs">Bisher verdient: <strong>${formatEUR(ph.hustle.totalOnlineEarned)}</strong></div>
    </div>

    <div class="phone-section-title">An- und Verkauf (0 AP)</div>
    <div class="u-stack-xs">
      ${
        ph.hustle.availableFlips.length === 0
          ? `<div class="phone-card-lite u-text-xs txt-muted">Alle Angebote für diesen Monat sind vergriffen. Nächsten Monat folgen neue Posten.</div>`
          : ph.hustle.availableFlips
              .map((fid) => {
                const d = FLIPPING_DEALS.find((x) => x.id === fid);
                if (!d) return '';
                const estGain = Math.round(d.baseSell * gear.flipMult) - d.buyCost;
                return `
                  <div class="phone-card-lite u-between">
                    <div>
                      <strong class="u-text-xs">${esc(stripEmojis(d.title))}</strong>
                      <div class="u-text-xs txt-good u-fw-700">Einkauf ${d.buyCost} € · Spanne ca. +${estGain} €</div>
                    </div>
                    <button type="button" class="phone-btn primary" data-action="phone-hustle" data-mode="flip" data-id="${d.id}" ${ph.freeActionsLeft < 1 || g.privateLife.savings < d.buyCost ? 'disabled' : ''}>
                      Handeln
                    </button>
                  </div>`;
              })
              .join('')
      }
    </div>

    <div class="phone-section-title">Digitale Auftragsarbeiten</div>
    <div class="u-stack-xs">
      ${FREELANCE_GIGS.map((gig) => {
        const locked = ageYears < gig.minAge;
        const noRes = (gig.apCost > 0 && g.actionsLeft < gig.apCost) || (gig.freeSlotCost > 0 && ph.freeActionsLeft < gig.freeSlotCost);
        const estPay = Math.round(gig.basePay * gear.onlineMult);
        return `
          <div class="phone-card-lite u-between">
            <div>
              <strong class="u-text-xs">${esc(stripEmojis(gig.title))}</strong>
              <div class="u-text-xs txt-muted">ca. +${estPay} € · ${gig.apCost > 0 ? '1 AP' : '0 AP'}</div>
            </div>
            <button type="button" class="phone-btn" data-action="phone-hustle" data-mode="freelance" data-id="${gig.id}" ${locked || noRes ? 'disabled' : ''}>
              ${locked ? `ab ${gig.minAge}` : 'Ausführen'}
            </button>
          </div>`;
      }).join('')}
    </div>

    <div class="phone-section-title">Eigene Digitalprodukte (1 AP)</div>
    <div class="u-stack-xs">
      ${DIGITAL_PRODUCTS.map((prod) => {
        const owned = ph.hustle.digitalProducts.find((p) => p.id === prod.id);
        const cost = owned ? Math.round(prod.buildCost * (1 + owned.level * 0.6)) : prod.buildCost;
        return `
          <div class="phone-card-lite u-stack-xs">
            <div class="u-between">
              <strong class="u-text-xs">${esc(stripEmojis(prod.name))} ${owned ? `(Stufe ${owned.level})` : ''}</strong>
              <span class="u-text-xs u-fw-700 txt-good">+${owned ? Math.round(owned.monthlyIncome * gear.onlineMult) : Math.round(prod.baseMonthlyPassive * gear.onlineMult)} €/M.</span>
            </div>
            <button type="button" class="phone-btn primary u-w-full" data-action="phone-hustle" data-mode="digital-product" data-id="${prod.id}" ${g.actionsLeft < 1 || g.privateLife.savings < cost ? 'disabled' : ''}>
              ${owned ? `Ausbauen (-${cost} € · 1 AP)` : `Veröffentlichen (-${cost} € · 1 AP)`}
            </button>
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderShopApp(g, ph, ageYears) {
  return `
    <div class="phone-section-title u-mt-0">Geräte-Stufen</div>
    <div class="u-stack-xs">
      ${PHONE_TIERS.map((t) => {
        const owned = ph.tier >= t.tier;
        const locked = ageYears < t.minAge;
        return `
          <div class="phone-card-lite u-stack-xs">
            <div class="u-between">
              <strong class="u-text-xs">${esc(stripEmojis(t.name))}</strong>
              <span class="rank-badge">${owned ? 'Aktiv' : `${t.price} €`}</span>
            </div>
            <div class="u-text-xs txt-muted">${esc(stripEmojis(t.desc))}</div>
            ${
              !owned
                ? `<button type="button" class="phone-btn primary u-w-full" data-action="phone-buy" data-kind="phone" data-id="${t.tier}" ${locked || g.privateLife.savings < t.price ? 'disabled' : ''}>
                    ${locked ? `Erst ab ${t.minAge} Jahren` : `Erwerben (-${formatEUR(t.price)})`}
                  </button>`
                : ''
            }
          </div>`;
      }).join('')}
    </div>

    <div class="phone-section-title">Studio- &amp; Arbeitsplatz-Ausstattung</div>
    <div class="u-stack-xs">
      ${GEAR_SHOP_ITEMS.map((it) => {
        const owned = ph.gearOwned.includes(it.id);
        return `
          <div class="phone-card-lite u-stack-xs">
            <div class="u-between">
              <strong class="u-text-xs">${esc(stripEmojis(it.name))}</strong>
              <span class="rank-badge">${owned ? 'Vorhanden' : `${it.price} €`}</span>
            </div>
            <div class="u-text-xs txt-muted">${esc(stripEmojis(it.desc))}</div>
            ${
              !owned
                ? `<button type="button" class="phone-btn primary u-w-full" data-action="phone-buy" data-kind="gear" data-id="${it.id}" ${g.privateLife.savings < it.price ? 'disabled' : ''}>
                    Anschaffen (-${formatEUR(it.price)})
                  </button>`
                : ''
            }
          </div>`;
      }).join('')}
    </div>
  `;
}

function renderDepotApp(g, ph, depotSum, weather, ageYears) {
  const d = ph.depot;
  if (!d.unlocked) {
    return `
      <div class="phone-card-lite u-stack-sm u-text-center">
        <strong class="u-text-sm">Junior-Depot noch gesperrt</strong>
        <p class="u-text-xs txt-muted u-m-0">
          Unter 18 Jahren ist die Zustimmung der Eltern nötig. Öffne FunkChat und bitte deine Eltern um Freigabe (ab 60 % Vertrauen inkl. 50 € Startguthaben).
        </p>
        <button type="button" class="phone-btn primary u-w-full" data-action="phone-app" data-app="chat">Zu FunkChat wechseln</button>
      </div>
    `;
  }

  const etfProfit = d.etfValue - d.etfInvested;
  const protectedPension = Math.round(g.privateLife?.deep?.etfBalance || 0);
  return `
    <div class="phone-widget-card u-stack-xs">
      <div class="u-between u-text-xs">
        <span>Liquides NeoDepot</span>
        <span>${esc(stripEmojis(weather.short))}</span>
      </div>
      <div class="u-text-lg u-fw-800 num">${formatEUR(depotSum)}</div>
      <div class="u-text-xs">
        Vormonat: <strong>${d.lastMonthReturnEur >= 0 ? '+' : ''}${formatEUR(d.lastMonthReturnEur)}</strong>
      </div>
      ${protectedPension > 0 ? `<div class="u-text-xs txt-good">Geschützte Altersvorsorge: <strong>${formatEUR(protectedPension)}</strong></div>` : ''}
    </div>

    <div class="phone-card-lite u-mt-2 u-stack-xs">
      <strong class="u-text-xs">Monatlicher Welt-ETF-Sparplan</strong>
      <div class="u-row-tight">
        ${[0, 25, 100, 300, 800]
          .map(
            (amt) => `
          <button type="button" class="phone-btn ${d.etfMonthlySavingsPlan === amt ? 'primary' : ''}" data-action="phone-depot" data-type="set-sparplan" data-asset="etf" data-amt="${amt}">
            ${amt === 0 ? 'Aus' : `${amt} €/M.`}
          </button>`
          )
          .join('')}
      </div>
    </div>

    <div class="u-stack-xs u-mt-2">
      <div class="phone-card-lite u-stack-xs">
        <div class="u-between u-text-xs">
          <strong>Welt-ETF (Basis)</strong>
          <strong class="num">${formatEUR(d.etfValue)} <span class="${etfProfit >= 0 ? 'txt-good' : 'txt-bad'}">(${etfProfit >= 0 ? '+' : ''}${formatEUR(etfProfit)})</span></strong>
        </div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn primary" data-action="phone-depot" data-type="invest" data-asset="etf" data-amt="200" ${g.privateLife.savings < 200 ? 'disabled' : ''}>+200 €</button>
          <button type="button" class="phone-btn primary" data-action="phone-depot" data-type="invest" data-asset="etf" data-amt="1000" ${g.privateLife.savings < 1000 ? 'disabled' : ''}>+1.000 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="etf" data-amt="500" ${d.etfValue <= 0 ? 'disabled' : ''}>Auszahlen</button>
        </div>
      </div>

      <div class="phone-card-lite u-stack-xs">
        <div class="u-between u-text-xs">
          <strong>Tagesgeld-Reserve</strong>
          <strong class="num">${formatEUR(d.tagesgeld)}</strong>
        </div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="tagesgeld" data-amt="500" ${g.privateLife.savings < 500 ? 'disabled' : ''}>+500 € anlegen</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="tagesgeld" data-amt="0" ${d.tagesgeld <= 0 ? 'disabled' : ''}>Abheben</button>
        </div>
      </div>

      <div class="phone-card-lite u-stack-xs">
        <div class="u-between u-text-xs">
          <strong>Einzelaktien</strong>
          <strong class="num">${formatEUR(d.stocksValue)}</strong>
        </div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="stocks" data-amt="300" ${g.privateLife.savings < 300 ? 'disabled' : ''}>+300 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="invest" data-asset="stocks" data-amt="1500" ${g.privateLife.savings < 1500 ? 'disabled' : ''}>+1.500 €</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="stocks" data-amt="0" ${d.stocksValue <= 0 ? 'disabled' : ''}>Verkaufen</button>
        </div>
      </div>

      <div class="phone-card-lite u-stack-xs">
        <div class="u-between u-text-xs">
          <strong>Krypto-Werte (Spekulativ)</strong>
          <strong class="num">${formatEUR(d.coinsValue)}</strong>
        </div>
        <div class="u-row-tight">
          <button type="button" class="phone-btn danger" data-action="phone-depot" data-type="invest" data-asset="coins" data-amt="150" ${ageYears < 18 || g.privateLife.savings < 150 ? 'disabled' : ''}>${ageYears < 18 ? 'Ab 18 J.' : '+150 € einsetzen'}</button>
          <button type="button" class="phone-btn" data-action="phone-depot" data-type="withdraw" data-asset="coins" data-amt="0" ${d.coinsValue <= 0 ? 'disabled' : ''}>Verkaufen</button>
        </div>
      </div>
    </div>
  `;
}

function renderKiezMapApp(g, m, ph, weather, isLc) {
  const hasBigCo = !isLc || g.lifecycle.hasBigCompany;
  return `
    <div class="phone-kiez-map">
      <img src="./assets/scene_kontor_city.svg" alt="Stadtkarte" width="320" height="176" class="phone-kiez-img" loading="lazy" />
      ${
        isLc
          ? `<button type="button" class="kiez-pin" style="top:34%;left:18%;" data-action="open-view" data-view="${g.lifecycle.school.inSchool ? 'school' : 'education'}">
              ${g.lifecycle.school.inSchool ? 'Schule' : 'Campus'}
            </button>`
          : ''
      }
      <button type="button" class="kiez-pin" style="top:70%;left:36%;" data-action="open-view" data-view="privatelife">
        Zuhause
      </button>
      ${
        hasBigCo
          ? `<button type="button" class="kiez-pin" style="top:20%;left:48%;" data-action="open-view" data-view="tower">
              Zentrale
            </button>`
          : ''
      }
      ${
        hasBigCo && (g.isRealEstateStartup || m.pf.buildingCount > 0 || g.realEstate.devProjects.length > 0)
          ? `<button type="button" class="kiez-pin" style="top:24%;left:68%;" data-action="open-immo-hub">
              ${m.pf.buildingCount} Immobilien
            </button>`
          : ''
      }
    </div>

    <div class="phone-card-lite u-mt-2">
      <strong class="u-text-xs">${esc(stripEmojis(weather.name))} (noch ${ph.marketWeather.monthsLeft} M.)</strong>
      <div class="u-text-xs txt-muted">${esc(stripEmojis(weather.desc))}</div>
    </div>

    <div class="phone-section-title">Chronik-Einträge (${ph.memories.length})</div>
    <div class="u-stack-xs">
      ${
        ph.memories.length === 0
          ? `<div class="phone-card-lite u-text-xs txt-muted">Noch keine Einträge vorhanden.</div>`
          : ph.memories
              .slice(0, 8)
              .map(
                (mem) => `
              <div class="phone-polaroid-row">
                <div class="u-text-xs">
                  <strong>${esc(stripEmojis(mem.caption))}</strong>
                  <div class="txt-muted">${esc(mem.age || `Monat ${mem.month}`)}</div>
                </div>
              </div>`
              )
              .join('')
      }
    </div>
  `;
}
