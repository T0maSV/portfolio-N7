/**
 * CAREER — the tab that weighs the most. Three mandatory items:
 *   1. One real job ad + CV + cover letter tailored to it (EN AND FR)
 *   2. LinkedIn profile, up to date, current position = apprentice, linked from here
 *   3. Two My Job Glasses interviews — who, why, what you learnt
 *      (outside your family, your apprenticeship supervisor and your team)
 *
 * Put your files in assets/docs/ and set the `href` values below.
 * A `null` href renders a disabled tile (never a dead link).
 */
import { logos } from './profile.js';

export const career = {
  /* ---------- 1. Target job ad ---------- */
  jobAd: {
    // Real ad (Wizbii, saved 2026-11-29); the three reasons validated by the owner on 2026-12-02
    title: {
      en: 'Integration / Validation / Deployment Engineer — Private 4G/LTE Radio Network',
      fr: 'Ingénieur Intégration / Validation / Déploiement — Réseau Radio Privée 4G/LTE',
    },
    company: 'Thales SIX GTS France',
    location: { en: 'Vélizy-Villacoublay (78), France', fr: 'Vélizy-Villacoublay (78), France' },
    contract: { en: 'Permanent contract (CDI), Master’s level', fr: 'CDI, Bac+5' },
    savedOn: '2026-11-29',
    url: 'https://www.wizbii.com/company/thales-six-gts-france-s-a-s/job/ingenieur-integration-validation-deploiement-reseau-radio-privee-4g-lte-h-f',
    pdf: 'assets/docs/Job_ad.pdf', // saved copy: the online ad expires
    screenshot: null,
    why: {
      en: [
        'It is the integration and validation work I already do as an apprentice, in the same company.',
        'The project renews a private 4G/5G radio network for defence and security: my field, and a step towards 5G.',
        'It asks for significant integration and validation experience: my three years of apprenticeship will be that experience.',
      ],
      fr: [
        'C’est le travail d’intégration et de validation que je fais déjà en apprentissage, dans la même entreprise.',
        'Le projet rénove un réseau radio privé 4G/5G pour la défense et la sécurité : mon domaine, et une étape vers la 5G.',
        'Elle demande une expérience significative en intégration et validation : mes trois ans d’apprentissage seront cette expérience.',
      ],
    },
    keywords: ['4G/LTE', '4G/5G private radio network', 'Integration & validation', 'Deployment to end users', 'COTS router configuration', 'Secure IP', 'Technical documentation', 'Subcontractor coordination'],
  },

  /* ---------- Application documents (tailored to the ad) ---------- */
  documents: [
    { id: 'cv-en', kind: 'cv', lang: 'EN', href: 'assets/docs/CV_EN.pdf' },
    { id: 'cv-fr', kind: 'cv', lang: 'FR', href: 'assets/docs/CV_FR.pdf' },
    { id: 'letter-en', kind: 'letter', lang: 'EN', href: 'assets/docs/Cover_letter_EN.pdf' },
    { id: 'letter-fr', kind: 'letter', lang: 'FR', href: 'assets/docs/Lettre_motivation_FR.pdf' },
    { id: 'job-ad', kind: 'jobAd', lang: 'FR', href: 'assets/docs/Job_ad.pdf' },
  ],

  /* ---------- 2. LinkedIn ---------- */
  linkedin: {
    // The URL itself lives in profile.links.linkedin
    headline: {
      en: 'IVVQ Engineer Apprentice — 4G/5G Private Networks @ Thales | Engineering student @ ENSEEIHT',
      fr: 'Apprenti Ingénieur IVVQ — Réseaux privés 4G/5G @ Thales | Élève ingénieur @ ENSEEIHT',
    },
  },

  /* ---------- Experience (apprenticeship = professional experience) ---------- */
  experience: [
    {
      company: 'Thales — SIX GTS France',
      logo: logos.thales,
      role: { en: 'IVVQ Engineer apprentice — 4G/5G Private Network Solutions', fr: 'Apprenti ingénieur IVVQ — Solutions Réseaux Privés 4G/5G' },
      official: 'Apprenti Ingénieur Intégration 5G',
      period: { start: '2026-09', end: null },
      // GPS readout under each entry (city level) — also placed on the coverage map
      place: { name: 'Gennevilliers (92)', lat: 48.9333, lon: 2.2939 },
      // RULE (owner, 2026-12-01): no Thales activity, product or mission is described, on the portfolio
      // or on LinkedIn (the teacher knows). Only the skills learnt and used are listed.
      missions: {
        en: [
          {
            title: 'Skills learnt and used',
            items: [
              'Integration, verification and validation (IVVQ) methods applied to 4G/5G networks',
              'Conformity validation and issue reporting',
              'Test bench set-up in a radio lab',
              'Server installation and configuration, automated with install scripts',
            ],
          },
        ],
        fr: [
          {
            title: 'Compétences acquises et mobilisées',
            items: [
              'Méthodes d’intégration, de vérification et de validation (IVVQ) appliquées aux réseaux 4G/5G',
              'Validation de conformité et remontée d’anomalies',
              'Montage de bancs de test en laboratoire radio',
              'Installation et configuration de serveurs, automatisées par scripts d’installation',
            ],
          },
        ],
      },
      tools: ['4G/5G', 'Integration & validation', 'Test benches', 'Server set-up', 'Scripting'],
    },
    {
      // Owner's wording (2026-12-01), same as on LinkedIn
      company: 'EDF — CNPE Saint-Laurent-des-Eaux',
      role: { en: 'Telecom Operations Apprentice', fr: 'Apprenti Pilote d’Exploitation Télécom' },
      period: { start: '2024-09', end: '2026-08' },
      place: { name: 'Saint-Laurent-Nouan (41)', lat: 47.72, lon: 1.5778 },
      // A mission can be a plain line, or { title, text } / { title, items: [...] } for a titled group
      missions: {
        en: [
          'Apprentice in the DIGIT team of the Saint-Laurent-des-Eaux nuclear power plant.',
          'Site lead for the national industrial IoT project: roll-out and extension of a LoRaWAN infrastructure on a nuclear site.',
          'Real-time dashboards for the local monitoring of the IoT installations.',
          'Operation and maintenance of the private 4G LTE network and of the telecom systems run on the plant.',
        ],
        fr: [
          'Alternant au sein de l’équipe DIGIT de la centrale nucléaire de Saint-Laurent-des-Eaux.',
          'Référent site du projet national IoT industriel : déploiement et extension d’une infrastructure LoRaWAN en milieu nucléaire.',
          'Création de tableaux de bord temps réel pour la supervision locale des installations IoT.',
          'Maintien en conditions opérationnelles du réseau privé 4G LTE et des systèmes télécoms gérés sur la centrale.',
        ],
      },
      tools: ['LoRaWAN', 'Private 4G LTE', 'Elastic', 'SIM'],
    },
  ],

  education: [
    {
      school: 'ENSEEIHT — Toulouse INP',
      logo: logos.enseeiht,
      degree: {
        en: 'Engineering degree, apprenticeship track (FISA) — Digital Sciences department (SN)',
        fr: 'Diplôme d’ingénieur par apprentissage (FISA) — Département Sciences du Numérique (SN)',
      },
      period: { start: '2026-09', end: '2029-09' },
      place: { name: 'Toulouse (31)', lat: 43.6047, lon: 1.4442 },
      // The specialty (evaluation: "the specialty you are aiming for"), moved here from Projects by the owner on 2026-12-02
      // S9 option chosen by the owner on 2026-12-06 (S9 is spent at N7: internal mobility happens on company time)
      specialty: {
        title: { en: 'S9 option: Embedded Systems and Industrial IoT', fr: 'Option S9 : Systèmes embarqués et IoT industriel' },
        text: {
          en: 'My track at N7 is Computer Science and Telecommunications. For my ninth semester, I am aiming for the Embedded Systems and Industrial IoT option: it follows on from my BUT and the LoRaWAN network I worked on at EDF, it matches what I like to build, and it strengthens skills that stay useful for my professional project.',
          fr: 'Ma filière à l’N7 est Informatique et Télécommunications. Pour mon semestre 9, je vise l’option Systèmes embarqués et IoT industriel : elle prolonge mon BUT et le réseau LoRaWAN sur lequel j’ai travaillé chez EDF, elle correspond à ce que j’aime construire, et elle consolide des compétences qui restent utiles pour mon projet professionnel.',
        },
        others: {
          en: 'Other options: Software Systems · Big Data Infrastructure and IoT · Cybersecurity (TLS-SEC)',
          fr: 'Autres options : Systèmes logiciels · Infrastructure du big data et IoT · Cybersécurité (TLS-SEC)',
        },
      },
    },
    {
      school: 'IUT de Blois — Université de Tours',
      degree: {
        en: 'BUT Networks & Telecommunications — IoT & Mobility track (apprenticeship at EDF)',
        fr: 'BUT Réseaux & Télécommunications — parcours Internet des Objets et Mobilité (alternance EDF)',
      },
      period: { start: '2023-09', end: '2026-08' },
      place: { name: 'Blois (41)', lat: 47.5861, lon: 1.3359 },
    },
    {
      school: 'INSA Centre Val de Loire — Blois',
      degree: { en: 'Engineering foundation year (STPI)', fr: 'Sciences et techniques pour l’ingénieur (STPI)' },
      period: { start: '2022-09', end: '2023-07' },
      place: { name: 'Blois (41)', lat: 47.5861, lon: 1.3359 },
    },
    {
      school: 'Lycée Émile Zola — Châteaudun',
      degree: {
        en: 'French Baccalauréat (maths, physics-chemistry, advanced maths) — with honours',
        fr: 'Baccalauréat général (mathématiques, physique-chimie, maths expertes) — mention Bien',
      },
      period: { start: '2019-09', end: '2022-07' },
      place: { name: 'Châteaudun (28)', lat: 48.0708, lon: 1.3386 },
    },
  ],

  /* ---------- 3. My Job Glasses interviews ---------- */
  interviews: [
    {
      // Real interview (owner, 2026-12-02). The professional agreed to be named on the portfolio.
      // Kept out: his political views and figures about his client's teams (not mine to publish).
      // validated by the owner on 2026-12-02
      name: 'Samuel Duran',
      role: { en: 'DevSecOps Engineer (formerly systems administrator)', fr: 'Ingénieur DevSecOps (anciennement administrateur systèmes)' },
      company: { en: 'Senior Consultant at Devoteam, on assignment at MACIF', fr: 'Consultant senior chez Devoteam, en mission à la MACIF' },
      profile: 'https://app.myjobglasses.com/professionals/5d909459a4d0a3579e3a24ee',
      date: '2026-12-01',
      why: {
        en: 'His profile was not close to mine at first sight, and that is why I chose him: I wanted to discover his job, how he sees AI changing it, and what advice he would give an apprentice. AI will change the way everyone in IT works.',
        fr: 'Son profil n’était pas proche du mien au premier regard, et c’est pour ça que je l’ai choisi : je voulais découvrir son métier, son regard sur l’évolution de ce métier avec l’IA, et ses conseils pour un apprenti. L’IA va changer nos manières de travailler dans toute l’informatique.',
      },
      learnt: {
        en: [
          'His days are split between meetings, where he answers technical questions as tech lead for three development teams, and hands-on DevOps work: debugging, scripting and reading a lot of logs.',
          'The skills that matter: Linux, shell scripting, containers and orchestration (Docker, Kubernetes), automation (Ansible, Terraform), Git workflows and CI/CD, and now piloting LLM agents.',
          'AI is already changing the job market: companies use it to hire fewer juniors, seniors are pushed towards piloting AI agents, and recruiters look at experience first.',
          'Kubernetes is best learnt in production; at home, the closest thing is an automated homelab where CI/CD deploys your own services onto a cluster.',
        ],
        fr: [
          'Ses journées se partagent entre des réunions, où il répond aux questions techniques comme leader technique de trois équipes de développement, et le travail DevOps : débogage, scripts et beaucoup de lecture de logs.',
          'Les compétences qui comptent : Linux, scripts shell, conteneurs et orchestration (Docker, Kubernetes), automatisation (Ansible, Terraform), Git et CI/CD, et désormais le pilotage d’agents LLM.',
          'L’IA change déjà le marché de l’emploi : les entreprises s’en servent pour recruter moins de juniors, les seniors sont poussés vers le pilotage d’agents IA, et les recruteurs regardent d’abord l’expérience.',
          'Kubernetes s’apprend surtout en production ; chez soi, le plus proche est un homelab automatisé où la CI/CD déploie ses propres services sur un cluster.',
        ],
      },
      impact: {
        en: 'It confirmed that I need to prepare for AI now to stay attractive in a job market that moves fast. It also showed me that my years of apprenticeship are my best asset with recruiters, who look at experience first.',
        fr: 'Cet échange m’a confirmé qu’il faut se préparer dès maintenant à l’IA pour rester attractif sur un marché de l’emploi qui évolue très vite. Il m’a aussi montré que mes années d’alternance sont mon meilleur atout face à des recruteurs qui regardent d’abord l’expérience.',
      },
    },
    {
      // Real interview (owner's notes, 2026-12-04); his public My Job Glasses profile filled in the role.
      // Kept out: his personal reasons and his views on other employers.
      name: 'Thanusan Ramesh',
      role: { en: 'Validation and Integration Lead for the Cab-radio system', fr: 'Responsable validation et intégration du système Cabradio' },
      company: { en: 'SNCF Réseau', fr: 'SNCF Réseau' },
      profile: 'https://app.myjobglasses.com/professionals/651141b16bdf3300b8d0d68d',
      date: '2026-12-04',
      why: {
        en: 'A path very close to mine: networks and telecoms up to a bachelor’s degree, then computer science; a 4G/5G mobile network validation engineer, now validation lead for the on-board radio that train drivers use. I wanted to understand how he moved from IVVQ engineer to lead.',
        fr: 'Un parcours très proche du mien : réseaux et télécoms jusqu’à bac+3, puis l’informatique ; ingénieur validation réseau mobile 4G/5G, aujourd’hui responsable de la validation de la radio embarquée des conducteurs de train. Je voulais comprendre comment il est passé d’ingénieur IVVQ à responsable.',
      },
      learnt: {
        en: [
          'His path: an apprenticeship at Orange in transmission networks; Orange hired him before he finished his studies, then a talent programme took him to an engineering degree, in computer science. He then became a 4G/5G IVVQ engineer and stayed nine years at Orange before joining SNCF Réseau.',
          'As validation lead, he runs the lab, signs off the validation phases with the project manager and writes the test sheets. His advice: learn to build expertise fast, do not stay on one technology for life, and always prepare your departure by leaving your documents and training your successor.',
          'Telecom recruitment is getting tighter: operators change strategy, cut staff and send work abroad. AI will change IVVQ: it is a new tool to learn, it helps to turn written requirements into tests, but it must be used with care, and it is not what will set people apart.',
          'To stand out: technology watch on every field and on the markets you aim for (he even contributes to Wikipedia from his), soft skills, which matter almost more than anything today for employability, personal projects, and a CV that shows what you understood of the job. An IVVQ engineer has limited room to grow: the next step is validation lead.',
        ],
        fr: [
          'Son parcours : une alternance chez Orange dans les réseaux de transmission ; Orange l’a embauché avant la fin de ses études, puis un programme talents l’a mené au diplôme d’ingénieur, en informatique. Il est ensuite devenu ingénieur IVVQ 4G/5G et a passé neuf ans chez Orange avant de rejoindre SNCF Réseau.',
          'Comme responsable validation, il gère le laboratoire, valide les phases de validation avec le chef de projet et rédige les fiches de test. Ses conseils : apprendre à monter vite en compétence, ne pas rester sur une seule technologie toute sa vie et toujours préparer son départ en laissant ses documents et en formant son successeur.',
          'Le recrutement dans les télécoms se tend : les opérateurs changent de stratégie, réduisent leurs effectifs et externalisent à l’étranger. L’IA va transformer l’IVVQ : c’est un nouvel outil à apprendre, elle aide à transformer des exigences rédigées en tests, mais s’utilise avec prudence, et ce n’est pas elle qui démarquera les gens.',
          'Pour se démarquer : une veille technologique sur tous les domaines et sur les marchés visés (il contribue même à Wikipédia à partir de la sienne), les soft skills, presque plus importantes que tout aujourd’hui pour l’employabilité, des projets personnels, et un CV qui montre ce qu’on a compris du poste. Un ingénieur IVVQ a peu de perspectives d’évolution : l’étape suivante est responsable validation.',
        ],
      },
      impact: {
        en: 'It confirmed that IVVQ is a good base to build a career, but that I must not stay in one field: I will keep widening my skills. Since IVVQ alone offers little room to grow, I aim for validation lead and beyond. Learning to work with AI supports my choice of an internal mobility at Thales cortAIx, and his advice on technology watch backs up what I already do.',
        fr: 'Cet échange m’a confirmé que l’IVVQ est une bonne base pour construire sa carrière, mais qu’il ne faut pas rester sur un seul domaine : je vais continuer à diversifier mes compétences. Comme l’IVVQ seule offre peu d’évolution, je vise le poste de responsable validation, puis au-delà. Développer mes compétences en IA conforte mon choix d’une mobilité interne chez Thales cortAIx, et ses conseils sur la veille technologique confortent ce que je fais déjà.',
      },
    },
  ],
};
