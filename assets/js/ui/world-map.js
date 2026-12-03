/**
 * WORLD MAP — a planisphere drawn as a grid of pointy-top hexagonal cells, like the background
 * and the coverage map of France on the Career page. Land cells are dim; the home site and the
 * destinations are lit cells, joined by radio links. Labels are HTML on top of the SVG, so they
 * keep a readable size on a phone.
 *
 *   worldMap({ home: { name, lat, lon }, sites: [{ id, n, name, lat, lon, labelAt? }], label, caption, alt, legend })
 * The home site is named in the legend: in Europe the labels would overlap.
 */
import { LAND, WATER } from './world-land.js';
import { esc } from './common.js';

// Equirectangular projection of the band 76° N – 56° S, longitudes -170° → 190°
const W = 1000;
const LON0 = -170, LON_SPAN = 360, LAT_TOP = 76, LAT_SPAN = 132;
const H = +((W * LAT_SPAN) / LON_SPAN).toFixed(1);
const R = 5; // cell radius (about 1.8° of longitude)
const CW = Math.sqrt(3) * R; // cell width
const ROW = 1.5 * R;

const toLon = (x) => LON0 + (x / W) * LON_SPAN;
const toLat = (y) => LAT_TOP - (y / H) * LAT_SPAN;
const project = (lat, lon) => [((lon - LON0) / LON_SPAN) * W, ((LAT_TOP - lat) / LAT_SPAN) * H];

function inside([x, y], poly) {
  let ok = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ok = !ok;
  }
  return ok;
}
const isLand = (pt) => LAND.some((p) => inside(pt, p)) && !WATER.some((p) => inside(pt, p));

/** Centre of the grid cell nearest to a point */
function cellAt([x, y]) {
  const row = Math.max(0, Math.round((y - R) / ROW));
  const shift = row % 2 ? CW / 2 : 0;
  const col = Math.round((x - CW / 2 - shift) / CW);
  return [CW / 2 + col * CW + shift, R + row * ROW];
}

const hexPath = ([x, y], s) => {
  const a = +(s * 0.866).toFixed(2), b = +(s / 2).toFixed(2);
  return `M${x.toFixed(1)} ${(y - s).toFixed(1)}l${a} ${b}v${s}l${-a} ${b}l${-a} ${-b}v${-s}z`;
};

let landPath = null; // computed once: about 1,600 land cells
function land() {
  if (landPath) return landPath;
  const d = [];
  for (let row = 0, y = R; y < H; row++, y += ROW) {
    for (let x = CW / 2 + (row % 2 ? CW / 2 : 0); x < W; x += CW) {
      if (isLand([toLon(x), toLat(y)])) d.push(hexPath([x, y], R * 0.78));
    }
  }
  return (landPath = d.join(''));
}

/** A radio link: a curve raised above the straight line, like a long-range hop */
function arc(a, b) {
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const lift = Math.min(90, Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.28);
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

const pct = ([x, y]) => `left:${((x / W) * 100).toFixed(2)}%;top:${((y / H) * 100).toFixed(2)}%`;

export function worldMap({ home, sites, label, caption, alt, legend }) {
  const homeXY = cellAt(project(home.lat, home.lon));
  const list = sites.map((s) => ({ ...s, xy: cellAt(project(s.lat, s.lon)) }));

  const links = list.map((s) => `<path class="wm-link" pathLength="100" d="${arc(homeXY, s.xy)}"/>`).join('');
  const cells = [
    `<path class="wm-home-cell" d="${hexPath(homeXY, R * 1.15)}"/>`,
    ...list.map((s) => `<g class="wm-cell" data-mob="${esc(s.id)}"><path class="wm-pulse" d="${hexPath(s.xy, R * 1.8)}"/><path d="${hexPath(s.xy, R * 1.15)}"/></g>`),
  ].join('');

  // labels point away from home (west of home → left), never past the right edge; home label above
  const side = ([x]) => (x < homeXY[0] || x / W > 0.7 ? 'is-left' : 'is-right');
  // sites crowded around home can set their label position: 'above' or 'below-left'
  const place = (s) => (s.labelAt ? `is-${s.labelAt}` : side(s.xy));
  const markers = list
    .map(
      (s) => `
      <button type="button" class="wm-site ${place(s)}" style="${pct(s.xy)}" data-mob="${esc(s.id)}" aria-label="${esc(s.name)}">
        <span class="wm-dot" aria-hidden="true"></span>
        <span class="wm-label"><span class="mono">${esc(s.n)}</span>${esc(s.name)}</span>
      </button>`,
    )
    .join('');

  return `
  <figure class="worldmap">
    <figcaption class="coverage-head">
      <span class="mono">${esc(label)}</span>
      <span class="mono muted">${esc(caption)}</span>
    </figcaption>
    <div class="wm-canvas">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt)}">
        <path class="wm-land" d="${land()}"/>
        ${links}
        ${cells}
      </svg>
      ${markers}
    </div>
    <p class="coverage-legend mono">
      <span><i class="lg is-home"></i>${esc(legend.home)} · ${esc(home.name)}</span>
      <span><i class="lg is-current"></i>${esc(legend.site)}</span>
      <span><i class="lg is-link"></i>${esc(legend.link)}</span>
    </p>
  </figure>`;
}
