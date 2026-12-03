/**
 * SECTION 1 — WELCOME
 * Who I am, straight away and nothing more: name, one line, photo — and the
 * school and employer as two cells joined to mine (their logos). The elevator pitch
 * video is on the Career page, with the other graded Career items.
 */
import { t, loc } from '../core/i18n.js';
import { profile, fullName, initials } from '../../data/profile.js';
import { hrefOf } from '../config/sections.js';
import { icon } from '../ui/icons.js';
import { esc, L, draft, linkButton, nameHtml } from '../ui/common.js';

/* Pointy-top hexagon (same orientation as the background schematic) */
const hex = (r, cx, cy) =>
  [0, 1, 2, 3, 4, 5]
    .map((k) => {
      const a = (Math.PI / 3) * k - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    })
    .join(' ');

/** Antenna boresight from (sx, sy) at `deg`, with a small arrowhead */
function antenna(sx, sy, deg, len) {
  const a = (Math.PI / 180) * deg;
  const tx = sx + len * Math.cos(a);
  const ty = sy + len * Math.sin(a);
  const head = (d) => {
    const b = a + Math.PI + d;
    return `M${tx.toFixed(1)} ${ty.toFixed(1)}L${(tx + 7 * Math.cos(b)).toFixed(1)} ${(ty + 7 * Math.sin(b)).toFixed(1)}`;
  };
  return `M${sx.toFixed(1)} ${sy.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}${head(0.5)}${head(-0.5)}`;
}

/*
 * The portrait cluster, read like the background schematic: three cells meet
 * on one corner, where a tri-sector site serves all three — me, my school and
 * my company. An apprenticeship, drawn as a radio site.
 */
const P = { x: 152, y: 176, r: 170 }; // photo cell
const V = { x: P.x, y: P.y + P.r }; // the shared corner = the site
const r = 76; // school / company cells
const GAP = 2.5; // each cell is drawn slightly smaller → a thin gap along shared edges
const side = (sign) => ({ x: V.x + sign * r * 0.866, y: V.y + r / 2 });

/** A logo inside a white cell (a cropped logo uses the "slice" trick, like object-fit: cover) */
function logoCell(org, c, label) {
  const w = r * 1.12;
  let img = `<text class="wordmark" x="${c.x.toFixed(1)}" y="${(c.y + 6).toFixed(1)}" text-anchor="middle">${esc(org.name)}</text>`;
  if (org.logo?.src) {
    const [a, b] = String(org.logo.crop || '').split('/').map(Number);
    const h = a && b ? w / (a / b) : r * 0.5;
    const fit = a && b ? 'xMidYMid slice' : 'xMidYMid meet';
    img = `<image href="${esc(org.logo.src)}" x="${(c.x - w / 2).toFixed(1)}" y="${(c.y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="${fit}"/>`;
  }
  const cell = `<polygon points="${hex(r - GAP, c.x, c.y)}"/>${img}`;
  return org.url
    ? `<a class="logo-cell" href="${esc(org.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)} (${esc(t('common.newTab'))})"><title>${esc(label)}</title>${cell}</a>`
    : `<g class="logo-cell"><title>${esc(label)}</title>${cell}</g>`;
}

function portrait() {
  const p = profile;
  const photo = p.photo
    ? `<image class="photo" href="${esc(p.photo)}" x="${(P.x - P.r * 0.866).toFixed(1)}" y="${P.y - P.r}" width="${(P.r * 1.732).toFixed(1)}" height="${2 * P.r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cell-clip)"/>`
    : `<text class="monogram" x="${P.x}" y="${P.y + 30}" text-anchor="middle">${esc(initials())}</text>`;
  const schoolLabel = `${p.school.name} — ${loc(p.school.department)}`;
  const companyLabel = `${p.company.name} ${p.company.entity} — ${p.company.site}`;
  return `
  <figure class="portrait">
    <svg class="cell-site" viewBox="0 0 304 470" role="group" aria-label="${esc(t('welcome.photoAlt', { name: fullName() }))}">
      <defs><clipPath id="cell-clip"><polygon points="${hex(P.r - GAP, P.x, P.y)}"/></clipPath></defs>
      <polygon class="cell-border" points="${hex(P.r - GAP, P.x, P.y)}"/>
      ${photo}
      <polygon class="cell-outline" points="${hex(P.r - GAP, P.x, P.y)}"/>
      ${logoCell(p.school, side(-1), schoolLabel)}
      ${logoCell(p.company, side(1), companyLabel)}
      <path class="antennas" d="${antenna(V.x, V.y, -90, 24)}${antenna(V.x, V.y, 150, 22)}${antenna(V.x, V.y, 30, 22)}"/>
      <polygon class="site-pulse" points="${hex(10, V.x, V.y)}"/>
      <circle class="site-dot" cx="${V.x}" cy="${V.y}" r="4"/>
    </svg>
  </figure>`;
}

/** "Élève ingénieur à l’ENSEEIHT et … au sein de Thales." with the two names in bold */
function lead() {
  return esc(loc(profile.lead))
    .replace('{school}', `<strong>${esc(profile.school.name)}</strong>`)
    .replace('{company}', `<strong>${esc(profile.company.name)}</strong>`);
}

function hero() {
  const p = profile;
  return `
  <div class="hero">
    <div class="hero-text">
      <p class="hero-status mono">
        <span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="hero-status-text">${esc(t('welcome.status'))} · ${esc(p.company.name)} ${esc(p.company.entity)}</span>
      </p>
      <h1 class="hero-name" id="welcome-title" tabindex="-1">${nameHtml()}</h1>
      <p class="hero-lead">${lead()}</p>
      <p class="hero-uvp">${L(p.uvp)} ${draft(p.uvp)}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${hrefOf('career')}"><span>${esc(t('welcome.ctaCareer'))}</span>${icon('arrowRight')}</a>
        ${linkButton({ href: loc(p.links.linkedin), label: 'LinkedIn', iconName: 'linkedin' })}
      </div>
    </div>
    <div class="hero-visual">${portrait()}</div>
  </div>`;
}

export default {
  render: () => hero(),

  mount(root) {
    // Launch: the status line searches for the network, then connects
    const status = root.querySelector('.hero-status');
    if (!status || !document.documentElement.classList.contains('boot')) return null;
    const text = status.querySelector('.hero-status-text');
    const connected = text.textContent;
    status.classList.add('is-searching');
    text.textContent = t('welcome.searching');
    const bootTimer = setTimeout(() => {
      status.classList.remove('is-searching');
      text.textContent = connected;
    }, 1250);
    return () => clearTimeout(bootTimer);
  },
};
