/**
 * TAB 3 — CAREER (weighs the most)
 *   01 Experience & education
 *   02 LinkedIn profile (mirrors 01)
 *   03 Job ad + tailored CV & cover letter (EN + FR)
 *   04 Two My Job Glasses interviews (on hold: pending state until real ones are written up)
 *   05 Elevator pitch video (3 min ± 30 s, in English)
 * The UVP is on the Welcome page; the next steps (6–12 months) are said in the pitch.
 */
import { t, loc, formatDate } from '../core/i18n.js';
import { career } from '../../data/career.js';
import { profile } from '../../data/profile.js';
import { icon } from '../ui/icons.js';
import { esc, L, draft, sectionHead, blockHead, chips, bullets, formatPeriod, linkButton, extLink, logoImg, fmtPlace } from '../ui/common.js';

function jobAd() {
  const a = career.jobAd;
  return `
  <article class="card job-ad">
    <div class="card-top" style="margin-bottom:0">
      <span class="mono">${esc(t('career.jobAdKicker'))}</span>
      ${draft(a)}
    </div>
    <div>
      <h3>${L(a.title)}</h3>
      <p class="meta" style="margin-top:10px">
        <span>${icon('briefcase')}${esc(a.company)}</span>
        <span>${icon('pin')}${L(a.location)}</span>
        <span>${icon('doc')}${L(a.contract)}</span>
        <span>${icon('calendar')}${esc(t('career.savedOn'))} ${esc(formatDate(a.savedOn))}</span>
      </p>
    </div>
    ${a.screenshot ? `<img class="job-ad-shot" src="${esc(a.screenshot)}" alt="${esc(t('career.jobAdAlt'))}" loading="lazy">` : ''}
    <div>
      <p class="mono" style="margin-bottom:12px">${esc(t('career.why'))}</p>
      ${bullets(a.why)}
    </div>
    <div>
      <p class="mono" style="margin-bottom:12px">${esc(t('career.keywords'))}</p>
      ${chips(a.keywords, true)}
    </div>
    <p class="btn-row">${a.pdf ? `<a class="link-arrow" href="${esc(a.pdf)}" data-doc-title="${esc(t('career.doc.jobAd'))}">${esc(t('career.viewAdPdf'))}${icon('doc')}</a>` : ''}${a.url ? extLink(a.url, t('career.viewAd')) : ''}</p>
  </article>`;
}

function documents() {
  const tile = (d) => {
    const label = `${t(`career.doc.${d.kind}`)} — ${d.lang}`;
    const inner = `
      <div class="card-top" style="margin-bottom:0">${icon('doc', 'icon icon-doc')}<span class="mono">PDF · ${esc(d.lang)}</span></div>
      <div>
        <h3>${esc(label)}</h3>
        <span class="${d.href ? 'link-arrow' : 'btn-note'}" style="margin-top:8px">${esc(d.href ? t('career.view') : t('common.soon'))}${d.href ? icon('arrowRight') : ''}</span>
      </div>`;
    return d.href
      ? `<a class="card is-link doc-tile" href="${esc(d.href)}" data-doc-title="${esc(label)}">${inner}</a>`
      : `<div class="card doc-tile is-disabled" aria-disabled="true" title="${esc(t('common.soonHint'))}">${inner}</div>`;
  };
  return `<div class="grid cols-4" style="margin-top:20px">${career.documents.map(tile).join('')}</div>`;
}

function linkedin() {
  return `
  <article class="card linkedin-card">
    <div class="card-top" style="margin-bottom:0">${icon('linkedin')}</div>
    <div>
      <p class="mono" style="margin-bottom:8px">${esc(t('career.headline'))}</p>
      <p class="headline">${L(career.linkedin.headline)}</p>
    </div>
    <div class="btn-row">${linkButton({ href: loc(profile.links.linkedin), label: t('career.linkedinCta'), iconName: 'linkedin', variant: 'primary' })}</div>
  </article>`;
}

