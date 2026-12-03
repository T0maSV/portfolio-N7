/**
 * TELEMETRY — live read-outs refreshed every second.
 * Any element with  data-tick="uptime"  or  data-tick="clock"  is updated.
 *   uptime → network-style uptime since the apprenticeship started (87 d 06:12:44)
 *   clock  → local time in Toulouse
 */
import { profile } from '../../data/profile.js';
import { locale } from '../core/i18n.js';

const pad = (n, l = 2) => String(n).padStart(l, '0');

function uptime() {
  const start = new Date(`${profile.apprenticeshipStart}T09:00:00`);
  let s = Math.floor((Date.now() - start.getTime()) / 1000);
  if (s < 0) return '0 d 00:00:00';
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${d} d ${pad(h)}:${pad(m)}:${pad(s % 60)}`;
}

function clock() {
  return new Intl.DateTimeFormat(locale(), {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Europe/Paris',
  }).format(new Date());
}

const FORMATTERS = { uptime, clock };

export function tickNow() {
  document.querySelectorAll('[data-tick]').forEach((el) => {
    const fn = FORMATTERS[el.dataset.tick];
    if (fn) el.textContent = fn();
  });
}

export function startTelemetry() {
  tickNow();
  setInterval(tickNow, 1000);
}
