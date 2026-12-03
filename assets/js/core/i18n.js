/**
 * i18n — tiny internationalisation engine.
 *
 *  - UI strings live in  assets/js/i18n/translations.js  →  t('nav.career')
 *  - Content (projects, interviews…) lives in assets/data/*.js as { en, fr } → loc(field)
 *
 * English is the default language (explicit requirement). The choice is saved
 * in localStorage; `?lang=fr` in the URL forces a language (handy to share).
 */
import { translations } from '../i18n/translations.js';

export const LANGS = ['en', 'fr'];
export const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'pf-lang';
const listeners = new Set();

let current = detect();
document.documentElement.lang = current;

function detect() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* storage unavailable */ }
  return DEFAULT_LANG;
}

export const getLang = () => current;
export const locale = () => (current === 'fr' ? 'fr-FR' : 'en-GB');

export function setLang(lang) {
  if (!LANGS.includes(lang) || lang === current) return;
  current = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
  listeners.forEach((fn) => fn(lang));
}

/** Subscribe to language changes. Returns an unsubscribe function. */
export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function lookup(obj, path) {
  return path.split('.').reduce((o, k) => (o != null && o[k] !== undefined ? o[k] : undefined), obj);
}

/**
 * Translate a UI key. Falls back to English, then to the key itself.
 * Supports interpolation: t('civic.summary', { done: 6 }) with "{done} h".
 */
export function t(key, vars) {
  let value = lookup(translations[current], key) ?? lookup(translations[DEFAULT_LANG], key);
  if (value == null) {
    console.warn(`[i18n] Missing translation key: "${key}"`);
    return key;
  }
  if (vars) value = value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  return value;
}

/**
 * Localise a content field.
 *   'Thales'                     → 'Thales'
 *   { en: 'Hello', fr: 'Bonjour' } → according to current language
 *   { en: [...], fr: [...] }       → localised array
 *   [ {en,fr}, {en,fr} ]           → array of localised strings
 */
export function loc(field) {
  if (field == null) return '';
  if (typeof field === 'string' || typeof field === 'number') return field;
  if (Array.isArray(field)) return field.map(loc);
  if (typeof field === 'object' && ('en' in field || 'fr' in field)) {
    return field[current] ?? field[DEFAULT_LANG] ?? '';
  }
  return field;
}

/** Translate static markup: data-i18n="key" and data-i18n-attr="aria-label:key; title:key2" */
export function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

/** 'YYYY-MM' or 'YYYY-MM-DD' → localised date (no timezone drift). */
export function formatDate(iso, opts = { month: 'short', year: 'numeric' }) {
  if (!iso) return '';
  const [y, m = 1, d = 1] = String(iso).split('-').map(Number);
  return new Intl.DateTimeFormat(locale(), opts).format(new Date(y, m - 1, d));
}

export const formatNumber = (n, opts) => new Intl.NumberFormat(locale(), opts).format(n);
