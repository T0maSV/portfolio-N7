/**
 * TAB 6 — CIVIC ENGAGEMENT
 * What I took part in, most recent first. The section grows over the three years of the degree.
 * The hours count comes last, on purpose: the engagements matter more than the target
 * (40 h over the degree). The gauge is a row of "shift lights": one LED per hour.
 */
import { t, formatDate } from '../core/i18n.js';
import { civic } from '../../data/civic.js';
import { esc, L, draft, sectionHead, blockHead } from '../ui/common.js';

function totals() {
  const sum = (status) => civic.engagements.filter((e) => e.status === status).reduce((n, e) => n + (e.hours || 0), 0);
  return { done: sum('completed'), planned: sum('planned') };
}

function gauge() {
  const { done, planned } = totals();
  const target = civic.target;
  const leds = Array.from({ length: target }, (_, i) => {
    const cls = i < done ? 'is-done' : i < done + planned ? 'is-planned' : '';
    return `<span class="led ${cls}"></span>`;
  }).join('');
  const summary = t(planned ? 'civic.summary' : 'civic.summaryDone', { done, planned, target });
  return `
  <section class="card gauge" data-reveal>
    <div class="gauge-top">
      <p class="mono">${esc(t('civic.gaugeKicker'))}</p>
      <p class="gauge-value"><span class="num" style="font-family:inherit">${done}</span><small> h</small></p>
    </div>
    <div class="leds" role="img" aria-label="${esc(summary)}">${leds}</div>
    <p class="muted">${esc(summary)}</p>
  </section>`;
}

function figure(ph) {
  if (!ph) return '';
  return `
    <figure class="eng-photo">
      <img src="${esc(ph.src)}" alt="${L(ph.alt)}" loading="lazy">
      ${ph.credit ? `<figcaption class="mono">${L(ph.credit)}</figcaption>` : ''}
    </figure>`;
}

function item(e) {
  const when = /^\d{4}-\d{2}-\d{2}$/.test(e.date)
    ? formatDate(e.date, { day: 'numeric', month: 'long', year: 'numeric' })
    : formatDate(e.date, { month: 'long', year: 'numeric' });
  return `
  <article class="card engagement${e.photo ? ' has-photo' : ''}" data-reveal>
    ${figure(e.photo)}
    <div class="eng-body">
      <p class="eng-meta mono">
        <span>${esc(when)}${e.time ? ` · ${esc(e.time)}` : ''}</span>
        <span class="eng-hours">${esc(e.hours)} h</span>
      </p>
      <h3>${L(e.title)} ${draft(e)}</h3>
      <p class="eng-org">${L(e.organisation)}</p>
      <p>${L(e.text)}</p>
    </div>
  </article>`;
}

export default {
  render() {
    return `
    ${sectionHead({ id: 'civic', title: esc(t('civic.title')), lede: esc(t('civic.lede')) })}
    <section data-reveal>
      ${blockHead({ kicker: t('civic.listKicker'), desc: esc(t('civic.module')) })}
      <div class="grid" style="gap:16px">${civic.engagements.map(item).join('')}</div>
    </section>
    ${gauge()}`;
  },
};
