/**
 * PROJECTS — N7 and company projects.
 *
 * Written with the Class 4 method (T. Bosch, "La rédaction de rapports") — see the first
 * project for a full example:
 *   title with keywords · abstract (present tense, results first)
 *   1 Introduction: context → problem (1–2 sentences) → objectives (no results)
 *   2 Design choices: a logical order, each choice justified, figures cited (Fig. N)
 *   3 Results · 4 Conclusion: the answer to the problem, then perspectives
 *   numbered, captioned figures (a functional diagram before photos) · references [N]
 * A project without `abstract` is shown with the short layout (context → role → approach → results → lessons).
 *
 * ➕ TO ADD A PROJECT: copy one object below, change its `id` (used in the URL:
 *    #projects/<id>) and fill the fields. Order in this array = display order.
 *    Images go in assets/img/projects/<id>/ — `cover` for the card, `figures` (or `gallery`) for the case study.
 *
 * 🔒 Company projects: ask your tutor before publishing. Describe the skill, not
 *    the secret — no client names, prices, drawings or NDA material.
 *
 * origin: 'company' | 'academic' | 'personal'   (`course` says which school / course)
 * structure: the company or school, shown first in the case study's side box
 * cover: a path, or { light, dark } to change the image with the theme (coverAlt / coverCredit follow the same shape)
 * placeholder: true → a card still to fill in: shown on a local preview only, never online.
 */