/** An interview still to come: same place in the grid, quiet "signal pending" state */
const pendingInterview = (i) => `
  <div class="card interviews-pending">
    <span class="mono">${esc(t('career.interview'))} 0${i + 1}</span>
    <span class="mono"><span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${esc(t('career.interviewsSignal'))}</span>
    <p>${esc(t('career.interviewPending'))}</p>
  </div>`;

/** An interview booked but not held yet: who, when, why — the write-up comes after */
const scheduledInterview = (iv, i) => `
  <article class="card interview is-scheduled">
    <div class="card-top" style="margin-bottom:0">
      <span class="mono">${esc(t('career.interview'))} 0${i + 1}</span>
      <span class="mono"><span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${esc(t('career.interviewScheduled'))}</span>
    </div>
    <div class="who">
      <p class="mono">${esc(t('career.who'))}</p>
      <h3 style="margin-top:6px">${esc(iv.name)}</h3>
      <p>${L(iv.role)} — ${L(iv.company)}</p>
      ${iv.profile ? `<p style="margin-top:8px">${extLink(iv.profile, t('career.mjgProfile'))}</p>` : ''}
    </div>
    <section><p class="mono">${esc(t('career.when'))}</p><p>${esc(formatDate(iv.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}${iv.time ? ` · ${esc(iv.time)}` : ''}</p></section>
    <section><p class="mono">${esc(t('career.whyMeet'))}</p><p>${L(iv.why)}</p></section>
    <p class="muted">${esc(t('career.interviewAfter'))}</p>
  </article>`;

function interview(iv, i) {
  return `
  <article class="card interview">
    <div class="card-top" style="margin-bottom:0">
      <span class="mono">${esc(t('career.interview'))} 0${i + 1}${iv.date ? ` · ${esc(formatDate(iv.date, { day: 'numeric', month: 'long', year: 'numeric' }))}` : ''}</span>
      ${draft(iv)}
    </div>
    <div class="who">
      <p class="mono">${esc(t('career.who'))}</p>
      <h3 style="margin-top:6px">${esc(iv.name || t('career.nameWithheld'))}</h3>
      <p>${L(iv.role)} — ${L(iv.company)}</p>
      ${iv.profile ? `<p style="margin-top:8px">${extLink(iv.profile, t('career.mjgProfile'))}</p>` : ''}
    </div>
    <section><p class="mono">${esc(t('career.whyMeet'))}</p><p>${L(iv.why)}</p></section>
    <section><p class="mono">${esc(t('career.learnt'))}</p>${bullets(iv.learnt)}</section>
    <section><p class="mono">${esc(t('career.impact'))}</p><p>${L(iv.impact)}</p></section>
  </article>`;
}

/* ---------- Experience & education: timelines + coverage map ---------- */

const isCurrent = (period) => !period?.end || period.end >= new Date().toISOString().slice(0, 7);
const siteKey = (place) => place?.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

/** "Gennevilliers (92)  48.9333° N · 2.2939° E" — the GPS readout under each entry */
const placeLine = (place) =>
  place
    ? `<p class="xp-place mono" data-site="${esc(siteKey(place))}">${icon('pin')}<span>${esc(place.name)}</span><span class="coords">${esc(fmtPlace(place))}</span></p>`
    : '';

function entry({ title, logo, sub, period, extra = '', place, body = '', item }) {
  return `
    <li class="xp ${isCurrent(period) ? 'is-current' : ''}" ${place ? `data-site="${esc(siteKey(place))}"` : ''}>
      <div class="xp-head">
        <div>
          <h3>${esc(title)} ${draft(item)}</h3>
          <p class="xp-role">${sub}</p>
        </div>
        ${logo ? `<span class="xp-logo">${logoImg(logo, title.split(' — ')[0])}</span>` : ''}
      </div>
      <p class="xp-meta"><span class="mono">${formatPeriod(period)}</span>${extra}</p>
      ${placeLine(place)}
      ${body}
    </li>`;
}

