/**
 * PROJECT CASE STUDY — rendered in a dialog over the page (#projects/<id>).
 *
 * A project with an `abstract` is laid out like a short report (Class 4 method):
 * abstract · 1 Introduction (context, problem, objectives) · 2 Design choices ·
 * 3 Results · 4 Conclusion & perspectives · numbered figures · references [N].
 * Otherwise: context → my role → approach → results → lessons.
 */
import { t, loc } from '../core/i18n.js';
import { projects as allProjects } from '../../data/projects.js';
import { hrefOf } from '../config/sections.js';
import { icon } from '../ui/icons.js';
import { esc, L, draft, chips, bullets, formatPeriod, readout, notFoundBlock, extLink, shownProjects, themedImg } from '../ui/common.js';

const projects = shownProjects(allProjects);

const find = (id) => projects.find((p) => p.id === id);

/** Credit line of a cover: one, or one per theme */
const credit = (c) => {
  if (!c) return '';
  const line = (x, theme = '') => `<figcaption class="mono${theme ? ` only-${theme}` : ''}">${extLink(x.href, x.text)}</figcaption>`;
  return c.href ? line(c) : line(c.light, 'light') + line(c.dark, 'dark');
};

const closeBtn = () =>
  `<button type="button" class="icon-btn" data-close aria-label="${esc(t('projects.close'))}" title="${esc(t('projects.close'))}">${icon('close')}</button>`;

function pager(index) {
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const link = (p, dir) =>
    p
      ? `<a href="${hrefOf('projects', p.id)}"><span class="mono">${esc(t(`projects.${dir}`))}</span><span>${L(p.title)}</span></a>`
      : '<span></span>';
  return `<nav class="pager" aria-label="${esc(t('projects.pagerLabel'))}">${link(prev, 'prev')}${link(next, 'next')}</nav>`;
}

/** One numbered figure: "Fig. N — caption" (a diagram is shown full width on a white sheet) */
function figure(f, n) {
  const cap = L(f.caption);
  return `
  <figure class="fig${f.diagram ? ' is-diagram' : ''}">
    <a href="${esc(f.src)}" target="_blank" rel="noopener"><img src="${esc(f.src)}" alt="${cap}" loading="lazy"></a>
    <figcaption><span class="mono">${esc(t('projects.fig'))} ${n}</span> ${cap}</figcaption>
  </figure>`;
}

/** Report layout (Class 4) */
function report(p) {
  const figs = (p.figures || []).map((f, i) => ({ ...f, n: i + 1 }));
  const diagrams = figs.filter((f) => f.diagram);
  const photos = figs.filter((f) => !f.diagram);
  const para = (f) => (f && loc(f) ? `<p>${L(f)}</p>` : '');
  const head = (n, key) => `<h3><span class="sec-num mono">${n}</span>${esc(t(`projects.${key}`))}</h3>`;
  const refs = (p.links || [])
    .map((l, i) => `<li><span class="mono">[${i + 1}]</span>${extLink(l.href, loc(l.label))}</li>`)
    .join('');
  return {
    article: `
      <section class="abstract">
        <p class="mono">${esc(t('projects.abstract'))}</p>
        ${para(p.abstract)}
      </section>
      <section>
        ${head(1, 'introduction')}
        ${para(p.context)}
        ${p.problem ? `<div class="problem"><p class="mono">${esc(t('projects.problem'))}</p><p>${L(p.problem)}</p></div>` : ''}
        ${p.objectives ? `<h4>${esc(t('projects.objectives'))}</h4>${bullets(p.objectives)}` : ''}
        ${p.role ? `<h4>${esc(t('projects.role'))}</h4>${para(p.role)}` : ''}
      </section>
      <section>
        ${head(2, 'development')}
        ${diagrams.map((f) => figure(f, f.n)).join('')}
        ${bullets(p.approach)}
      </section>
      <section>${head(3, 'results')}${bullets(p.results)}</section>
      <section>
        ${head(4, 'conclusion')}
        ${para(p.conclusion)}
        ${p.perspectives ? `<h4>${esc(t('projects.perspectives'))}</h4>${bullets(p.perspectives)}` : ''}
      </section>
      ${p.lessons ? `<section><h3>${esc(t('projects.lessons'))}</h3>${para(p.lessons)}</section>` : ''}
      ${refs ? `<section><h3>${esc(t('projects.references'))}</h3><ol class="refs">${refs}</ol></section>` : ''}`,
    after: photos.length
      ? `<section><p class="mono" style="margin-bottom:14px">${esc(t('projects.figures'))}</p><div class="gallery">${photos.map((f) => figure(f, f.n)).join('')}</div></section>`
      : '',
  };
}

