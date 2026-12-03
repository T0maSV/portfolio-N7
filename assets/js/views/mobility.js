/**
 * TAB 4 — MOBILITY
 * Three international mobility projects: destination & period, reasons, fit with my employer.
 */
import { t, formatNumber } from '../core/i18n.js';
import { mobility } from '../../data/mobility.js';
import { profile } from '../../data/profile.js';
import { esc, L, draft, sectionHead, bullets, readout } from '../ui/common.js';
import { worldMap } from '../ui/world-map.js';

/** Great-circle distance (km) — haversine */
function distanceKm(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

const coord = (v, pos, neg) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? pos : neg}`;

function card(m, i) {
  const km = distanceKm(profile.base, m);
  return `
  <article class="card mob-card" id="mob-${esc(m.id)}" data-mob="${esc(m.id)}" data-reveal>
    <div class="mob-id">
      <p class="mono">${esc(t('mobility.project'))} 0${i + 1} ${draft(m)}</p>
      <div>
        <h2 class="mob-city">${esc(m.city)}</h2>
        <p class="mob-country">${L(m.country)}</p>
      </div>
      <dl class="readouts">
        ${readout(t('mobility.coords'), `<span class="num">${esc(coord(m.lat, 'N', 'S'))} · ${esc(coord(m.lon, 'E', 'W'))}</span>`)}
        ${readout(t('mobility.distance'), `<span class="num">Δ ${esc(formatNumber(km))} km</span>`)}
        ${readout(t('mobility.period'), L(m.period))}
        ${readout(t('mobility.host'), esc(m.host))}
      </dl>
      <span class="status is-${esc(m.feasibility)}">${esc(t(`mobility.feasibility.${m.feasibility}`))}</span>
    </div>
    <div class="mob-body">
      <section><p class="mono">${esc(t('mobility.type'))}</p><p style="color:var(--text)">${L(m.type)}</p></section>
      <section><p class="mono">${esc(t('mobility.reasons'))}</p>${bullets(m.reasons)}</section>
      <section><p class="mono">${esc(t('mobility.fit'))}</p><p>${L(m.fit)}</p></section>
    </div>
  </article>`;
}

/** Planisphere: home site + the three destinations, each one a lit cell joined by a radio link */
function map() {
  const p = mobility.projects;
  return worldMap({
    home: { name: profile.base.city, lat: profile.base.lat, lon: profile.base.lon },
    sites: p.map((m, i) => ({ id: m.id, n: `0${i + 1}`, name: m.city, lat: m.lat, lon: m.lon, labelAt: m.mapLabel })),
    label: t('mobility.mapLabel'),
    caption: t('mobility.mapCaption', { n: p.length, semester: mobility.semester }),
    alt: t('mobility.mapAlt', { cities: p.map((m) => m.city).join(', '), home: profile.base.city }),
    legend: { home: t('mobility.mapHome'), site: t('mobility.mapSite'), link: t('mobility.mapLink') },
  });
}

export default {
  mount(root) {
    const cards = [...root.querySelectorAll('.mob-card')];
    const light = (id) =>
      root.querySelectorAll('.wm-site, .wm-cell').forEach((el) => el.classList.toggle('is-lit', el.dataset.mob === id));

    // A destination on the map scrolls to its project and flashes it
    const onMap = (e) => {
      const site = e.target.closest('.wm-site');
      if (!site) return;
      const card = root.querySelector(`#mob-${CSS.escape(site.dataset.mob)}`);
      if (!card) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      card.classList.remove('is-target');
      void card.offsetWidth; // restart the flash
      card.classList.add('is-target');
    };
    // Hovering a destination or its project lights both
    const onOver = (e) => light(e.target.closest?.('[data-mob]')?.dataset.mob || null);

    root.addEventListener('click', onMap);
    root.addEventListener('pointerover', onOver);
    root.addEventListener('focusin', onOver);
    cards.forEach((c) => c.addEventListener('animationend', () => c.classList.remove('is-target')));
    return () => {
      root.removeEventListener('click', onMap);
      root.removeEventListener('pointerover', onOver);
      root.removeEventListener('focusin', onOver);
    };
  },

  render() {
    return `
    ${sectionHead({ id: 'mobility', title: esc(t('mobility.title')), lede: esc(t('mobility.lede')) })}

    <div class="card frame requirement" data-reveal>
      <span class="mono">${esc(t('mobility.requirementKicker'))}</span>
      <strong>${esc(t('mobility.requirement', { weeks: mobility.weeks, semester: mobility.semester }))}</strong>
      <span class="muted">${esc(t('mobility.origin', { city: profile.base.city }))}</span>
    </div>

    <div style="margin-top:20px" data-reveal>${map()}</div>

    <div class="mobility-list" style="margin-top:20px">${mobility.projects.map(card).join('')}</div>`;
  },
};