export const projects = [
  {
    // EDF apprenticeship (owner's write-up of 2026-12-02), anonymised: no building, layout, internal tool,
    // supplier name or safety procedure of the nuclear site. Short layout (no Class 4 report): the full
    // report structure would need site details that cannot be published.
    id: 'lorawan-industrial-iot',
    structure: 'EDF — CNPE de Saint-Laurent-des-Eaux', // shown in the case study's side box
    origin: 'company',
    confidential: true,
    confidentialNote: {
      en: 'Project on a nuclear site, described in general terms: no building, layout, internal tool, supplier or safety detail.',
      fr: 'Projet sur un site nucléaire, décrit en termes généraux : aucun bâtiment, plan, outil interne, prestataire ni détail de sûreté.',
    },
    period: { start: '2024-09', end: '2026-08' },
    course: { en: 'EDF — DIGIT team · BUT apprenticeship', fr: 'EDF — équipe DIGIT · alternance BUT' },
    title: { en: 'Private LoRaWAN network on an industrial site: coverage, deployment and supervision', fr: 'Réseau privé LoRaWAN en milieu industriel : couverture, déploiement et supervision' },
    summary: {
      en: 'An apprenticeship project to learn on the job: site contact for a private LoRaWAN network on a nuclear power plant, with radio coverage studies, about 120 sensors and real-time supervision.',
      fr: 'Un projet d’alternance pour apprendre sur le terrain : référent site d’un réseau privé LoRaWAN sur une centrale nucléaire, avec études de couverture radio, environ 120 capteurs et supervision temps réel.',
    },
    team: { en: 'DIGIT team (site) with the national project team', fr: 'Équipe DIGIT (site) avec l’équipe du projet national' },
    context: {
      en: 'Two-year apprenticeship in the DIGIT team of an EDF nuclear power plant. A national industrial IoT programme was deploying a private LoRaWAN infrastructure to monitor business sensors (temperature, humidity, analogue readings) in a constrained nuclear environment. As an apprentice, I was the site contact for this deployment: a project meant first to teach me the job, with real responsibilities.',
      fr: 'Apprentissage de deux ans dans l’équipe DIGIT d’une centrale nucléaire EDF. Un programme national d’IoT industriel déployait une infrastructure privée LoRaWAN pour superviser des capteurs métiers (température, hygrométrie, lectures analogiques) en environnement nucléaire contraint. En tant qu’alternant, j’étais le référent site de ce déploiement : un projet d’abord fait pour m’apprendre le métier, avec de vraies responsabilités.',
    },
    role: {
      en: 'Apprentice site contact: I took part in the coverage studies, the deployment and the supervision on site, took initiatives on the technical solutions, and kept regular exchanges with the national project team to coordinate the current deployments and plan the next ones.',
      fr: 'Alternant référent site : j’ai participé aux études de couverture, au déploiement et à la supervision sur le site, j’ai pris des initiatives sur les solutions techniques, et j’ai eu des échanges réguliers avec l’équipe du projet national pour coordonner les déploiements en cours et préparer les suivants.',
    },
    approach: {
      en: [
        { title: 'Radio design in hard areas. ', text: 'Concrete and metal block radio waves, so gateways were placed area by area, reusing existing antennas and cable paths where possible, and powered over Ethernet (PoE).' },
        { title: 'Coverage proven before deployment. ', text: 'For each new use case, a field test device recorded the signal for 24 hours at the planned point; mean RSSI and SNR decided the go or no-go, and the report was validated by the national radio expert.' },
        { title: 'Supervision. ', text: 'Device enrolment on the network management platform, and real-time Elastic dashboards for thermal monitoring and alerts.' },
        { title: 'Traceability. ', text: 'System and layout drawings kept up to date, network change requests (VLAN ports), and each device tracked through its lifecycle in the asset inventory.' },
      ],
      fr: [
        { title: 'Conception radio en zones difficiles. ', text: 'Le béton et le métal bloquent les ondes : les passerelles ont été placées zone par zone, en réutilisant des antennes et passages de câbles existants quand c’était possible, et alimentées par Ethernet (PoE).' },
        { title: 'Couverture prouvée avant déploiement. ', text: 'Pour chaque nouveau cas d’usage, un boîtier de test terrain a mesuré le signal pendant 24 heures au point prévu ; les moyennes de RSSI et de SNR décidaient du feu vert, et le compte rendu était validé par l’expert radio national.' },
        { title: 'Supervision. ', text: 'Enrôlement des objets sur la plateforme de gestion du réseau, et tableaux de bord temps réel sous Elastic pour le suivi thermique et les alertes.' },
        { title: 'Traçabilité. ', text: 'Plans systèmes et d’implantation tenus à jour, demandes d’ouverture de ports VLAN, et suivi de chaque équipement sur tout son cycle de vie dans l’inventaire du parc.' },
      ],
    },
    results: {
      en: [
        'About 120 sensors supervised over the private LoRaWAN network.',
        'Coverage validated by measurement in buildings where the radio link was in doubt.',
        'Real-time dashboards used for thermal monitoring, with alerts.',
      ],
      fr: [
        'Environ 120 capteurs supervisés sur le réseau privé LoRaWAN.',
        'Couverture validée par la mesure dans des bâtiments où la liaison radio était incertaine.',
        'Tableaux de bord temps réel utilisés pour le suivi thermique, avec alertes.',
      ],
    },
    lessons: {
      en: 'Radio on an industrial site is physics first: reinforced concrete attenuates the signal and metal structures act like a Faraday cage. The measurements showed how robust LoRa’s chirp spread spectrum modulation is, even with imperfect antenna matching. As an apprentice, I learnt to take initiatives within a framework, and to coordinate with a national team before acting on site. The safety culture of the plant, where every action is traced, shaped the rigour I bring to validation today.',
      fr: 'En milieu industriel, la radio, c’est d’abord de la physique : le béton armé atténue le signal et les structures métalliques font cage de Faraday. Les mesures ont montré la robustesse de la modulation à étalement de spectre (CSS) de LoRa, même avec une adaptation d’antenne imparfaite. En tant qu’alternant, j’ai appris à prendre des initiatives dans un cadre, et à me coordonner avec une équipe nationale avant d’agir sur le site. La culture de sûreté de la centrale, où chaque intervention est tracée, a forgé la rigueur que j’applique aujourd’hui à la validation.',
    },
    tools: ['LoRaWAN', 'RSSI / SNR', 'Field test device', 'Elastic', 'PoE', 'VLAN'],
    links: [],
    // Public photo of the plant (CC BY-SA 3.0, Wikimedia Commons): the credit is required
    cover: 'assets/img/projects/lorawan-industrial-iot/cover.jpg',
    coverAlt: { en: 'The Saint-Laurent-des-Eaux nuclear power plant behind a field of sunflowers', fr: 'La centrale nucléaire de Saint-Laurent-des-Eaux derrière un champ de tournesols' },
    coverCredit: { text: 'Photo: Nitot, CC BY-SA 3.0, Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Centrale-nucleaire-Saint-Laurent-des-Eaux.jpg' },
  },

  {
    id: 'connected-parking-simulator', // validated by the owner on 2026-12-02
    structure: 'IUT de Blois — Université de Tours', // shown in the case study's side box
    origin: 'academic',
    confidential: false,
    period: { start: '2026-02', end: '2026-03' },
    course: {
      en: 'IUT de Blois — BUT Networks & Telecoms (IoT & Mobility), final-year project SAÉ6.IOM.01',
      fr: 'IUT de Blois — BUT Réseaux & Télécoms (IoT & Mobilité), projet de fin d’études SAÉ6.IOM.01',
    },
    // Title with keywords (Class 4): the object + the field + the technologies
    title: { en: 'Connected car park: an end-to-end IoT network', fr: 'Parking connecté : un réseau IoT de bout en bout' },
    // One line for the project card
    summary: {
      en: 'A working scale model of a smart car park: LoRa sensor node, RFID access control with a motorised barrier, and a Raspberry Pi server with a live supervision dashboard.',
      fr: 'La maquette fonctionnelle d’un parking intelligent : nœud capteurs LoRa, contrôle d’accès RFID avec barrière motorisée, et serveur Raspberry Pi avec tableau de supervision en temps réel.',
    },
    team: {
      en: 'Solo project, with my teacher acting as the client',
      fr: 'Projet individuel, avec mon enseignant dans le rôle du client',
    },

    /* ----- Class 4 structure: abstract → introduction → design choices → results → conclusion ----- */
    // Abstract: present tense, the subject, the objectives and above all the results
    abstract: {
      en: 'In seven weeks and on my own, I design and build the working scale model of a smart car park, from the sensors to the supervision screen. Three ESP32 boards, a Raspberry Pi 3 server and three wireless technologies (LoRa, RFID, Wi-Fi) detect which spaces are free, open the barrier for authorised badges and record every event in two databases. At the final demonstration on 20 March 2026, every function of the client brief works, for €145 of hardware.',
      fr: 'En sept semaines et seul, je conçois et réalise la maquette fonctionnelle d’un parking intelligent, du capteur jusqu’à l’écran de supervision. Trois cartes ESP32, un serveur Raspberry Pi 3 et trois technologies sans fil (LoRa, RFID, Wi-Fi) détectent les places libres, ouvrent la barrière aux badges autorisés et enregistrent chaque événement dans deux bases de données. Lors de la recette du 20 mars 2026, toutes les fonctions du cahier des charges sont opérationnelles, pour 145 € de matériel.',
    },
    // Introduction: context → problem (1–2 sentences) → objectives. No results here.
    context: {
      en: 'Final-year project (SAÉ6.IOM.01) of my BUT Networks & Telecoms, IoT & Mobility track, at the IUT de Blois: design an IoT network end to end from a client brief, from 3 February to 20 March 2026. My teacher played the client.',
      fr: 'Projet de fin d’études (SAÉ6.IOM.01) de mon BUT Réseaux & Télécoms, parcours IoT & Mobilité, à l’IUT de Blois : concevoir de bout en bout un réseau IoT à partir d’un cahier des charges client, du 3 février au 20 mars 2026. Mon enseignant jouait le rôle du client.',
    },
    problem: {
      en: 'How can a car park know in real time which spaces are free, let in only authorised users and keep a history — with sensors spread across the site, and a system that keeps running even when the shared display is switched off?',
      fr: 'Comment un parking peut-il savoir en temps réel quelles places sont libres, n’ouvrir qu’aux usagers autorisés et garder un historique — avec des capteurs répartis sur le site, et un système qui continue de fonctionner même quand l’écran partagé est éteint ?',
    },
    objectives: {
      en: [
        'Detect free and occupied spaces and show them with LEDs (green = free, red = occupied).',
        'Display the number of free spaces at the entrance.',
        'Open an automatic barrier with an RFID badge.',
        'Log accesses and occupancy, with statistics on a supervision interface.',
        'Use at least two wireless technologies and the shared Raspberry Pi 4 touch screen.',
      ],
      fr: [
        'Détecter les places libres et occupées et les signaler par LEDs (vert = libre, rouge = occupée).',
        'Afficher le nombre de places libres à l’entrée.',
        'Ouvrir une barrière automatique avec un badge RFID.',
        'Historiser les accès et l’occupation, avec des statistiques sur une interface de supervision.',
        'Utiliser au moins deux technologies sans fil et l’écran tactile Raspberry Pi 4 commun.',
      ],
    },
    role: {
      en: 'I led the whole project alone, like a small engineering contract: planning, technical specification, quotation, hardware choice, electronics, embedded code, server, web interface, 3D parts, tests and documentation — up to the final demonstration to the client.',
      fr: 'J’ai mené seul l’ensemble du projet, comme une petite prestation d’ingénierie : planning, cahier des charges technique, devis, choix du matériel, électronique, code embarqué, serveur, interface web, pièces 3D, tests et documentation — jusqu’à la recette finale devant le client.',
    },
    // Development: a logical order (architecture → links → sensors → data → access → hardware), each choice justified
    approach: {
      en: [
        { title: 'A distributed architecture', text: 'A dedicated Raspberry Pi 3 runs all the logic — serial listener, databases, web server — and the shared Raspberry Pi 4 is only a thin client whose browser reads the dashboard over Wi-Fi. If the display is off or used by another project, the car park keeps working and keeps its data (Fig. 1).' },
        { title: 'LoRa for the sensors', text: 'The parking node talks to a LoRa gateway in a star topology: long range, low power and enough throughput for free/occupied changes. I kept the default settings (SF7, 125 kHz, CR 4/5) on an offset channel, 870.3 MHz, away from the usual LoRaWAN channels. Each ~25-byte frame carries a key that the gateway checks before forwarding it over USB serial.' },
        { title: 'Three sensors, compared', text: 'Each of the three spaces uses a different technology — Hall effect, reed switch, infrared reflection — to compare them in real conditions. Hall sensors on plain GPIO replaced the I²C magnetometers first planned, which caused address conflicts on the bus.' },
        { title: 'Two databases, one language', text: 'InfluxDB stores the time-stamped sensor states and computes occupancy statistics; SQLite holds users, badges and the access log. Python and Flask handle the serial links, the databases and the web pages — lighter than a LAMP stack on a Raspberry Pi 3.' },
        { title: 'Access and safety', text: 'An RC522 reader (13.56 MHz) identifies the badge and the server checks its rights. A servo drives the barrier — absolute position by PWM, no driver needed — and an HC-SR04 ultrasonic sensor keeps it open while a car is within 8 cm.' },
        { title: 'Reliable hardware', text: 'Three PCBs designed in Fritzing and milled on the school’s CNC machine replace fly wiring and its intermittent contacts. The structure is modelled in 3D and printed in PLA — six versions of the barrier before a reliable coupling.' },
      ],
      fr: [
        { title: 'Une architecture distribuée', text: 'Un Raspberry Pi 3 dédié porte toute la logique — écoute des liaisons série, bases de données, serveur web — et le Raspberry Pi 4 commun n’est qu’un client léger dont le navigateur lit le tableau de bord en Wi-Fi. Si l’écran est éteint ou utilisé par un autre projet, le parking continue de fonctionner et conserve ses données (fig. 1).' },
        { title: 'LoRa pour les capteurs', text: 'Le nœud parking dialogue avec une passerelle LoRa en topologie en étoile : longue portée, faible consommation et un débit suffisant pour des changements libre/occupé. J’ai gardé les réglages par défaut (SF7, 125 kHz, CR 4/5) sur un canal décalé, 870,3 MHz, à l’écart des canaux LoRaWAN habituels. Chaque trame d’environ 25 octets porte une clé que la passerelle vérifie avant de la transmettre en série USB.' },
        { title: 'Trois capteurs, comparés', text: 'Chacune des trois places utilise une technologie différente — effet Hall, ILS (Reed), infrarouge par réflexion — pour les comparer en conditions réelles. Les capteurs à effet Hall sur simple GPIO ont remplacé les magnétomètres I²C prévus au départ, qui provoquaient des conflits d’adresses sur le bus.' },
        { title: 'Deux bases, un seul langage', text: 'InfluxDB stocke les états horodatés des capteurs et calcule les statistiques d’occupation ; SQLite gère les usagers, les badges et le journal des accès. Python et Flask traitent les liaisons série, les bases et les pages web — plus léger qu’une pile LAMP sur un Raspberry Pi 3.' },
        { title: 'Accès et sécurité', text: 'Un lecteur RC522 (13,56 MHz) identifie le badge et le serveur vérifie ses droits. Un servomoteur actionne la barrière — position absolue par PWM, sans driver — et un capteur ultrason HC-SR04 la maintient ouverte tant qu’un véhicule est à moins de 8 cm.' },
        { title: 'Un matériel fiable', text: 'Trois PCB conçus sous Fritzing et gravés sur la CNC de l’IUT remplacent le câblage volant et ses faux contacts. La structure est modélisée en 3D et imprimée en PLA — six versions de la barrière avant un couplage fiable.' },
      ],
    },
    results: {
      en: [
        'Every function of the client brief works at the final demonstration on 20 March 2026, on schedule (Fig. 2–4).',
        'Three wireless technologies (LoRa, RFID, Wi-Fi) and three sensor technologies integrated in one system.',
        'A 5-second confirmation delay stops manoeuvring cars from flooding the LoRa link: only real parking events are recorded.',
        'Quotation: €145 of hardware, €1,745 including engineering time.',
        'Full documentation delivered: report, user, assembly and update guides, commented source code [1–4].',
      ],
      fr: [
        'Toutes les fonctions du cahier des charges sont opérationnelles lors de la recette du 20 mars 2026, dans les délais (fig. 2 à 4).',
        'Trois technologies sans fil (LoRa, RFID, Wi-Fi) et trois technologies de capteurs intégrées dans un même système.',
        'Un délai de confirmation de 5 secondes évite que les manœuvres ne saturent la liaison LoRa : seuls les vrais stationnements sont enregistrés.',
        'Devis : 145 € de matériel, 1 745 € en incluant le temps d’ingénierie.',
        'Documentation complète livrée : rapport, notices d’utilisation, de montage et de mise à jour, code source commenté [1–4].',
      ],
    },
    // Conclusion: the answer to the problem, then the perspectives
    conclusion: {
      en: 'The car park answers the brief: it knows in real time which spaces are free, only opens for authorised badges and keeps a full history. Separating the server from the display proved its worth for fault tolerance and maintenance, and LoRa gives a realistic picture of a large “smart city” car park.',
      fr: 'Le parking répond au cahier des charges : il sait en temps réel quelles places sont libres, n’ouvre qu’aux badges autorisés et garde un historique complet. Séparer le serveur de l’affichage a montré son intérêt pour la tolérance aux pannes et la maintenance, et LoRa donne une image réaliste d’un grand parking de type « smart city ».',
    },
    perspectives: {
      en: [
        'Show LoRa intrusion alerts and the RSSI history in the dashboard, not only in the debug console.',
        'Move to real LoRaWAN with a network server (ChirpStack or The Things Stack), and encrypt frames (AES-128).',
        'Run the sensor nodes on battery with ESP32 deep sleep to validate the energy budget.',
      ],
      fr: [
        'Afficher les alertes d’intrusion LoRa et l’historique du RSSI dans le tableau de bord, pas seulement dans la console de debug.',
        'Passer à un vrai LoRaWAN avec un serveur de réseau (ChirpStack ou The Things Stack), et chiffrer les trames (AES-128).',
        'Alimenter les nœuds capteurs sur batterie avec la veille profonde de l’ESP32 pour valider le bilan énergétique.',
      ],
    },
    lessons: {
      en: 'Choose the simplest robust solution: Hall-effect sensors on plain GPIO rather than I²C magnetometers. Filter before you transmit: the debounce saved the radio link. Keep serial links ASCII-only: one accented debug message was enough to crash the server. And plan time to learn: mastering CNC milling cost days, so I limited the design to three essential boards.',
      fr: 'Choisir la solution la plus simple et la plus robuste : des capteurs à effet Hall sur simple GPIO plutôt que des magnétomètres I²C. Filtrer avant de transmettre : l’anti-rebond a sauvé la liaison radio. N’utiliser que de l’ASCII sur une liaison série : un seul message de debug accentué suffisait à faire planter le serveur. Et prévoir le temps d’apprendre : maîtriser la gravure CNC m’a coûté plusieurs jours, d’où le choix de me limiter à trois cartes essentielles.',
    },
    tools: ['LoRa 868 MHz', 'RFID 13.56 MHz', 'Wi-Fi', 'ESP32', 'Raspberry Pi', 'C++', 'Python / Flask', 'InfluxDB', 'SQLite', 'PCB (CNC)', '3D printing'],
    // References, cited in the text as [1]…[4]
    links: [
      { label: { en: 'GitHub repository (code, CAD, 3D)', fr: 'Dépôt GitHub (code, CAO, 3D)' }, href: 'https://github.com/T0maSV/SAE6IOM01' },
      { label: { en: 'Final report (PDF, in French)', fr: 'Rapport final (PDF)' }, href: 'https://github.com/T0maSV/SAE6IOM01/blob/main/VIALON_Thomas-rapport_final.pdf' },
      { label: { en: 'Technical specification (PDF, in French)', fr: 'Cahier des charges technique (PDF)' }, href: 'https://github.com/T0maSV/SAE6IOM01/blob/main/VIALON_CdCT_V1.pdf' },
      { label: { en: 'Quotation (PDF, in French)', fr: 'Devis (PDF)' }, href: 'https://github.com/T0maSV/SAE6IOM01/blob/main/VIALON_Thomas_Devis.pdf' },
    ],
    cover: 'assets/img/projects/connected-parking/cover.jpg',
    // Figures, numbered in this order (Fig. 1, 2…) and cited in the text. A diagram before photos (Class 4).
    figures: [
      { src: 'assets/img/projects/connected-parking/architecture.svg', diagram: true, caption: { en: 'Functional diagram: hardware blocks, links and data flows', fr: 'Schéma fonctionnel : blocs matériels, liaisons et flux de données' } },
      { src: 'assets/img/projects/connected-parking/entrance.jpg', caption: { en: 'Entrance: LCD with free spaces, RFID reader, barrier', fr: 'Entrée : écran des places libres, lecteur RFID, barrière' } },
      { src: 'assets/img/projects/connected-parking/spaces.jpg', caption: { en: 'Spaces with bi-colour LEDs and the LoRa sensor node', fr: 'Places avec LEDs bicolores et nœud capteurs LoRa' } },
      { src: 'assets/img/projects/connected-parking/server-box.jpg', caption: { en: 'Raspberry Pi 3 server and ESP32 boards in their 3D-printed housing', fr: 'Serveur Raspberry Pi 3 et cartes ESP32 dans leur boîtier imprimé en 3D' } },
      { src: 'assets/img/projects/connected-parking/3d-model.jpg', caption: { en: '3D model of the scale model (Shapr3D)', fr: 'Modélisation 3D de la maquette (Shapr3D)' } },
      { src: 'assets/img/projects/connected-parking/gantt.jpg', caption: { en: 'Planning: six phases over seven weeks', fr: 'Planning : six phases sur sept semaines' } },
    ],
  },

  {
    id: 'small-business-network', // validated by the owner on 2026-12-02
    structure: 'IUT de Blois — Université de Tours', // shown in the case study's side box
    origin: 'academic',
    confidential: false,
    period: { start: '2024-05', end: '2024-06' },
    course: {
      en: 'IUT de Blois — BUT Networks & Telecoms, year 1, SAÉ 2.01',
      fr: 'IUT de Blois — BUT Réseaux & Télécoms, 1re année, SAÉ 2.01',
    },
    title: {
      en: 'A small company network: VLANs, VLSM, redundancy and NAT in Packet Tracer',
      fr: 'Le réseau d’une petite entreprise : VLAN, VLSM, redondance et NAT sous Packet Tracer',
    },
    summary: {
      en: 'The complete network of a fictional company, simulated in Cisco Packet Tracer: six VLANs, a layer-3 core, redundant links, internal and public services, and an ISP connection.',
      fr: 'Le réseau complet d’une entreprise fictive, simulé sous Cisco Packet Tracer : six VLAN, un cœur de niveau 3, des liens redondants, des services internes et publics, et un raccordement à un FAI.',
    },
    team: { en: 'Individual project', fr: 'Projet individuel' },

    abstract: {
      en: 'On my own, in about twenty hours of lab sessions, I design and simulate in Cisco Packet Tracer the network of Thovia, a fictional satellite-operations company with six departments. A layer-3 core switch routes between six VLANs on a VLSM addressing plan; redundant uplinks, an EtherChannel, intranet, DNS and DHCP servers, a DMZ and an ISP connection with NAT complete it. Every IPv4 requirement of the brief works in the simulation handed in on 14 June 2024; IPv6 and the written test section are missing.',
      fr: 'Seul, en une vingtaine d’heures de séances, je conçois et simule sous Cisco Packet Tracer le réseau de Thovia, une entreprise fictive d’exploitation de satellites à six services. Un switch de cœur de niveau 3 route entre six VLAN sur un plan d’adressage VLSM ; des liens redondants, un EtherChannel, des serveurs intranet, DNS et DHCP, une DMZ et un raccordement à un FAI avec NAT le complètent. Toutes les exigences IPv4 du cahier des charges fonctionnent dans la simulation rendue le 14 juin 2024 ; l’IPv6 et la partie tests du rapport manquent.',
    },
    context: {
      en: 'SAÉ 2.01, the synthesis project of my first year of BUT Networks & Telecoms at the IUT de Blois (May–June 2024): design the network of a small company from a brief, then deliver a Packet Tracer file and a technical report. Each student invents their own company; mine is Thovia, an operator of satellites and Earth-observation services, on a single site.',
      fr: 'SAÉ 2.01, le projet de synthèse de ma première année de BUT Réseaux & Télécoms à l’IUT de Blois (mai–juin 2024) : concevoir le réseau d’une petite entreprise à partir d’un cahier des charges, puis rendre un fichier Packet Tracer et un rapport technique. Chaque étudiant invente son entreprise ; la mienne est Thovia, opérateur de satellites et de services d’observation de la Terre, sur un seul site.',
    },
    problem: {
      en: 'How can a small company on one site isolate its six departments, survive a link failure, offer internal and public services and reach the Internet safely — with a private addressing plan that wastes as few addresses as possible?',
      fr: 'Comment une petite entreprise sur un seul site peut-elle isoler ses six services, résister à la panne d’un lien, offrir des services internes et publics et accéder à Internet en sécurité — avec un plan d’adressage privé qui gaspille le moins d’adresses possible ?',
    },
    objectives: {
      en: [
        'Several switches with redundancy, and several VLANs.',
        'A private IPv4 addressing plan in VLSM.',
        'A public web server, an intranet server, public and private DNS, and DHCP for some clients.',
        'A connection to an ISP network with its own web and DNS servers and a customer: company PCs reach the ISP website, the ISP reaches the company website.',
        'Every interconnection device secured and managed over SSH from the administrator’s PC.',
      ],
      fr: [
        'Plusieurs switchs en redondance, et plusieurs VLAN.',
        'Un plan d’adressage IPv4 privé en VLSM.',
        'Un serveur web public, un serveur intranet, un DNS public et un DNS privé, et du DHCP pour certains clients.',
        'Un raccordement au réseau d’un FAI avec ses propres serveurs web et DNS et un client : les PC de l’entreprise accèdent au site du FAI, le FAI accède au site de l’entreprise.',
        'Tous les équipements d’interconnexion sécurisés et administrés en SSH depuis le PC de l’administrateur.',
      ],
    },
    role: {
      en: 'I did the whole project alone, including the ISP side: the design and the justification of each choice, the configuration of every switch, router and server in the Cisco command line, and the technical report.',
      fr: 'J’ai réalisé seul l’ensemble du projet, côté FAI compris : la conception et la justification de chaque choix, la configuration de chaque switch, routeur et serveur en ligne de commande Cisco, et le rapport technique.',
    },
    approach: {
      en: [
        { title: 'A star around a layer-3 core', text: 'One building, six departments: a Cisco Catalyst 3650-24PS switch routes between the VLANs at the centre, with one Cisco 2960-24TT layer-2 switch per department. A new workstation only needs a cable to its department switch (Fig. 1, 2).' },
        { title: 'VLSM addressing', text: 'Each subnet is sized to its department: /27 for 15 operators, /28 for 8 engineers, /29 for the three smallest. The five subnets fit in the first 72 addresses of 192.168.0.0/24. The guest VLAN keeps a full /24, so a crowd of visitors never runs out of addresses (Fig. 3).' },
        { title: 'Redundant links', text: 'Every access switch has two uplinks. Spanning Tree blocks the loops and reopens a link when the other fails, with the core forced as root bridge. The administration switch, which serves the intranet, gets an EtherChannel: two links bundled with LACP, the open IEEE standard rather than Cisco’s PAgP.' },
        { title: 'Services in the admin VLAN', text: 'An intranet web server (.59), a private DNS for the thovia.rt zone (.60) and a DHCP server (.61) that serves only the guest Wi-Fi: staff keep fixed addresses, guests are configured automatically, and the gateway 192.168.1.254 is left out of the pool.' },
        { title: 'A DMZ for public servers', text: 'The public web and DNS servers sit in their own subnet, 172.16.0.0/29, on a separate router port: if a public server is compromised, the internal network stays closed.' },
        { title: 'ISP connection and NAT', text: 'I also built the ISP: nine routers in two OSPF areas (backbone and area 1), its web and DNS servers and a customer network. The company’s edge router, a Cisco 2911 with a fibre SFP module, has a default route to it. NAT overload translates the seven private subnets to the router’s public address, and two static PAT rules publish the web server (TCP 80) and the public DNS (UDP 53) (Fig. 4).' },
        { title: 'Secured administration', text: 'SSH only on every router and switch (RSA keys, local accounts), and an extended ACL on the core switch that allows port 22 from the administrator’s PC alone, 192.168.0.58.' },
      ],
      fr: [
        { title: 'Une étoile autour d’un cœur de niveau 3', text: 'Un bâtiment, six services : un switch Cisco Catalyst 3650-24PS route entre les VLAN au centre, avec un switch Cisco 2960-24TT de niveau 2 par service. Ajouter un poste demande un seul câble vers le switch de son service (fig. 1 et 2).' },
        { title: 'Un adressage VLSM', text: 'Chaque sous-réseau est dimensionné pour son service : /27 pour 15 opérateurs, /28 pour 8 ingénieurs, /29 pour les trois plus petits. Les cinq sous-réseaux tiennent dans les 72 premières adresses de 192.168.0.0/24. Le VLAN invités garde un /24 complet, pour ne jamais manquer d’adresses lors d’un afflux de visiteurs (fig. 3).' },
        { title: 'Des liens redondants', text: 'Chaque switch d’accès a deux liens montants. Le Spanning Tree bloque les boucles et rouvre un lien quand l’autre tombe, avec le cœur forcé en pont racine. Le switch d’administration, qui sert l’intranet, a un EtherChannel : deux liens agrégés en LACP, le standard ouvert IEEE plutôt que le PAgP de Cisco.' },
        { title: 'Des services dans le VLAN administration', text: 'Un serveur web intranet (.59), un DNS privé pour la zone thovia.rt (.60) et un serveur DHCP (.61) qui ne sert que le Wi-Fi invités : le personnel garde des adresses fixes, les invités sont configurés automatiquement, et la passerelle 192.168.1.254 est exclue du pool.' },
        { title: 'Une DMZ pour les serveurs publics', text: 'Les serveurs web et DNS publics sont dans leur propre sous-réseau, 172.16.0.0/29, sur un port séparé du routeur : si un serveur public est compromis, le réseau interne reste fermé.' },
        { title: 'Raccordement au FAI et NAT', text: 'J’ai aussi construit le FAI : neuf routeurs répartis en deux aires OSPF (backbone et aire 1), ses serveurs web et DNS et un réseau client. Le routeur de bordure de l’entreprise, un Cisco 2911 avec un module fibre SFP, a une route par défaut vers lui. Le NAT overload traduit les sept sous-réseaux privés vers l’adresse publique du routeur, et deux règles de PAT statique publient le serveur web (TCP 80) et le DNS public (UDP 53) (fig. 4).' },
        { title: 'Une administration sécurisée', text: 'SSH uniquement sur chaque routeur et switch (clés RSA, comptes locaux), et une ACL étendue sur le switch de cœur qui n’autorise le port 22 que depuis le PC de l’administrateur, 192.168.0.58.' },
      ],
    },
    results: {
      en: [
        'Every IPv4 requirement of the brief is configured and works in the Packet Tracer file handed in on 14 June 2024 (Fig. 2, 4).',
        '6 VLANs and 7 private subnets, 3 services in the LAN and 2 in the DMZ, the company website reachable from the ISP.',
        'Two uplinks on every access switch, and an EtherChannel on the intranet link.',
        'Two gaps: IPv6, “strongly appreciated” in the brief, is not done, and the report has no test section — I ran out of time to write it.',
      ],
      fr: [
        'Toutes les exigences IPv4 du cahier des charges sont configurées et fonctionnent dans le fichier Packet Tracer rendu le 14 juin 2024 (fig. 2 et 4).',
        '6 VLAN et 7 sous-réseaux privés, 3 services dans le LAN et 2 dans la DMZ, le site de l’entreprise joignable depuis le FAI.',
        'Deux liens montants sur chaque switch d’accès, et un EtherChannel sur le lien de l’intranet.',
        'Deux manques : l’IPv6, « fortement apprécié » dans le cahier des charges, n’est pas fait, et le rapport n’a pas de partie tests — je n’ai pas eu le temps de la rédiger.',
      ],
    },
    conclusion: {
      en: 'The simulated network answers the brief: departments are isolated, losing one link does not cut a department off, internal and public services are separated, and only the administrator can manage the devices. What I lacked was not the network but the time to document its tests.',
      fr: 'Le réseau simulé répond au cahier des charges : les services sont isolés, la perte d’un lien ne coupe aucun service, les services internes et publics sont séparés, et seul l’administrateur peut gérer les équipements. Ce qui m’a manqué, ce n’est pas le réseau mais le temps de documenter ses tests.',
    },
    perspectives: {
      en: [
        'Add IPv6 in dual stack on every subnet.',
        'Write a test plan with one check per requirement: ping, traceroute, nslookup, NAT tables, SSH refused from any other PC.',
      ],
      fr: [
        'Ajouter l’IPv6 en double pile sur chaque sous-réseau.',
        'Rédiger un plan de tests avec une vérification par exigence : ping, traceroute, nslookup, tables NAT, SSH refusé depuis tout autre PC.',
      ],
    },
    lessons: {
      en: 'Size before you configure: the VLSM table, done first, made every later step — ACLs, NAT, DHCP — straightforward. And write the tests while you build: my network worked, but my report could not prove it. I now apply this in validation, where a test that is not written down does not exist.',
      fr: 'Dimensionner avant de configurer : le tableau VLSM, fait en premier, a rendu simples toutes les étapes suivantes — ACL, NAT, DHCP. Et écrire les tests en construisant : mon réseau fonctionnait, mais mon rapport ne pouvait pas le prouver. Je l’applique aujourd’hui en validation, où un test non écrit n’existe pas.',
    },
    tools: ['Cisco Packet Tracer', 'VLAN 802.1Q', 'VLSM', 'STP', 'EtherChannel LACP', 'OSPF', 'NAT / PAT', 'DNS', 'DHCP', 'SSH · ACL'],
    links: [],
    cover: 'assets/img/projects/small-business-network/cover.png',
    figures: [
      { src: 'assets/img/projects/small-business-network/architecture.svg', diagram: true, caption: { en: 'Functional diagram: core, access layer, services, DMZ and ISP link', fr: 'Schéma fonctionnel : cœur, couche d’accès, services, DMZ et lien FAI' } },
      { src: 'assets/img/projects/small-business-network/vlans.png', caption: { en: 'Packet Tracer topology with the six VLANs', fr: 'Topologie Packet Tracer avec les six VLAN' } },
      { src: 'assets/img/projects/small-business-network/vlsm.png', caption: { en: 'VLSM plan: hosts needed, subnet, mask and usable range per department', fr: 'Plan VLSM : hôtes nécessaires, sous-réseau, masque et plage utilisable par service' } },
      { src: 'assets/img/projects/small-business-network/isp.png', caption: { en: 'Connection to the simulated ISP (OSPF areas 0 and 1) and the DMZ', fr: 'Raccordement au FAI simulé (aires OSPF 0 et 1) et DMZ' } },
    ],
  },
  {
    // ✏️ TO FILL IN — my current N7 project (S5), not finished yet: kept last, local preview only. `placeholder: true` hides this card on the
    //    published site until it is written: remove that line once every [bracket] is replaced.
    id: 'n7-virtual-network',
    structure: 'ENSEEIHT — Toulouse INP', // shown in the case study's side box
    placeholder: true,
    draft: true,
    origin: 'academic',
    confidential: false,
    period: { start: '2026-09', end: null },
    course: { en: 'ENSEEIHT — [course name], S5', fr: 'ENSEEIHT — [nom de l’UE], S5' },
    title: { en: '[Title with keywords: the object, the field, the technologies]', fr: '[Titre avec mots-clés : l’objet, le domaine, les technologies]' },
    summary: {
      en: '[One line for the card: what this fully virtual network does, and with which tools.]',
      fr: '[Une ligne pour la carte : ce que fait ce réseau entièrement virtuel, et avec quels outils.]',
    },
    team: { en: '[Solo / pair / team of N]', fr: '[Seul / binôme / équipe de N]' },
    abstract: {
      en: '[Present tense, results first: the subject, the objectives, the main results with numbers.]',
      fr: '[Au présent, résultats d’abord : le sujet, les objectifs, les principaux résultats chiffrés.]',
    },
    context: { en: '[Course, dates, what was asked.]', fr: '[UE, dates, ce qui était demandé.]' },
    problem: { en: '[The question the project answers, in one or two sentences.]', fr: '[La question à laquelle répond le projet, en une ou deux phrases.]' },
    objectives: { en: ['[Objective 1]', '[Objective 2]'], fr: ['[Objectif 1]', '[Objectif 2]'] },
    role: { en: '[What I did myself.]', fr: '[Ce que j’ai fait moi-même.]' },
    approach: {
      en: [{ title: '[Design choice]', text: '[What I chose, and why.]' }],
      fr: [{ title: '[Choix de conception]', text: '[Ce que j’ai choisi, et pourquoi.]' }],
    },
    results: { en: ['[Result with a number or a delivery]'], fr: ['[Résultat chiffré ou livrable]'] },
    conclusion: { en: '[The answer to the problem.]', fr: '[La réponse à la problématique.]' },
    perspectives: { en: ['[Next step]'], fr: ['[Suite possible]'] },
    tools: ['[Tool 1]', '[Tool 2]'],
    links: [],
    cover: null,
    figures: [], // a functional diagram first, then screenshots: assets/img/projects/n7-virtual-network/
  },
];
