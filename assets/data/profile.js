/**
 * PROFILE — identity, current position, pitch, key links.
 *
 * ✏️  HOW TO EDIT
 *  - Bilingual fields:  { en: '…', fr: '…' }   (plain strings are language-neutral)
 *  - `draft: true`  → a "DRAFT" badge appears on your LOCAL preview only.
 *    Rewrite the text in your own words, then remove the flag.
 *    The evaluation penalises placeholder text and unedited machine translation.
 *  - `null` links/files render as disabled buttons ("Soon") instead of dead links.
 */
/* Official logos, shared by Welcome and Career. `crop` trims the transparent margins of a file
   (CSS aspect-ratio of the visible part); leave it out when the file is already tight. */
export const logos = {
  thales: { src: 'assets/img/logos/thales.webp', crop: '843 / 106' },
  enseeiht: { src: 'assets/img/logos/enseeiht.png' },
};

export const profile = {
  firstName: 'Thomas',
  lastName: 'VIALON', // displayed in capitals
  photo: 'assets/img/profile.webp', // shown inside the hexagon (face centred)

  /* ---------- Current position (shown first: evaluator requirement) ---------- */
  role: {
    en: 'IVVQ Telecom 4G/5G Apprentice Engineer',
    fr: 'Apprenti Ingénieur IVVQ Télécom 4G/5G',
  },
  /* One-line introduction under the name. {school} and {company} are replaced by the names in bold. */
  lead: {
    en: 'Engineering student at {school} and IVVQ Telecom 4G/5G Apprentice Engineer at {company}.',
    fr: 'Élève ingénieur à l’{school} et Apprenti Ingénieur IVVQ Télécom 4G/5G au sein de {company}.',
  },
  team: { en: '4G/5G Private Network Solutions', fr: 'Solutions Réseaux Privés 4G/5G' },
  status: { en: 'Apprentice', fr: 'Apprenti' },
  officialTitle: 'Apprenti Ingénieur Intégration 5G', // administrative title (contract)
  ivvq: {
    en: 'Integration, Verification, Validation & Qualification',
    fr: 'Intégration, Vérification, Validation & Qualification',
  },
  /* `logo: null` shows the name as text — never a broken image. */
  company: {
    name: 'Thales',
    entity: 'SIX GTS France',
    site: 'Gennevilliers',
    url: 'https://www.thalesgroup.com',
    logo: logos.thales,
  },
  school: {
    name: 'ENSEEIHT',
    parent: 'Toulouse INP',
    department: { en: 'Digital Sciences department (SN)', fr: 'Département Sciences du Numérique (SN)' },
    program: { en: 'Engineering apprenticeship (FISA)', fr: 'Cycle ingénieur par apprentissage (FISA)' },
    years: '2026 — 2029',
    url: 'https://www.enseeiht.fr',
    logo: logos.enseeiht,
  },
  apprenticeshipStart: '2026-09-07', // contract start date (owner, 2026-12-02)
  base: { city: 'Toulouse', country: 'FR', lat: 43.6047, lon: 1.4442 }, // origin of the Mobility distances


  /* ---------- Unique Value Proposition: SAME sentence in CV, letter, LinkedIn & pitch ---------- */
  // Chosen by the owner on 2026-11-30. "Operator's eye" = two years operating telecoms on a nuclear site (EDF).
  uvp: {
    en: 'I’m the apprentice 4G/5G integration and validation engineer who tests critical networks with an operator’s eye, so they work in the field from day one.',
    fr: 'Je suis l’apprenti ingénieur IVVQ 4G/5G qui valide les réseaux critiques avec l’œil d’un exploitant, pour qu’ils marchent sur le terrain dès le premier jour.',
  },


  /* ---------- Elevator pitch video (3 min ± 30 s, in English, spoken — not read) ---------- */
  pitch: {
    youtubeId: null, // TODO: e.g. 'dQw4w9WgXcQ' (unlisted YouTube video). Loaded only on click, via youtube-nocookie.com
    file: null, // OR a local file: 'assets/video/pitch.mp4' (GitHub limit: 100 MB per file)
    poster: null, // optional local image: 'assets/img/pitch-poster.jpg'
    duration: '3:00',
  },

  /* ---------- Links (LinkedIn is mandatory and must be public) ---------- */
  links: {
    // The locale opens the LinkedIn profile in the same language as the site (EN or FR profile)
    linkedin: { en: 'https://www.linkedin.com/in/thomasvialon/?locale=en_US', fr: 'https://www.linkedin.com/in/thomasvialon/?locale=fr_FR' },
    github: 'https://github.com/T0maSV',
    email: null, // optional: 'firstname.lastname@etu.toulouse-inp.fr'
  },

  lastUpdated: '2026-12-03', // update on each release
};

export const fullName = () => [profile.firstName, profile.lastName].filter(Boolean).join(' ');
export const initials = () =>
  [profile.firstName, profile.lastName].filter(Boolean).map((s) => s[0].toUpperCase()).join('');
