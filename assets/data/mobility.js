/**
 * MOBILITY — three international mobility projects.
 * Requirement for the diploma: at least 9 weeks abroad, 12 recommended by the school (owner, 2026-12-06). An internal Thales mobility happens on company time
 * (window: June to August 2028, owner 2026-12-06),
 * so S9 is spent at N7 (owner, 2026-12-06; only a semester in a foreign university replaces S9).
 * For each: destination + period, reasons, and how it fits with your employer.
 * Check feasibility with your HR department and on Moodle.
 *
 * feasibility: 'idea' | 'explored' | 'discussed' | 'confirmed'
 *
 * Rome and Montréal validated by the owner on 2026-12-02. Singapore replaced by Madrid the same day
 * (closer to the NTN goal; SpainSat NG facts from thalesgroup.com). Singapore stays a personal wish, off the site.
 * Chosen by the owner on 2026-12-01: an internal mobility within the Thales group is the goal
 * (it keeps the apprenticeship contract). Reasons are the owner's; the Thales facts were checked
 * on thalesgroup.com. China was also considered and kept as a back-up (Thales there = avionics,
 * rail signalling, digital identity: far from telecoms).
 */
export const mobility = {
  weeks: 9, // minimum
  recommendedWeeks: 12,
  projects: [
    {
      id: 'rome',
      city: 'Rome',
      country: { en: 'Italy', fr: 'Italie' },
      lat: 41.9028,
      lon: 12.4964,
      mapLabel: 'above', // Europe is crowded: Rome above, Madrid below-left
      period: { en: 'June to August 2028, on company time', fr: 'Juin à août 2028, en période entreprise' },
      type: { en: 'Internal mobility within the Thales group', fr: 'Mobilité interne au sein du groupe Thales' },
      host: 'Thales Alenia Space Italia',
      feasibility: 'idea',
      reasons: {
        en: [
          'Get closer to satellite and non-terrestrial networks (NTN), my mid-term goal: Thales Alenia Space supplies the government payloads of the 330 IRIS² satellites, Europe’s secure connectivity constellation.',
          'Bring my passion for space and astronomy into my field.',
        ],
        fr: [
          'Me rapprocher des réseaux satellitaires et non terrestres (NTN), mon objectif à moyen terme : Thales Alenia Space fournit les charges utiles gouvernementales des 330 satellites d’IRIS², la constellation européenne de connectivité sécurisée.',
          'Allier ma passion pour le spatial et l’astronomie à mon domaine.',
        ],
      },
      fit: {
        en: 'Thales Alenia Space is a Thales joint venture, and its Rome site builds telecommunication satellites: a mobility inside the group, from ground 4G/5G networks to space.',
        fr: 'Thales Alenia Space est une coentreprise de Thales, et son site de Rome construit des satellites de télécommunication : une mobilité dans le groupe, des réseaux 4G/5G au sol vers le spatial.',
      },
    },
    {
      id: 'montreal',
      city: 'Montréal',
      country: { en: 'Canada', fr: 'Canada' },
      lat: 45.5019,
      lon: -73.5674,
      period: { en: 'June to August 2028, on company time', fr: 'Juin à août 2028, en période entreprise' },
      type: { en: 'Internal mobility within the Thales group', fr: 'Mobilité interne au sein du groupe Thales' },
      host: 'Thales cortAIx',
      feasibility: 'idea',
      reasons: {
        en: [
          'Build AI skills, which every engineer will need, in one of Thales’s global AI hubs.',
          'Work in English and French every day.',
        ],
        fr: [
          'Développer des compétences en IA, devenues essentielles pour un ingénieur, dans l’un des hubs mondiaux de Thales en IA.',
          'Travailler au quotidien en anglais et en français.',
        ],
      },
      fit: {
        en: 'cortAIx, Thales’s AI research centre, has been in Montréal since 2017: AI applied to critical systems, which I could bring back to network validation.',
        fr: 'cortAIx, le centre de recherche de Thales en IA, est à Montréal depuis 2017 : de l’IA appliquée aux systèmes critiques, que je pourrais rapporter à la validation de réseaux.',
      },
    },
    {
      id: 'madrid',
      city: 'Madrid',
      country: { en: 'Spain', fr: 'Espagne' },
      lat: 40.6,
      lon: -3.71,
      mapLabel: 'below-left',
      period: { en: 'June to August 2028, on company time', fr: 'Juin à août 2028, en période entreprise' },
      type: { en: 'Internal mobility within the Thales group', fr: 'Mobilité interne au sein du groupe Thales' },
      host: 'Thales Alenia Space España (Tres Cantos)',
      feasibility: 'idea',
      reasons: {
        en: [
          'Work on secure satellite communications, a step towards non-terrestrial networks (NTN), my mid-term goal: the Tres Cantos site built the UHF and Ka-band payloads of the SpainSat NG satellites.',
          'Work in Spanish every day and move my intermediate level up.',
        ],
        fr: [
          'Travailler sur les télécommunications sécurisées par satellite, un pas vers les réseaux non terrestres (NTN), mon objectif à moyen terme : le site de Tres Cantos a réalisé les charges utiles UHF et bande Ka des satellites SpainSat NG.',
          'Travailler au quotidien en espagnol et faire progresser mon niveau intermédiaire.',
        ],
      },
      fit: {
        en: 'Thales Alenia Space is a Thales joint venture; its Spanish site integrates the communication modules of secure telecommunication satellites: the same field as my apprenticeship, secure networks, seen from space.',
        fr: 'Thales Alenia Space est une coentreprise de Thales ; son site espagnol intègre les modules de communication de satellites de télécommunications sécurisées : le même domaine que mon apprentissage, les réseaux sécurisés, vu depuis l’espace.',
      },
    },
  ],
};
