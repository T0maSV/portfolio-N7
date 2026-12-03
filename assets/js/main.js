/**
 * MAIN — application bootstrap.
 *
 *  index.html (shell)  →  main.js
 *     ├─ core/   i18n · theme                  (engine, no content)
 *     ├─ views/  one module per tab             (structure)
 *     ├─ ui/     shell · helpers · effects      (shared UI)
 *     ├─ i18n/   translations.js                (UI strings EN/FR)
 *     └─ ../data/ profile · projects · …        (YOUR content, EN/FR)
 *
 * Six distinct pages, one per mandatory tab, served by a small hash router:
 * #welcome, #projects, #career, #mobility, #passions, #civic-engagement.
 * Only the current page is in the DOM. A project case study opens in a dialog
 * over the Projects page at #projects/<id> (shareable link).
 */
import { t, setLang, onLangChange, applyStaticTranslations } from './core/i18n.js';
import { initTheme, toggleTheme, onThemeChange } from './core/theme.js';
import { SECTIONS, hrefOf, parseHash } from './config/sections.js';
import { VIEWS, projectDetail } from './views/index.js';
import { renderBrand, renderNav, renderFooter, setActiveSection, moveIndicator, syncControls } from './ui/shell.js';
import { initEffects, revealIn } from './ui/effects.js';
import { initBackdrop } from './ui/backdrop.js';
import { initDocViewer } from './ui/doc-viewer.js';
import { startTelemetry, tickNow } from './ui/telemetry.js';
import { SHOW_DRAFTS } from './ui/common.js';
import { fullName } from '../data/profile.js';
import * as data from './data-index.js';

const main = document.getElementById('main');
const sheet = document.getElementById('project-sheet');
const header = document.getElementById('site-header');
const progress = document.getElementById('progress');
const toTop = document.getElementById('to-top');

/* Launch animation (CSS, see views.css): once per page load, never with reduced motion */
const root = document.documentElement;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('boot');
  setTimeout(() => root.classList.remove('boot'), 2400);
}

let pageTeardown = null;
let sheetTeardown = null;
let current = null; // the SECTIONS entry on screen
let sheetProject = null;

/* ---------------------------------------------------------------- pages */
function renderPage(section, { soft = false } = {}) {
  if (typeof pageTeardown === 'function') pageTeardown();
  current = section;
  main.innerHTML = `
    <section class="section" id="${section.path}" data-id="${section.id}" aria-labelledby="${section.id}-title">
      <div class="section-inner">${VIEWS[section.id].render()}</div>
    </section>`;
  pageTeardown = VIEWS[section.id].mount?.(main.firstElementChild) ?? null;
  revealIn(main, { instant: soft });
  tickNow();
  setActiveSection(section.id);
  updateTitle();
}

/** Show a page: render it, go back to the top and move the focus to its title */
function showPage(section, { initial = false } = {}) {
  if (current?.id === section.id) return;
  renderPage(section);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (!initial) document.getElementById(`${section.id}-title`)?.focus({ preventScroll: true });
  onScroll();
}

function updateTitle() {
  const page = current && current.id !== 'welcome' ? `${t(`nav.${current.id}`)} · ` : '';
  document.title = sheetProject
    ? `${projectDetail.title(sheetProject)} · ${fullName()}`
    : `${page}${fullName()} — ${t('meta.title')}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
}

/* ---------------------------------------------------------------- scroll */
function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 4);
  toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
}

/* ---------------------------------------------------------------- project sheet */
function renderSheet(id) {
  if (typeof sheetTeardown === 'function') sheetTeardown();
  sheetProject = id;
  sheet.innerHTML = projectDetail.render(id);
  sheetTeardown = projectDetail.mount?.(sheet) ?? null;
  sheet.scrollTop = 0;
  updateTitle();
}

function openSheet(id) {
  renderSheet(id);
  if (!sheet.open) {
    sheet.showModal();
    document.body.classList.add('sheet-open');
  }
  sheet.querySelector('#sheet-title')?.focus({ preventScroll: true });
}

function closeSheet() {
  if (sheet.open) sheet.close(); // fires 'close' below
}

sheet.addEventListener('close', () => {
  document.body.classList.remove('sheet-open');
  sheetProject = null;
  updateTitle();
  if (parseHash().param) history.replaceState(null, '', hrefOf('projects'));
});
sheet.addEventListener('click', (e) => {
  if (e.target === sheet || e.target.closest('[data-close]')) closeSheet(); // backdrop or close button
});

/* ---------------------------------------------------------------- hash routing */
function onHash({ initial = false } = {}) {
  // beta v1 links (#/career) → #career
  if (location.hash.startsWith('#/')) history.replaceState(null, '', location.hash.replace('#/', '#'));
  const { section, param } = parseHash();
  // empty or unknown hash → Welcome (#main is the skip link target, not a page)
  const page = section || (location.hash === '#main' && current) || SECTIONS[0];

  showPage(page, { initial });
  if (page.id === 'projects' && param) {
    openSheet(param);
    return;
  }
  if (sheet.open) closeSheet();
}

/* ---------------------------------------------------------------- shell */
function renderShell() {
  applyStaticTranslations();
  renderBrand();
  renderNav();
  renderFooter();
  syncControls();
  updateTitle();
}

/* ---------------------------------------------------------------- boot */
initTheme();
initEffects();
renderShell();
onHash({ initial: true });
initBackdrop(); // after the page exists: the terminal avoids cells hidden by the photo or cards
initDocViewer(); // PDF links open in a dialog over the page

document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => toggleTheme(themeBtn));
onThemeChange(syncControls);

// Language switch: re-render the page in place, keeping the reader where they were
onLangChange(() => {
  const y = window.scrollY;
  renderShell();
  renderPage(current, { soft: true });
  window.scrollTo({ top: y, behavior: 'instant' });
  if (sheet.open && sheetProject) renderSheet(sheetProject);
});

// Skip link: focus the content without changing the hash
document.querySelector('.skip-link').addEventListener('click', (e) => {
  e.preventDefault();
  main.focus();
});

// Back to top of the current page (no navigation)
toTop.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById(`${current.id}-title`)?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', () => onHash());
window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
window.addEventListener('resize', moveIndicator);

onScroll();
startTelemetry();

/* ---------------------------------------------------------------- dev helper */
if (SHOW_DRAFTS) {
  const drafts = data.countDrafts();
  if (drafts.length) {
    console.info(
      `%c[portfolio] ${drafts.length} draft item(s) to rewrite in your own words before publishing:`,
      'color:#f0b43c;font-weight:600',
      drafts,
    );
  }
}
