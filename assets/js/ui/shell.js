/**
 * SHELL — persistent UI around the sections: brand, anchor navigation
 * (with its sliding indicator), language & theme controls, footer.
 */
import { t, loc, getLang, formatDate } from '../core/i18n.js';
import { getTheme } from '../core/theme.js';
import { SECTIONS, hrefOf } from '../config/sections.js';
import { profile, initials } from '../../data/profile.js';
import { icon } from './icons.js';
import { esc, nameHtml } from './common.js';

const $ = (sel) => document.querySelector(sel);

/** Initials inside a pointy-top hexagon (a radio cell) */
export const hexMark = () => `
  <svg class="brand-mark" viewBox="0 0 26 28" aria-hidden="true">
    <polygon class="hex" points="13,1 24.3,7.5 24.3,20.5 13,27 1.7,20.5 1.7,7.5"/>
    <text x="13" y="17.4" text-anchor="middle">${esc(initials())}</text>
  </svg>`;

export function renderBrand() {
  $('#brand').innerHTML = `${hexMark()}<span class="brand-name">${nameHtml()}</span>`;
  $('#brand').setAttribute('aria-label', t('nav.welcome'));
}

export function renderNav() {
  $('#nav-list').innerHTML = SECTIONS.map(
    (s) => `<li><a href="${hrefOf(s.id)}" data-section="${s.id}">${esc(t(`nav.${s.id}`))}</a></li>`,
  ).join('');
  $('#tabbar-list').innerHTML = SECTIONS.map(
    (s) => `<li><a href="${hrefOf(s.id)}" data-section="${s.id}" aria-label="${esc(t(`nav.${s.id}`))}">${icon(s.icon)}<span>${esc(t(`navShort.${s.id}`))}</span></a></li>`,
  ).join('');
}

let activeId = null;

/** Highlight the tab of the section in view and slide the indicator under it */
export function setActiveSection(id) {
  activeId = id;
  document.querySelectorAll('[data-section]').forEach((a) => {
    if (a.dataset.section === id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  moveIndicator();
}

export function moveIndicator() {
  const bar = $('#nav-indicator');
  const link = activeId && $(`#nav-list a[data-section="${activeId}"]`);
  if (!bar) return;
  if (!link || !link.offsetParent) {
    bar.style.opacity = '0';
    return;
  }
  const nav = link.closest('.tabs').getBoundingClientRect();
  const r = link.getBoundingClientRect();
  bar.style.width = `${r.width - 24}px`;
  bar.style.transform = `translateX(${r.left - nav.left + 12}px)`;
  bar.style.opacity = '1';
}

export function syncControls() {
  const lang = getLang();
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  const btn = $('#theme-toggle');
  const dark = getTheme() === 'dark';
  btn.innerHTML = icon(dark ? 'sun' : 'moon');
  btn.setAttribute('aria-label', t(dark ? 'a11y.toLight' : 'a11y.toDark'));
  btn.title = t(dark ? 'a11y.toLight' : 'a11y.toDark');
}

export function renderFooter() {
  const l = profile.links;
  const links = [
    l.linkedin && `<li><a href="${esc(loc(l.linkedin))}" target="_blank" rel="noopener noreferrer">${icon('linkedin')}LinkedIn</a></li>`,
    l.github && `<li><a href="${esc(l.github)}" target="_blank" rel="noopener noreferrer">${icon('github')}GitHub</a></li>`,
    l.email && `<li><a href="mailto:${esc(l.email)}">${icon('mail')}${esc(t('footer.email'))}</a></li>`,
  ].filter(Boolean);

  $('#footer').innerHTML = `
  <div class="footer-inner">
    <div class="footer-id">
      ${hexMark()}
      <div>
        <p>${nameHtml()}</p>
        <p class="muted">${esc(profile.school.name)} · ${esc(profile.company.name)} ${esc(profile.company.entity)}</p>
      </div>
    </div>
    <ul class="footer-links">${links.join('')}</ul>
    <div class="footer-telemetry">
      <span class="mono">${esc(t('footer.localTime'))} · <span class="num" data-tick="clock"></span></span>
      <span class="mono">${esc(t('footer.updated'))} · ${esc(formatDate(profile.lastUpdated, { day: 'numeric', month: 'short', year: 'numeric' }))}</span>
      <span class="mono">${esc(t('footer.privacy'))}</span>
    </div>
  </div>`;
}
