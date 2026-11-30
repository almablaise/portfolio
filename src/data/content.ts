// Textes des pages Accueil, À propos et Mes projets, dans les 3 langues.
import type { L } from '../i18n';

export const home = {
  title: { fr: 'À la recherche d’un UX/UI designer ?', en: 'Looking for a UX/UI designer?', es: '¿Buscas una diseñadora UX/UI?', ca: 'Busques una dissenyadora UX/UI?' } as L,
  introShort: {
    fr: "Tu es sur la bonne page ! Je suis Alma, designer d'expérience pour des start-ups de l'innovation et de l'impact positif. Avec un background en direction artistique, je t'accompagne de la recherche UX à la mise en ligne de ton site...",
    en: "You're in the right place! I'm Alma, an experience designer for innovation and positive-impact start-ups. With a background in art direction, I support you from UX research to putting your website online...",
    es: '¡Estás en la página correcta! Soy Alma, diseñadora de experiencia para start-ups de innovación y de impacto positivo. Con experiencia en dirección de arte, te acompaño desde la investigación UX hasta la publicación de tu web...',
    ca: "Ets a la pàgina correcta! Soc l'Alma, dissenyadora d'experiència per a start-ups d'innovació i d'impacte positiu. Amb experiència en direcció d'art, t'acompanyo des de la recerca UX fins a la publicació de la teva web...",
  } as L,
  introLong: {
    fr: "Tu es sur la bonne page ! Je suis Alma, designer d'expérience pour des start-ups de l'innovation et de l'impact positif, à l'international. Avec un background en direction artistique, aujourd'hui je t'accompagne : de la recherche UX et des entretiens utilisateurs à la création de design system, puis à la production de site. Je touche à tout, je jongle entre croquis à la main et IA, je m'adapte, j'apprends et j'évolue en même temps que notre monde !",
    en: "You're in the right place! I'm Alma, an experience designer for innovation and positive-impact start-ups, working internationally. With a background in art direction, today I support you: from UX research and user interviews to building a design system, then producing your website. I do a bit of everything: I juggle hand sketches and AI, I adapt, I learn and I evolve along with our world!",
    es: '¡Estás en la página correcta! Soy Alma, diseñadora de experiencia para start-ups de innovación y de impacto positivo, a nivel internacional. Con experiencia en dirección de arte, hoy te acompaño: desde la investigación UX y las entrevistas a usuarios hasta la creación del design system, y después la producción de la web. Toco de todo, combino bocetos a mano e IA, me adapto, aprendo y evoluciono al mismo ritmo que nuestro mundo.',
    ca: "Ets a la pàgina correcta! Soc l'Alma, dissenyadora d'experiència per a start-ups d'innovació i d'impacte positiu, a escala internacional. Amb experiència en direcció d'art, avui t'acompanyo: des de la recerca UX i les entrevistes a usuaris fins a la creació del design system, i després la producció de la web. Toco de tot, combino esbossos a mà i IA, m'adapto, aprenc i evoluciono al mateix ritme que el nostre món!",
  } as L,
  cta: { fr: 'Tu as un projet ? Parlons-en !', en: 'Got a project? Let’s talk!', es: '¿Tienes un proyecto? ¡Hablemos!', ca: 'Tens un projecte? Parlem-ne!' } as L,
  badges: { ux: 'UX<br/>design', ui: 'UI<br/>design', graphic: 'Graphic<br/>design' },
  hello: { fr: "Hello, c'est Alma !", en: "Hello, it's Alma!", es: '¡Hola, soy Alma!', ca: "Hola, soc l'Alma!" } as L,
  helloText: {
    fr: [
      "J'ai vécu et étudié en France, en Hongrie, au Danemark et aujourd'hui en Espagne. Ces expériences m'ont appris à m'adapter à chaque environnement et à chaque langue.",
      "Pour moi, un bon design écoute, observe et répond vraiment aux besoins des personnes. C'est ce qui me pousse vers deux types de projets : les projets innovants, qui remettent en question notre façon de voir le monde, et les projets à impact positif, qui lui donnent du sens. Ma méthode : d'abord la réflexion humaine. Je travaille en équipe, je dessine des schémas et des croquis pour comprendre. Ensuite, j'approfondis et je développe, avec l'aide de l'IA. J'apprends en continu les nouvelles technologies et mises à jour pour suivre un monde qui change vite. Mais je n'oublie jamais la base, celle qui vient de l'âme : le fait main et la réflexion sur papier.",
    ],
    en: [
      "I've lived and studied in France, Hungary, Denmark and now Spain. These experiences taught me to adapt to every environment and every language.",
      'For me, good design listens, observes and truly answers people’s needs. That’s what draws me to two kinds of projects: innovative ones, which challenge the way we see the world, and positive-impact ones, which give it meaning. My method: human thinking first. I work as a team, I draw diagrams and sketches to understand. Then I go deeper and build, with the help of AI. I keep learning new technologies and updates to keep up with a fast-changing world. But I never forget the basics, the ones that come from the soul: handmade work and thinking on paper.',
    ],
    es: [
      'He vivido y estudiado en Francia, Hungría, Dinamarca y hoy en España. Estas experiencias me enseñaron a adaptarme a cada entorno y a cada idioma.',
      'Para mí, un buen diseño escucha, observa y responde de verdad a las necesidades de las personas. Eso me lleva hacia dos tipos de proyectos: los innovadores, que cuestionan nuestra forma de ver el mundo, y los de impacto positivo, que le dan sentido. Mi método: primero la reflexión humana. Trabajo en equipo, dibujo esquemas y bocetos para entender. Después profundizo y desarrollo, con ayuda de la IA. Aprendo continuamente las nuevas tecnologías y actualizaciones para seguir un mundo que cambia rápido. Pero nunca olvido lo básico, lo que viene del alma: lo hecho a mano y la reflexión en papel.',
    ],
    ca: [
      "He viscut i estudiat a França, Hongria, Dinamarca i avui a Espanya. Aquestes experiències m'han ensenyat a adaptar-me a cada entorn i a cada idioma.",
      "Per a mi, un bon disseny escolta, observa i respon de veritat a les necessitats de les persones. Això em porta cap a dos tipus de projectes: els innovadors, que qüestionen la nostra manera de veure el món, i els d'impacte positiu, que li donen sentit. El meu mètode: primer, la reflexió humana. Treballo en equip, dibuixo esquemes i esbossos per entendre. Després aprofundeixo i desenvolupo, amb l'ajuda de la IA. Aprenc contínuament les noves tecnologies i actualitzacions per seguir un món que canvia ràpid. Però no oblido mai la base, el que ve de l'ànima: el fet a mà i la reflexió sobre paper.",
    ],
  } as L<string[]>,
  helloBadges: {
    fr: ['International', 'Innovation', 'Positive<br/>Impact'],
    en: ['International', 'Innovation', 'Positive<br/>Impact'],
    es: ['Internacional', 'Innovación', 'Impacto<br/>positivo'],
    ca: ['Internacional', 'Innovació', 'Impacte<br/>positiu'],
  } as L<string[]>,
};

