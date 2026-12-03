/**
 * CIVIC ENGAGEMENT — CSR / civic hours.
 * Diploma requirement: 40 h over the engineering degree (FISA). Linked to CAM Semester 5 — Module 2.
 * This section grows over the three years: add each new engagement at the top.
 *
 * status: 'completed' | 'planned'
 * hours: number of hours (completed OR planned, depending on status)
 * photo: { src, alt, credit } — own photo or one from the school's photo club, credited
 *
 * Facts given by the owner on 2026-12-02. The play's description was checked on the
 * company's site (despontsalaplacedesmurs.com) and on Université de Toulouse event pages.
 */
export const civic = {
  target: 40,
  engagements: [
    {
      id: 'clean-walk',
      title: { en: 'Clean Walk in the streets of Toulouse', fr: 'Clean Walk dans les rues de Toulouse' },
      organisation: { en: 'ENSEEIHT student union (AE)', fr: 'AE — Association des élèves de l’ENSEEIHT' },
      date: '2026-09-03',
      time: '14:00 – 17:00',
      hours: 3,
      status: 'completed',
      text: {
        en: 'Three hours picking up litter in the streets of Toulouse with the ENSEEIHT students. Together, we collected several kilos of waste.',
        fr: 'Trois heures à ramasser des déchets dans les rues de Toulouse avec les étudiants de l’ENSEEIHT. Ensemble, nous avons récolté plusieurs kilos de déchets.',
      },
      photo: {
        src: 'assets/img/civic/clean-walk.jpg',
        alt: { en: 'A gloved hand picking up cigarette butts along a wall', fr: 'Une main gantée ramasse des mégots le long d’un mur' },
        credit: { en: 'Photo: Photo7, ENSEEIHT photography association', fr: 'Photo : Photo7, association photo de l’ENSEEIHT' },
      },
    },
    {
      id: 'king-kong',
      title: { en: 'Interactive play: “Le Procès de King-Kong”', fr: 'Théâtre interactif : « Le Procès de King-Kong »' },
      organisation: { en: 'Des ponts à la place des murs company, at ENSEEIHT', fr: 'Compagnie Des ponts à la place des murs, à l’ENSEEIHT' },
      date: '2026-08-31',
      time: '18:00 – 21:00',
      hours: 3,
      status: 'completed',
      text: {
        en: 'An interactive play staged as a people’s tribunal: the audience is the jury and weighs three cases from student life. Spectators can step in, take sides and debate. It opened a discussion on sexist and sexual violence, harassment and discrimination, and on how hard it is to tell a victim from an accomplice or a bystander.',
        fr: 'Une pièce interactive mise en scène comme un tribunal populaire : le public est le jury et examine trois affaires de vie étudiante. Les spectateurs peuvent intervenir, prendre position et débattre. Elle a ouvert un échange sur les violences sexistes et sexuelles, le harcèlement et les discriminations, et sur la difficulté de distinguer victime, complice ou simple témoin.',
      },
      photo: {
        src: 'assets/img/civic/tribunal.svg',
        alt: { en: 'Illustration: scales of justice above an audience that votes, as in a people’s tribunal', fr: 'Illustration : une balance de la justice au-dessus d’un public qui vote, comme dans un tribunal populaire' },
      },
    },
  ],
};
