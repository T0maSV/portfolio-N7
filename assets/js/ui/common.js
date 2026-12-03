/**
 * COMMON — small rendering helpers shared by every view.
 * Views return HTML strings; everything coming from data is escaped here.
 */
import { t, loc, formatDate } from '../core/i18n.js';
import { icon } from './icons.js';
import { sectorOf, hrefOf } from '../config/sections.js';
import { profile } from '../../data/profile.js';

/** Escape text for safe HTML insertion */
export const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Localise + escape a content field */
export const L = (field) => esc(loc(field));

/**
 * Draft badges are shown only on a local preview (or with ?drafts in the URL)
 * so you can see at a glance what still needs to be rewritten in your own words.
 * They are never shown to visitors of the published site.
 */
export const SHOW_DRAFTS =
  ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname) ||
  new URLSearchParams(location.search).has('drafts');

/** Items to show: a `placeholder` (project, interview… still to fill in) only appears on a local preview */
export const shown = (list) => list.filter((x) => SHOW_DRAFTS || !x.placeholder);
export const shownProjects = shown;

export const draft = (item) =>
  item && item.draft && SHOW_DRAFTS
    ? `<span class="draft-badge" title="${esc(t('common.draftHint'))}">${esc(t('common.draft'))}</span>`
    : '';

/** "Thomas <span class=last>VIALON</span>" — the last name is set in capitals */
export const nameHtml = () =>
  `${esc(profile.firstName)}${profile.lastName ? ` <span class="last">${esc(profile.lastName)}</span>` : ''}`;

/** Header at the top of every section (one <h2> per tab; the page <h1> is in Welcome) */
export function sectionHead({ id, title, lede, extra = '' }) {
  return `
  <header class="section-head" data-reveal>
    <p class="eyebrow"><span class="idx"><span class="hex-dot" aria-hidden="true"></span>${sectorOf(id)}</span><span class="sep"></span><span>${esc(t(`nav.${id}`))}</span></p>
    <h2 class="display" id="${id}-title" tabindex="-1">${title}</h2>
    ${lede ? `<p class="lede">${lede}</p>` : ''}
    ${extra}
  </header>`;
}

/** Heading of a block inside a section */
export function blockHead({ kicker, title, desc, index }) {
  return `
  <header class="block-head">
    <p class="eyebrow">${index ? `<span class="idx">${esc(index)}</span><span class="sep"></span>` : ''}<span>${esc(kicker)}</span></p>
    ${title ? `<h3>${title}</h3>` : ''}
    ${desc ? `<p class="desc">${desc}</p>` : ''}
  </header>`;
}

const isExternal = (href) => /^https?:\/\//i.test(href);

/**
 * Button-like link. If `href` is empty, a disabled button is rendered instead
 * of a dead link (evaluators open every link).
 */
export function linkButton({ href, label, iconName, variant = 'secondary', download = false }) {
  const ic = iconName ? icon(iconName) : '';
  if (!href) {
    return `<span class="btn btn-${variant}" aria-disabled="true" title="${esc(t('common.soonHint'))}">${ic}<span>${esc(label)}</span><span class="btn-note">${esc(t('common.soon'))}</span></span>`;
  }
  const ext = isExternal(href);
  const attrs = [
    `href="${esc(href)}"`,
    ext ? 'target="_blank" rel="noopener noreferrer"' : '',
    download && !ext ? 'download' : '',
  ].join(' ');
  const sr = ext ? `<span class="visually-hidden"> (${esc(t('common.newTab'))})</span>` : '';
  return `<a class="btn btn-${variant}" ${attrs}>${ic}<span>${esc(label)}</span>${sr}</a>`;
}

/** External text link with arrow */
export function extLink(href, label) {
  if (!href) return '';
  return `<a class="link-arrow" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon('external')}<span class="visually-hidden"> (${esc(t('common.newTab'))})</span></a>`;
}

export const chips = (list = [], mono = false) =>
  list.length ? `<ul class="chips">${list.map((x) => `<li class="chip${mono ? ' is-mono' : ''}">${L(x)}</li>`).join('')}</ul>` : '';

/**
 * Bullet list. Items are strings, or { title, items: [...] } for a titled
 * group with its own sub-bullets (e.g. a mission and its tasks).
 */
export function bullets(field) {
  const arr = Array.isArray(field) ? field : loc(field);
  if (!Array.isArray(arr) || !arr.length) return '';
  const item = (x) =>
    typeof x === 'string'
      ? `<li>${esc(x)}</li>`
      : `<li><strong>${esc(x.title)}</strong>${x.text ? esc(x.text) : ''}${x.items ? bullets(x.items) : ''}</li>`;
  return `<ul class="bullets">${arr.map(item).join('')}</ul>`;
}

/** { start:'2026-09', end:null } → "Sep 2026 — Present" */
export function formatPeriod(period) {
  if (!period) return '';
  if (typeof period === 'string' || period.en) return L(period);
  const start = formatDate(period.start);
  const end = period.end ? formatDate(period.end) : t('common.present');
  return esc(`${start} — ${end}`);
}

/** Small "mono label + value" pair for <dl> */
export const readout = (label, value) =>
  value ? `<div><dt class="mono">${esc(label)}</dt><dd>${value}</dd></div>` : '';

/** "Not found" block (unknown project id in the URL) */
export function notFoundBlock() {
  return `
  <section class="not-found">
    <p class="mono">${esc(t('notFound.code'))}</p>
    <h2 class="display" id="sheet-title" tabindex="-1">${esc(t('notFound.title'))}</h2>
    <p>${esc(t('notFound.text'))}</p>
    <a class="btn btn-primary" href="${hrefOf('projects')}">${icon('arrowLeft')}<span>${esc(t('notFound.cta'))}</span></a>
  </section>`;
}

/**
 * Official logo (`{ src, crop? }` from data/profile.js `logos`). Falls back to the name as
 * text when there is no file, or when the file fails to load.
 */
export function logoImg(logo, name) {
  const word = `<span class="wordmark">${esc(name)}</span>`;
  if (!logo?.src) return word;
  const crop = logo.crop ? ` is-cropped" style="--logo-ratio:${esc(logo.crop)}` : '';
  return `<img class="logo${crop}" src="${esc(logo.src)}" alt="${esc(t('common.logoAlt', { name }))}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="wordmark" hidden>${esc(name)}</span>`;
}

/** 48.9333 → "48.9333° N" */
export const fmtCoord = (v, pos, neg) => `${Math.abs(v).toFixed(4)}° ${v >= 0 ? pos : neg}`;
export const fmtPlace = (p) => `${fmtCoord(p.lat, 'N', 'S')} · ${fmtCoord(p.lon, 'E', 'W')}`;

/** An image that follows the theme: `src` is a path, or { light, dark } (alt likewise). CSS hides the other one. */
export function themedImg(src, alt, cls = '', attrs = '') {
  const one = (path, a, theme = '') =>
    `<img class="${cls}${theme ? ` only-${theme}` : ''}" src="${esc(path)}" alt="${a ? L(a) : ''}" ${attrs}>`;
  if (typeof src === 'string') return one(src, alt);
  return one(src.light, alt?.light, 'light') + one(src.dark, alt?.dark, 'dark');
}
