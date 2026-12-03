/**
 * DOCUMENT VIEWER — PDFs (CV, cover letter, job ad…) open in a dialog over the page, not in a new tab.
 *
 * Any same-site link to a .pdf is caught. The document is "received" like a signal:
 * the status line searches ("Receiving document…"), then connects ("Document received")
 * and the page is revealed from top to bottom, like the handover on the background.
 *
 * Falls back to the normal link when the browser has no built-in PDF viewer (most phones),
 * or when the visitor opens the link with a modifier key (new tab, download).
 */
import { t } from '../core/i18n.js';
import { icon } from './icons.js';
import { esc } from './common.js';

const isPdfLink = (a) => {
  if (!a?.href) return false;
  const url = new URL(a.href, location.href);
  return url.origin === location.origin && /\.pdf$/i.test(url.pathname);
};

/** Short title of a document: explicit data-doc-title, else the link's text, else the file name */
const titleOf = (a) =>
  a.dataset.docTitle ||
  a.querySelector('h3')?.textContent.trim() ||
  a.textContent.replace(/\s+/g, ' ').trim() ||
  decodeURIComponent(a.pathname.split('/').pop());

export function initDocViewer() {
  const box = document.getElementById('doc-viewer');
  // Browsers without a PDF viewer would download the file inside the frame: keep the plain link
  if (!box || navigator.pdfViewerEnabled === false) return;

  let opener = null;
  let timer = 0;

  const received = () => {
    clearTimeout(timer);
    box.classList.add('is-received');
    const status = box.querySelector('.doc-status-text');
    if (status) status.textContent = t('docViewer.received');
  };

  const open = (a) => {
    opener = a;
    const href = a.getAttribute('href');
    const title = titleOf(a);
    box.classList.remove('is-received');
    box.innerHTML = `
      <div class="doc-bar">
        <div class="doc-head">
          <p class="doc-status mono"><span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="doc-status-text">${esc(t('docViewer.receiving'))}</span></p>
          <h2 class="doc-title" id="doc-viewer-title">${esc(title)}</h2>
        </div>
        <div class="doc-actions">
          <a class="icon-btn" href="${esc(href)}" download aria-label="${esc(t('docViewer.download'))}" title="${esc(t('docViewer.download'))}">${icon('download')}</a>
          <a class="icon-btn" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(t('docViewer.newTab'))}" title="${esc(t('docViewer.newTab'))}">${icon('external')}</a>
          <button type="button" class="icon-btn" data-doc-close aria-label="${esc(t('projects.close'))}" title="${esc(t('projects.close'))}">${icon('close')}</button>
        </div>
      </div>
      <div class="doc-stage">
        <svg class="doc-cell" viewBox="0 0 100 100" aria-hidden="true">
          <polygon points="50,6 88,28 88,72 50,94 12,72 12,28"/>
          <polygon class="doc-cell-pulse" points="50,6 88,28 88,72 50,94 12,72 12,28"/>
        </svg>
        <iframe title="${esc(title)}" src="${esc(href)}#view=FitH"></iframe>
      </div>`;
    box.querySelector('iframe').addEventListener('load', received, { once: true });
    timer = setTimeout(received, 2500); // some viewers never fire "load" for a PDF
    box.showModal();
    box.querySelector('[data-doc-close]').focus();
  };

  // Catch PDF links anywhere (page, project sheet), but leave new-tab / download gestures alone
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || a.closest('#doc-viewer') || !isPdfLink(a)) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(a);
  });

  // Clean up right away (the dialog's "close" event can arrive late), and again on "close" for Esc
  const cleanup = () => {
    clearTimeout(timer);
    if (box.open) box.close();
    box.innerHTML = ''; // unload the PDF
    opener?.focus({ preventScroll: true });
    opener = null;
  };
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('[data-doc-close]')) cleanup(); // backdrop or close button
  });
  box.addEventListener('close', () => {
    if (opener || box.innerHTML) cleanup();
  });
}
