// CV (page À propos), dans les 3 langues. Le plus récent en premier.
import type { L } from '../i18n';
type Item = { date: L; text: L };

export const experience: Item[] = [
  {
    date: { fr: "Juillet 2024 – aujourd'hui", en: 'July 2024 – today', es: 'Julio 2024 – hoy' },
    text: {
      fr: "Designer UX/UI chez Jumanji Studio, start-up studio à impact. Prototypes, design systems, entretiens utilisateurs, tests d'utilisabilité et design de sites web.",
      en: 'UX/UI designer at Jumanji Studio, an impact start-up studio. Prototypes, design systems, user interviews, usability testing and website design.',
      es: 'Diseñadora UX/UI en Jumanji Studio, start-up studio de impacto. Prototipos, design systems, entrevistas a usuarios, tests de usabilidad y diseño web.',
    },
  },
  {
    date: { fr: "Janvier 2023 – aujourd'hui", en: 'January 2023 – today', es: 'Enero 2023 – hoy' },
    text: {
      fr: 'Freelance en design UX/UI, graphisme et création de contenus, pour Beyond Growth et des clients privés. Paris · Barcelone.',
      en: 'Freelance UX/UI design, graphic design and content creation, for Beyond Growth and private clients. Paris · Barcelona.',
      es: 'Freelance en diseño UX/UI, diseño gráfico y creación de contenidos, para Beyond Growth y clientes privados. París · Barcelona.',
    },
  },
  {
    date: { fr: 'Janvier 2024 – juin 2024', en: 'January 2024 – June 2024', es: 'Enero 2024 – junio 2024' },
    text: {
      fr: "Responsable communication chez brain.storm. Design UX/UI et création de l'identité visuelle. Barcelone.",
      en: 'Communication manager at brain.storm. UX/UI design and visual identity creation. Barcelona.',
      es: 'Responsable de comunicación en brain.storm. Diseño UX/UI y creación de la identidad visual. Barcelona.',
    },
  },
  {
    date: { fr: 'Mai 2022 – décembre 2022', en: 'May 2022 – December 2022', es: 'Mayo 2022 – diciembre 2022' },
    text: {
      fr: 'Designer graphique et digital chez Artex, The Alchemy of Art & Finance. Conception visuelle, webdesign, supports internes et externes. Paris.',
      en: 'Graphic and digital designer at Artex, The Alchemy of Art & Finance. Visual design, web design, internal and external materials. Paris.',
      es: 'Diseñadora gráfica y digital en Artex, The Alchemy of Art & Finance. Diseño visual, diseño web, soportes internos y externos. París.',
    },
  },
  {
    date: { fr: 'Février 2022 – avril 2022', en: 'February 2022 – April 2022', es: 'Febrero 2022 – abril 2022' },
    text: {
      fr: "Designer graphique pour le collectif artistique et engagé Minuit 12, lauréat du programme Créart'UP soutenu par la Ville de Paris. Paris.",
      en: "Graphic designer for Minuit 12, a committed art collective and winner of the Créart'UP programme backed by the City of Paris. Paris.",
      es: "Diseñadora gráfica para el colectivo artístico y comprometido Minuit 12, ganador del programa Créart'UP apoyado por el Ayuntamiento de París. París.",
    },
  },
  {
    date: { fr: 'Juillet 2021 – janvier 2022', en: 'July 2021 – January 2022', es: 'Julio 2021 – enero 2022' },
    text: {
      fr: "Designer graphique et designer d'expérience junior chez Choregraphy – We Design Experience. Paris.",
      en: 'Junior graphic and experience designer at Choregraphy – We Design Experience. Paris.',
      es: 'Diseñadora gráfica y de experiencia junior en Choregraphy – We Design Experience. París.',
    },
  },
];

export const education: Item[] = [
  {
    date: { fr: 'Octobre 2023 – juin 2024', en: 'October 2023 – June 2024', es: 'Octubre 2023 – junio 2024' },
    text: {
      fr: 'Master en Digital Experience Design, BAU, Barcelone (en espagnol).',
      en: "Master's in Digital Experience Design, BAU, Barcelona (taught in Spanish).",
      es: 'Máster en Digital Experience Design, BAU, Barcelona (en español).',
    },
  },
  {
    date: { fr: 'Septembre 2016 – juin 2021', en: 'September 2016 – June 2021', es: 'Septiembre 2016 – junio 2021' },
    text: {
      fr: 'Master en design graphique et digital, Directrice artistique junior, ECV Paris (en français).',
      en: "Master's in graphic and digital design, Junior art director, ECV Paris (taught in French).",
      es: 'Máster en diseño gráfico y digital, Directora de arte junior, ECV París (en francés).',
    },
  },
  {
    date: { fr: 'Septembre 2019 – décembre 2019', en: 'September 2019 – December 2019', es: 'Septiembre 2019 – diciembre 2019' },
    text: {
      fr: "Semestre d'échange en design graphique et digital, Design School Kolding (DSKD), Danemark (en anglais).",
      en: 'Exchange semester in graphic and digital design, Design School Kolding (DSKD), Denmark (taught in English).',
      es: 'Semestre de intercambio en diseño gráfico y digital, Design School Kolding (DSKD), Dinamarca (en inglés).',
    },
  },
];

export const other: Item[] = [
  {
    date: { fr: 'Mars 2022 – septembre 2023', en: 'March 2022 – September 2023', es: 'Marzo 2022 – septiembre 2023' },
    text: {
      fr: "Cours d'espagnol et de catalan à Expanish School, World Class et CPNL, Barcelone.",
      en: 'Spanish and Catalan classes at Expanish School, World Class and CPNL, Barcelona.',
      es: 'Clases de español y catalán en Expanish School, World Class y CPNL, Barcelona.',
    },
  },
  {
    date: { fr: '2015 – 2019', en: '2015 – 2019', es: '2015 – 2019' },
    text: {
      fr: 'Animatrice de colonies de vacances (été et hiver) avec VIVA, IGESA et des centres de loisirs, France.',
      en: 'Summer and winter camp leader with VIVA, IGESA and leisure centres, France.',
      es: 'Monitora de colonias de vacaciones (verano e invierno) con VIVA, IGESA y centros de ocio, Francia.',
    },
  },
];