// Diapos du bloc « Projets » de l'accueil (photos en grand)
export const slides = [
  { slug: 'homecycle', img: '/images/home/slide-homecycle.jpg', title: 'HomeCycle, 2025', badge: 'UX/UI<br/>Design' },
  { slug: 'capsule-club', img: '/images/home/slide-capsule.jpg', title: 'Capsule Club, 2025', badge: 'UX/UI<br/>ID visuelle' },
  { slug: 'jumanji-studio', img: '/images/home/slide-jumanji.jpg', title: 'Jumanji Studio, 2025', badge: 'UX/UI<br/>ID visuelle' },
  { slug: 'gaiaconnect', img: '/images/home/slide-gaia.jpg', title: 'Gaia Connect, 2025', badge: 'UX/UI<br/>Design' },
  { slug: 'marion-cas', img: '/images/home/slide-marion.jpg', title: 'Marion Cas, 2025', badge: 'Web &<br/>ID visuelle' },
  // Affichée seulement quand AllRide est en ligne (draft retiré dans projects.ts)
  { slug: 'allride', img: '/images/home/slide-allride.jpg', title: 'AllRide, 2024', badge: 'UX/UI<br/>Design' },
];

export const about = {
  title: { fr: "Moi, c'est Alma", en: "I'm Alma", es: 'Soy Alma', ca: "Soc l'Alma" } as L,
  intro: {
    fr: [
      "Je suis designer UX/UI et graphiste, française, installée à Barcelone. J'ai étudié et travaillé en France, en Hongrie, au Danemark et en Espagne. Ce parcours m'a appris à m'adapter vite et à travailler avec des personnes très différentes.",
      'Je travaille surtout sur des projets à impact. Pour moi, un bon design doit d’abord être utile, pour les gens comme pour la planète.',
      "J'aime le travail en équipe et les retours francs. C'est souvent en échangeant qu'on trouve les meilleures idées.",
      "En dehors du travail, je dessine, je prends des photos et je visite beaucoup de musées. J'ai besoin de m'inspirer pour créer. Et dès que je peux, je pars randonner dans la nature.",
    ],
    en: [
      "I'm a French UX/UI and graphic designer based in Barcelona. I've studied and worked in France, Hungary, Denmark and Spain. This path taught me to adapt quickly and to work with very different people.",
      'I mostly work on impact projects. For me, good design must first be useful, for people as well as for the planet.',
      'I love teamwork and honest feedback. The best ideas often come from talking things through.',
      'Outside of work, I draw, take pictures and visit lots of museums. I need inspiration to create. And whenever I can, I go hiking in nature.',
    ],
    es: [
      'Soy diseñadora UX/UI y gráfica, francesa, afincada en Barcelona. He estudiado y trabajado en Francia, Hungría, Dinamarca y España. Este recorrido me enseñó a adaptarme rápido y a trabajar con personas muy distintas.',
      'Trabajo sobre todo en proyectos de impacto. Para mí, un buen diseño debe ser útil ante todo, para las personas y para el planeta.',
      'Me gusta el trabajo en equipo y el feedback sincero. Las mejores ideas suelen salir del intercambio.',
      'Fuera del trabajo, dibujo, hago fotos y visito muchos museos. Necesito inspirarme para crear. Y siempre que puedo, me voy de excursión a la naturaleza.',
    ],
    ca: [
      "Soc dissenyadora UX/UI i gràfica, francesa, establerta a Barcelona. He estudiat i treballat a França, Hongria, Dinamarca i Espanya. Aquest recorregut m'ha ensenyat a adaptar-me ràpid i a treballar amb persones molt diferents.",
      "Treballo sobretot en projectes d'impacte. Per a mi, un bon disseny ha de ser útil abans de res, per a les persones i per al planeta.",
      "M'agrada el treball en equip i el feedback sincer. Les millors idees sovint surten de l'intercanvi.",
      "Fora de la feina, dibuixo, faig fotos i visito molts museus. Necessito inspirar-me per crear. I sempre que puc, me'n vaig d'excursió a la natura.",
    ],
  } as L<string[]>,
  catalanNote: { fr: '*pas encore complètement fluide, mais ça avance !', en: '*not fully fluent yet, but getting there!', es: '*todavía no del todo fluido, ¡pero avanza!', ca: '*encara no del tot fluid, però avança!' } as L,
  values: {
    fr: ['Économie circulaire', 'Impact +', 'Environnement', 'Innovation'],
    en: ['Circular economy', 'Impact +', 'Environment', 'Innovation'],
    es: ['Economía circular', 'Impacto +', 'Medio ambiente', 'Innovación'],
    ca: ['Economia circular', 'Impacte +', 'Medi ambient', 'Innovació'],
  } as L<string[]>,
  impactTitle: { fr: "L'impact avant tout", en: 'Impact first', es: 'El impacto ante todo', ca: "L'impacte abans de res" } as L,
  impactText: {
    fr: "Je choisis des projets qui font avancer les choses : économie circulaire, reconversion vers les métiers à impact, nouvelles façons de travailler. Je mets mon design au service de ces idées pour qu'elles parlent au plus grand nombre.",
    en: 'I choose projects that move things forward: circular economy, career changes towards impact jobs, new ways of working. I put my design at the service of these ideas so they speak to as many people as possible.',
    es: 'Elijo proyectos que hacen avanzar las cosas: economía circular, reconversión hacia profesiones de impacto, nuevas formas de trabajar. Pongo mi diseño al servicio de estas ideas para que lleguen al mayor número de personas.',
    ca: "Trio projectes que fan avançar les coses: economia circular, reconversió cap a professions d'impacte, noves maneres de treballar. Poso el meu disseny al servei d'aquestes idees perquè arribin al màxim de gent.",
  } as L,
  handTitle: { fr: 'Fait main et outils numériques', en: 'Handmade and digital tools', es: 'Hecho a mano y herramientas digitales', ca: 'Fet a mà i eines digitals' } as L,
  handText: {
    fr: "Je commence souvent sur papier : croquis, dessins, essais. Ensuite je passe sur Figma, et j'utilise les outils d'IA pour tester plus vite et livrer plus loin. J'apprends en continu et je reste à jour sur les nouveaux outils.",
    en: 'I often start on paper: sketches, drawings, tests. Then I move to Figma, and I use AI tools to test faster and go further. I keep learning and stay up to date with new tools.',
    es: 'A menudo empiezo en papel: bocetos, dibujos, pruebas. Después paso a Figma y uso herramientas de IA para probar más rápido y llegar más lejos. Aprendo continuamente y me mantengo al día con las nuevas herramientas.',
    ca: "Sovint començo en paper: esbossos, dibuixos, proves. Després passo a Figma i faig servir eines d'IA per provar més ràpid i arribar més lluny. Aprenc contínuament i em mantinc al dia de les noves eines.",
  } as L,
  cv: 'CV',
  downloadCv: { fr: 'Télécharger mon CV', en: 'Download my CV', es: 'Descargar mi CV', ca: 'Descarregar el meu CV' } as L,
  cols: { fr: ['Expérience', 'Formation', 'Autres'], en: ['Experience', 'Education', 'Other'], es: ['Experiencia', 'Formación', 'Otros'], ca: ['Experiència', 'Formació', 'Altres'] } as L<string[]>,
  linkedin: { fr: 'Voir mon profil LinkedIn', en: 'See my LinkedIn profile', es: 'Ver mi perfil de LinkedIn', ca: 'Veure el meu perfil de LinkedIn' } as L,
  alt: { fr: ['Alma Blaise', 'Alma en atelier avec son équipe', 'Alma dessine au tableau blanc'], en: ['Alma Blaise', 'Alma in a workshop with her team', 'Alma drawing on the whiteboard'], es: ['Alma Blaise', 'Alma en un taller con su equipo', 'Alma dibuja en la pizarra'], ca: ['Alma Blaise', "L'Alma en un taller amb el seu equip", "L'Alma dibuixa a la pissarra"] } as L<string[]>,
};

