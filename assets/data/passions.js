/**
 * PASSIONS — sport, arts, associations, personal projects.
 * The evaluation values "passions that say something about you":
 * keep the `says` line personal and concrete (a race, a route, a regatta, a date).
 * `photo`: your own photo (no stock images) — a path, or a list of { src, alt } shown side by side.
 * Photos are resized and stripped of their metadata (no GPS) before being added.
 *
 * Chosen by the owner on 2026-12-01: sport (climbing, running, sailing), astrophotography,
 * home automation — the same three as the CV. Formula 1 removed. Facts from the owner.
 */
export const passions = [
  {
    id: 'sport',
    title: { en: 'Climbing, sailing, running', fr: 'Escalade, voile, course à pied' },
    readout: { label: { en: 'LEVEL', fr: 'NIVEAU' }, value: { en: 'Lead climbing around 6b', fr: 'Voie autour du 6b' } },
    text: {
      en: 'I climb routes around 6b, and boulder problems graded 5 out of 7 at my gym. I sail at sea, and I run now and then, with a few 10 km races.',
      fr: 'Je grimpe en voie autour du 6b, et en bloc jusqu’au niveau 5 sur 7 de la cotation de ma salle. Je fais de la voile en mer, et je cours de temps en temps, avec quelques courses de 10 km.',
    },
    says: {
      en: 'A route is solved one move at a time, and at sea the wind decides the plan: method, and adapting to conditions I don’t control.',
      fr: 'Une voie se résout mouvement par mouvement, et en mer c’est le vent qui décide du plan : de la méthode, et l’adaptation à des conditions que je ne maîtrise pas.',
    },
    photo: [{ src: 'assets/img/passions/sailing.jpg', alt: { en: 'Catamarans on the beach, ready to sail', fr: 'Catamarans sur la plage, prêts à naviguer' } }],
  },
  {
    id: 'astrophotography',
    title: { en: 'Astrophotography', fr: 'Astrophotographie' },
    readout: { label: { en: 'TARGET', fr: 'CIBLE' }, value: { en: 'The Milky Way', fr: 'La Voie lactée' } },
    text: {
      en: 'I photograph the night sky: the Milky Way, star fields, and now and then a meteor or satellite trail crossing the frame. Both photos are mine (August 2026).',
      fr: 'Je photographie le ciel nocturne : la Voie lactée, des champs d’étoiles, et parfois la trace d’un météore ou d’un satellite qui traverse le cadre. Les deux photos sont de moi (août 2026).',
    },
    says: {
      en: 'My interest in space, and why satellite and non-terrestrial networks are my mid-term goal.',
      fr: 'Mon intérêt pour l’espace, et pourquoi les réseaux satellitaires et non terrestres sont mon objectif à moyen terme.',
    },
    photo: [
      { src: 'assets/img/passions/milky-way.jpg', alt: { en: 'The Milky Way above a roof and a tree', fr: 'La Voie lactée au-dessus d’un toit et d’un arbre' } },
      { src: 'assets/img/passions/night-sky.jpg', alt: { en: 'Wide-field night sky crossed by a light trail', fr: 'Ciel nocturne grand champ traversé par une trace lumineuse' } },
    ],
  },
  {
    id: 'home-automation',
    title: { en: 'Home automation', fr: 'Domotique' },
    readout: { label: { en: 'NETWORK', fr: 'RÉSEAU' }, value: { en: 'Home Assistant · Zigbee mesh', fr: 'Home Assistant · maillage Zigbee' } },
    text: {
      en: 'I connected the family house to Home Assistant: shutters, lights, gate and other devices, plus a Zigbee mesh network for extra sensors. Next step: a custom dashboard on a wall-mounted tablet.',
      fr: 'J’ai intégré la maison familiale à Home Assistant : volets, lumières, portail et autres appareils, plus un réseau maillé Zigbee pour divers capteurs. Prochaine étape : un tableau de bord personnalisé sur une tablette murale.',
    },
    says: {
      en: 'I like networks enough to build them in my free time too, from the radio mesh to the screen people use.',
      fr: 'J’aime assez les réseaux pour en construire aussi sur mon temps libre, du maillage radio jusqu’à l’écran qu’on utilise.',
    },
    photo: [{ src: 'assets/img/passions/home-automation.svg', alt: { en: 'Diagram: a Home Assistant hub linked to shutters, lights, gate, sensors and a wall tablet through a Zigbee mesh', fr: 'Schéma : un hub Home Assistant relié aux volets, lumières, portail, capteurs et à une tablette murale par un maillage Zigbee' } }],
  },
];