/**
 * France drawn as "l'Hexagone": six real extreme points joined by straight lines,
 * with every place of my path plotted from its GPS coordinates.
 */
const HEXAGONE = [
  [51.05, 2.37], // Dunkerque
  [48.97, 8.23], // Lauterbourg
  [43.78, 7.5], // Menton
  [42.44, 3.17], // Cerbère
  [43.37, -1.78], // Hendaye
  [48.41, -4.79], // Pointe de Corsen
];

function coverageMap() {
  const all = [...career.experience, ...career.education].filter((x) => x.place);
  const sites = new Map();
  all.forEach((x) => {
    const key = siteKey(x.place);
    const s = sites.get(key) || { ...x.place, key, current: false, since: '9999' };
    s.current ||= isCurrent(x.period);
    if (x.period?.start < s.since) s.since = x.period.start;
    sites.set(key, s);
  });
  const list = [...sites.values()];
  const since = Math.min(...list.map((s) => +s.since.slice(0, 4)));

  // equirectangular projection, corrected for latitude, fitted in a 300 × 300 box
  const k = Math.cos((46.5 * Math.PI) / 180);
  const W = 300, PAD = 24;
  const xs = HEXAGONE.map(([, lon]) => lon * k), ys = HEXAGONE.map(([lat]) => -lat);
  const minX = Math.min(...xs), minY = Math.min(...ys);
  const scale = (W - 2 * PAD) / Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY);
  const offX = (W - (Math.max(...xs) - minX) * scale) / 2, offY = (W - (Math.max(...ys) - minY) * scale) / 2;
  const P = (lat, lon) => [offX + (lon * k - minX) * scale, offY + (-lat - minY) * scale].map((v) => +v.toFixed(1));

  const outline = HEXAGONE.map(([lat, lon]) => P(lat, lon).join(',')).join(' ');
  const hexAt = ([x, y], r) =>
    [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ');

  // the apprenticeship link: company ⇄ school (current sites)
  const now = list.filter((s) => s.current);
  const link = now.length === 2
    ? (() => { const [a, b] = now.map((s) => P(s.lat, s.lon)); return `<line class="map-link" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; })()
    : '';

  const marks = list
    .map((s) => {
      const xy = P(s.lat, s.lon);
      return `<g class="map-site ${s.current ? 'is-current' : ''}" data-site="${esc(s.key)}">
        ${s.current ? `<polygon class="map-pulse" points="${hexAt(xy, 9)}"/>` : ''}
        <polygon points="${hexAt(xy, s.current ? 5 : 4)}"><title>${esc(s.name)} — ${esc(fmtPlace(s))}</title></polygon>
      </g>`;
    })
    .join('');

  // labels: current sites on the right; older sites on the left, merged when they are too close
  const short = (s) => s.name.replace(/\s*\(.*\)/, '');
  const label = (names, [x, y], side) => {
    const dx = side === 'right' ? 11 : -11;
    const y0 = y + 3.5 - ((names.length - 1) * 11) / 2;
    return `<text class="map-label${side === 'right' ? ' is-current' : ''}" x="${(x + dx).toFixed(1)}" y="${y0.toFixed(1)}" text-anchor="${side === 'right' ? 'start' : 'end'}">${names
      .map((n, i) => `<tspan x="${(x + dx).toFixed(1)}" dy="${i ? 11 : 0}">${esc(n)}</tspan>`)
      .join('')}</text>`;
  };
  const groups = [];
  list
    .filter((s) => !s.current)
    .sort((a, b) => b.lat - a.lat) // north first, so stacked names read like the map
    .forEach((s) => {
      const xy = P(s.lat, s.lon);
      const g = groups.find((g) => Math.hypot(g.xy[0] - xy[0], g.xy[1] - xy[1]) < 12);
      if (g) g.names.push(short(s));
      else groups.push({ xy, names: [short(s)] });
    });
  const labels = [
    ...now.map((s) => label([short(s)], P(s.lat, s.lon), 'right')),
    ...groups.map((g) => label(g.names, g.xy, 'left')),
  ].join('');

  return `
  <figure class="coverage">
    <figcaption class="coverage-head">
      <span class="mono">${esc(t('career.mapLabel'))}</span>
      <span class="mono muted">${esc(t('career.mapCaption', { n: list.length, year: since }))}</span>
    </figcaption>
    <svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${esc(t('career.mapAlt'))}">
      <polygon class="map-land" points="${outline}"/>
      ${link}
      ${marks}
      ${labels}
    </svg>
    <p class="coverage-legend mono">
      <span><i class="lg is-current"></i>${esc(t('career.mapNow'))}</span>
      <span><i class="lg is-link"></i>${esc(t('career.mapLink'))}</span>
    </p>
  </figure>`;
}

function experience() {
  const xp = career.experience
    .map((x) =>
      entry({
        item: x,
        title: x.company,
        logo: x.logo,
        sub: L(x.role),
        period: x.period,
        extra: x.official ? `<span class="mono">${esc(t('career.officialTitle'))} · ${esc(x.official)}</span>` : '',
        place: x.place,
        body: `${bullets(x.missions)}${chips(x.tools, true)}`,
      }),
    )
    .join('');
  const edu = career.education
    .map((e) =>
      entry({
        item: e,
        title: e.school,
        logo: e.logo,
        sub: L(e.degree),
        period: e.period,
        place: e.place,
        body: e.specialty
          ? `<div class="xp-specialty"><p class="mono">${esc(t('projects.specialtyKicker'))}</p><p class="xp-specialty-title">${L(e.specialty.title)}</p><p>${L(e.specialty.text)}</p>${e.specialty.others ? `<p class="muted">${L(e.specialty.others)}</p>` : ''}</div>`
          : '',
      }),
    )
    .join('');
  return `
  <div class="path">
    <div class="path-col">
      <p class="mono path-kicker">${esc(t('career.experienceKicker'))}</p>
      <ol class="timeline">${xp}</ol>
    </div>
    <div class="path-col">
      <p class="mono path-kicker">${esc(t('career.educationKicker'))}</p>
      <ol class="timeline">${edu}</ol>
    </div>
    <aside class="path-map">${coverageMap()}</aside>
  </div>`;
}

/** Elevator pitch video. Lite YouTube embed: no third-party request until the visitor clicks. */
function pitch() {
  const v = profile.pitch;
  let media;
  if (v.youtubeId) {
    const bg = v.poster ? ` style="background-image:url('${esc(v.poster)}')"` : '';
    media = `<button type="button" class="video-lite" data-yt="${esc(v.youtubeId)}"${bg} aria-label="${esc(t('career.pitchPlay'))}"><span class="play">${icon('play')}</span></button>`;
  } else if (v.file) {
    media = `<video controls preload="metadata" playsinline${v.poster ? ` poster="${esc(v.poster)}"` : ''}><source src="${esc(v.file)}" type="video/mp4"></video>`;
  } else {
    // No video yet: the same player, with a poster. A click says the video is on its way.
    media = `<button type="button" class="video-lite is-soon" aria-label="${esc(t('career.pitchPlay'))}">
      <span class="video-poster" aria-hidden="true">
        <img src="${esc(profile.photo)}" alt="">
        <span><span class="mono">${esc(t('career.pitchKicker'))}</span><b>${esc(profile.firstName)} ${esc(profile.lastName)}</b></span>
      </span>
      <span class="play">${icon('play')}</span>
      <span class="video-bar" aria-hidden="true"><i></i><span class="mono">0:00 / ${esc(v.duration)}</span></span>
      <span class="video-soon" role="status"></span>
    </button>`;
  }
  return `
    <div class="video-frame">${media}</div>
    <div class="video-meta">
      <span class="mono">${esc(t('career.pitchDuration'))} · ${esc(v.duration)}</span>
      <span class="mono">${esc(t('career.pitchLang'))}</span>
    </div>`;
}

export default {
  mount(root) {
    const cleanups = [];

    // Coverage map: hovering an experience or a school lights its site
    const map = root.querySelector('.coverage svg');
    const path = root.querySelector('.path');
    if (map && path) {
      const light = (e) => {
        const key = e.target.closest?.('[data-site]')?.dataset.site;
        map.querySelectorAll('.map-site').forEach((g) => g.classList.toggle('is-lit', g.dataset.site === key));
      };
      ['pointerover', 'focusin', 'pointerleave'].forEach((ev) => path.addEventListener(ev, light));
      cleanups.push(() => ['pointerover', 'focusin', 'pointerleave'].forEach((ev) => path.removeEventListener(ev, light)));
    }

    // Pitch video: the YouTube iframe loads only on click
    const btn = root.querySelector('.video-lite');
    if (btn?.classList.contains('is-soon')) {
      const soon = () => {
        btn.querySelector('.video-soon').innerHTML = `<span class="mono"><span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${esc(t('career.pitchSignal'))}</span><span>${esc(t('career.pitchPending'))}</span>`;
        btn.classList.add('is-waiting');
      };
      btn.addEventListener('click', soon);
      cleanups.push(() => btn.removeEventListener('click', soon));
    } else if (btn) {
      const play = () => {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.yt)}?autoplay=1&rel=0`;
        iframe.title = t('career.pitchKicker');
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        btn.replaceWith(iframe);
      };
      btn.addEventListener('click', play, { once: true });
      cleanups.push(() => btn.removeEventListener('click', play));
    }

    return () => cleanups.forEach((fn) => fn());
  },

  render() {
    // On hold (owner, 2026-12-01): the invented examples (`placeholder: true`) are never shown,
    // not even locally. Until real interviews are written up, the block shows a pending state.
    const interviews = career.interviews.filter((iv) => !iv.placeholder && !iv.scheduled);
    const scheduled = career.interviews.filter((iv) => iv.scheduled);
    const blocks = [
      { head: { kicker: t('career.pathKicker'), title: esc(t('career.pathTitle')) }, body: experience() },
      { head: { kicker: 'LinkedIn', title: esc(t('career.item2Title')), desc: esc(t('career.linkedinDesc')) }, body: linkedin() },
      { head: { kicker: t('career.item1'), title: esc(t('career.item1Title')), desc: esc(t('career.item1Desc')) }, body: `${jobAd()}${documents()}` },
      {
        head: { kicker: 'My Job Glasses', title: esc(t('career.item3Title')), desc: esc(t('career.item3Desc')) },
        // Real interviews, then a pending card for each one still to come (two are expected)
        body: `<div class="grid cols-2">${interviews.map(interview).join('')}${scheduled.map((iv, k) => scheduledInterview(iv, interviews.length + k)).join('')}${Array.from({ length: Math.max(0, 2 - interviews.length - scheduled.length) }, (_, k) => pendingInterview(interviews.length + scheduled.length + k)).join('')}</div>`,
      },
      { head: { kicker: t('career.pitchKicker'), title: esc(t('career.pitchTitle')), desc: esc(t('career.pitchDesc')) }, body: pitch() },
    ].filter(Boolean);
    return `
    ${sectionHead({ id: 'career', title: esc(t('career.title')), lede: esc(t('career.lede')) })}
    ${blocks
      .map(
        (b, i) => `
    <section data-reveal>
      ${blockHead({ index: String(i + 1).padStart(2, '0'), ...b.head })}
      ${b.body}
    </section>`,
      )
      .join('')}`;
  },
};