export const catalogue = {
  title: { fr: 'Mes projets', en: 'My projects', es: 'Mis proyectos', ca: 'Els meus projectes' } as L,
  intro: {
    fr: 'Une sélection de projets récents en UX/UI et en direction artistique, menés avec des start-ups et de vraies équipes. Chacun raconte une équipe, un problème et ce que nous avons construit ensemble.',
    en: 'A selection of recent UX/UI and art direction projects, carried out with start-ups and real teams. Each one tells the story of a team, a problem and what we built together.',
    es: 'Una selección de proyectos recientes de UX/UI y dirección de arte, realizados con start-ups y equipos reales. Cada uno cuenta un equipo, un problema y lo que construimos juntos.',
    ca: "Una selecció de projectes recents d'UX/UI i de direcció d'art, fets amb start-ups i equips reals. Cadascun explica un equip, un problema i el que vam construir junts.",
  } as L,
  uxui: { fr: 'Les projets UX/UI', en: 'UX/UI projects', es: 'Proyectos UX/UI', ca: 'Projectes UX/UI' } as L,
  graphicTitle: { fr: 'Les projets Design Graphique', en: 'Graphic design projects', es: 'Proyectos de diseño gráfico', ca: 'Projectes de disseny gràfic' } as L,
  graphicText: {
    fr: "Envie d'en voir plus ? Retrouve mes autres projets, notamment en design graphique, sur mon Behance : identités visuelles, affiches, illustrations et bien plus.",
    en: 'Want to see more? Find my other projects, especially graphic design, on my Behance: visual identities, posters, illustrations and much more.',
    es: '¿Quieres ver más? Encuentra mis otros proyectos, sobre todo de diseño gráfico, en mi Behance: identidades visuales, carteles, ilustraciones y mucho más.',
    ca: "Vols veure'n més? Troba els meus altres projectes, sobretot de disseny gràfic, al meu Behance: identitats visuals, cartells, il·lustracions i molt més.",
  } as L,
};
