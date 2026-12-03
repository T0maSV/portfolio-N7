/**
 * TAB 5 — PASSIONS
 * Sport, arts, associations, personal projects — and what each says about me.
 */
import { t } from '../core/i18n.js';
import { passions } from '../../data/passions.js';
import { esc, L, draft, sectionHead } from '../ui/common.js';

/** One photo, or several side by side (`photo` may be a path or a list of { src, alt }) */
function photos(p) {
  const list = [].concat(p.photo || []).map((ph) => (typeof ph === 'string' ? { src: ph, alt: p.title } : ph));
  if (!list.length) return '';
  const img = (ph) => `<img src="${esc(ph.src)}" alt="${L(ph.alt)}" loading="lazy">`;
  return `<div class="photo${list.length > 1 ? ' is-split' : ''}">${list.map(img).join('')}</div>`;
}

function card(p, i) {
  return `
  <article class="card passion" data-reveal>
    ${photos(p)}
    <p class="readout"><span class="mono">${L(p.readout.label)} · ${L(p.readout.value)}</span><span class="num">0${i + 1}</span></p>
    <h3>${L(p.title)} ${draft(p)}</h3>
    <p>${L(p.text)}</p>
    <p class="says"><span class="mono">${esc(t('passions.says'))}</span>${L(p.says)}</p>
  </article>`;
}

export default {
  render() {
    return `
    ${sectionHead({ id: 'passions', title: esc(t('passions.title')), lede: esc(t('passions.lede')) })}
    <div class="grid cols-3">${passions.map(card).join('')}</div>`;
  },
};