function gallery(p) {
  if (!p.gallery?.length) return '';
  return `
  <section>
    <p class="mono" style="margin-bottom:14px">${esc(t('projects.gallery'))}</p>
    <div class="gallery">
      ${p.gallery
        .map(
          (g) => `
        <figure>
          <a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${L(g.caption)}" loading="lazy"></a>
          <figcaption>${L(g.caption)}</figcaption>
        </figure>`,
        )
        .join('')}
    </div>
  </section>`;
}

/**
 * Figures open full size in a second dialog over the case study. A click anywhere
 * but on the image (or Esc) closes it and returns to the case study.
 * Cmd/Ctrl-click still opens the image in a new tab.
 */
function lightbox(sheet) {
  const box = document.getElementById('lightbox');
  if (!box) return null;
  let opener = null;

  const open = (e) => {
    const a = e.target.closest('.fig a, .gallery a');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    opener = a;
    const alt = a.querySelector('img')?.getAttribute('alt') || '';
    const cap = a.closest('figure')?.querySelector('figcaption')?.innerHTML || '';
    box.classList.toggle('is-diagram', Boolean(a.closest('.is-diagram')));
    box.innerHTML = `
      <button type="button" class="icon-btn lightbox-close" aria-label="${esc(t('projects.close'))}" title="${esc(t('projects.close'))}">${icon('close')}</button>
      <figure>
        <img src="${esc(a.getAttribute('href'))}" alt="${esc(alt)}">
        ${cap ? `<figcaption>${cap}</figcaption>` : ''}
      </figure>`;
    box.setAttribute('aria-label', alt);
    box.showModal();
    box.querySelector('.lightbox-close').focus();
  };
  const closeOutside = (e) => {
    if (!e.target.closest('img')) box.close();
  };
  const onClose = () => {
    opener?.focus({ preventScroll: true });
    opener = null;
  };

  sheet.addEventListener('click', open);
  box.addEventListener('click', closeOutside);
  box.addEventListener('close', onClose);
  return () => {
    sheet.removeEventListener('click', open);
    box.removeEventListener('click', closeOutside);
    box.removeEventListener('close', onClose);
    if (box.open) box.close();
  };
}

export default {
  mount: lightbox,

  title: (id) => (find(id) ? loc(find(id).title) : t('notFound.title')),

  render(id) {
    const p = find(id);
    if (!p) {
      return `<div class="sheet-bar"><span class="mono">${esc(t('nav.projects'))}</span>${closeBtn()}</div>
      <div class="sheet-body">${notFoundBlock()}</div>`;
    }
    const index = projects.indexOf(p);
    const rep = p.abstract ? report(p) : null;
    const section = (key, body) => (body ? `<section><h3>${esc(t(`projects.${key}`))}</h3>${body}</section>` : '');
    const para = (f) => (loc(f) ? `<p>${L(f)}</p>` : '');

    return `
    <div class="sheet-bar">
      <span class="mono">${esc(t(`projects.origin.${p.origin}`))} · ${formatPeriod(p.period)} ${draft(p)}</span>
      ${closeBtn()}
    </div>

    <div class="sheet-body">
      <header class="detail-head">
        <p class="eyebrow"><span class="idx"><span class="hex-dot" aria-hidden="true"></span>${String(index + 1).padStart(2, '0')}</span><span class="sep"></span><span>${p.course ? L(p.course) : esc(t(`projects.origin.${p.origin}`))}</span></p>
        <h2 class="display" id="sheet-title" tabindex="-1">${L(p.title)}</h2>
        <p class="lede">${L(p.summary)}</p>
      </header>

      ${p.cover ? `<figure class="detail-cover-fig">${themedImg(p.cover, p.coverAlt, 'detail-cover')}${credit(p.coverCredit)}</figure>` : ''}

      <div class="detail-layout">
        <aside class="card frame detail-meta">
          <dl class="readouts">
            ${p.structure ? readout(t('projects.structure'), esc(p.structure)) : ''}
            ${readout(t('projects.period'), formatPeriod(p.period))}
            ${readout(t('projects.team'), L(p.team))}
            ${readout(t('projects.tools'), chips(p.tools, true))}
            ${p.links?.length && !rep ? readout(t('projects.links'), p.links.map((l) => extLink(l.href, loc(l.label))).join('<br>')) : ''}
          </dl>
        </aside>

        <article class="prose${rep ? ' report' : ''}">
          ${p.confidential ? `<p class="note">${icon('lock')}<span>${p.confidentialNote ? L(p.confidentialNote) : esc(t('projects.confidentialNote'))}</span></p>` : ''}
          ${
            rep
              ? rep.article
              : `${section('context', para(p.context))}
          ${section('role', para(p.role))}
          ${section('approach', bullets(p.approach))}
          ${section('results', bullets(p.results))}
          ${section('lessons', para(p.lessons))}`
          }
        </article>
      </div>

      ${rep ? rep.after : gallery(p)}
      ${pager(index)}
    </div>`;
  },
};
