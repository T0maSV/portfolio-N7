/**
 * SECTION 2 — PROJECTS (list)
 * Company and academic projects (the specialty is on the Career page, with ENSEEIHT).
 * Each card opens its case study (#projects/<id>). Kept minimal: no filters
 * while there are only a few projects.
 */
import { t } from '../core/i18n.js';
import { projects } from '../../data/projects.js';
import { hrefOf } from '../config/sections.js';
import { icon } from '../ui/icons.js';
import { esc, L, draft, sectionHead, chips, formatPeriod, shownProjects, themedImg } from '../ui/common.js';

function card(p) {
  return `
  <a class="card is-link project-card" href="${hrefOf('projects', p.id)}">
    ${p.cover ? themedImg(p.cover, null, 'cover', 'loading="lazy"') : ''}
    <div class="card-top" style="margin-bottom:0">
      <span class="mono">${esc(t(`projects.origin.${p.origin}`))} · ${formatPeriod(p.period)}</span>
      <span>${draft(p)} ${p.confidential ? `<span class="mono" title="${esc(t('projects.confidentialShort'))}">${icon('lock')}</span>` : ''}</span>
    </div>
    <h3>${L(p.title)}</h3>
    <p>${L(p.summary)}</p>
    ${chips(p.tools.slice(0, 4), true)}
    <span class="link-arrow">${esc(t('projects.readCase'))}${icon('arrowRight')}</span>
  </a>`;
}

export default {
  render() {
    return `
    ${sectionHead({ id: 'projects', title: esc(t('projects.title')), lede: esc(t('projects.lede')) })}

    <div class="grid cols-2" data-reveal>${shownProjects(projects).map(card).join('')}</div>`;
  },
};
