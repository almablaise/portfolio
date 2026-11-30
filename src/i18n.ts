// Langues du site et adresses des pages dans chaque langue.
export const langs = ['fr', 'en', 'es', 'ca'] as const;
export type Lang = (typeof langs)[number];
export type L<T = string> = Record<Lang, T>;
export const defaultLang: Lang = 'fr';

export type PageKey = 'home' | 'about' | 'projects' | 'project';

const base: Record<Exclude<PageKey, 'project'>, L> = {
  home: { fr: '/', en: '/en', es: '/es', ca: '/ca' },
  about: { fr: '/a-propos', en: '/en/about', es: '/es/sobre-mi', ca: '/ca/sobre-mi' },
  projects: { fr: '/projets', en: '/en/projects', es: '/es/proyectos', ca: '/ca/projectes' },
};

export function path(lang: Lang, page: PageKey, slug?: string) {
  if (page === 'project') return `${base.projects[lang]}/${slug}`;
  return base[page][lang];
}

// Textes de l'interface
export const ui = {
  fr: {
    home: 'Accueil', projects: 'Projets', about: 'À propos', contact: 'Me contacter',
    seeProject: 'Voir le projet', seeAll: 'Viens découvrir tous mes projets', seeAllBtn: 'Voir tous les projets',
    more: 'voir plus', less: 'voir moins', moreBtn: 'Voir plus', lessBtn: 'Voir moins',
    tools: 'Mes outils', expertise: 'Domaines d’expertise', aboutMore: 'En savoir plus sur moi',
    reco: 'Recommandations', languages: 'Langues parlées', helloMore: 'Tu veux en savoir plus ?',
    workTogether: 'Travaillons ensemble !', workSub: 'Un projet, une idée, une question ? Écris-moi, je te réponds rapidement.',
    firstName: 'Prénom', lastName: 'Nom', email: 'E-mail', phone: 'Téléphone', message: 'Ton message',
    infos: 'Infos', mail: 'Mail', location: 'Localisation', city: 'Barcelone, Espagne', otherProjects: "Retrouve d'autres projets sur :",
    footerLines: ['Basée à Barcelone depuis 2022.', 'Découvre mon travail dans mon portfolio.', '© Alma Blaise 2026. Tous droits réservés.'],
    allProjects: 'Tous les projets', prev: 'Précédent', next: 'Suivant', menu: 'Menu',
    seeReco: 'Voir les recommandations', learned: "Ce qu'on a appris", othersTitle: 'Autres projets qui pourraient t’intéresser :',
    toolsTag: 'Tools', parts: 'Parties du projet', photoOf: 'Photo', contactSubject: 'Contact portfolio',
    metaTitle: 'Alma Blaise — Designer UX/UI & graphiste',
    metaDesc: "Alma Blaise, designer UX/UI et graphiste à Barcelone. Start-ups de l'innovation et de l'impact positif.",
  },
  en: {
    home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact me',
    seeProject: 'See project', seeAll: 'Discover all my projects', seeAllBtn: 'See all projects',
    more: 'read more', less: 'read less', moreBtn: 'Read more', lessBtn: 'Read less',
    tools: 'My tools', expertise: 'Areas of expertise', aboutMore: 'More about me',
    reco: 'Recommendations', languages: 'Languages', helloMore: 'Want to know more?',
    workTogether: "Let's work together!", workSub: 'A project, an idea, a question? Write to me, I’ll get back to you quickly.',
    firstName: 'First name', lastName: 'Last name', email: 'E-mail', phone: 'Phone', message: 'Your message',
    infos: 'Info', mail: 'Mail', location: 'Location', city: 'Barcelona, Spain', otherProjects: 'Find more projects on:',
    footerLines: ['Based in Barcelona since 2022.', 'Discover my work in my portfolio.', '© Alma Blaise 2026. All rights reserved.'],
    allProjects: 'All projects', prev: 'Previous', next: 'Next', menu: 'Menu',
    seeReco: 'See recommendations', learned: 'What we learned', othersTitle: 'Other projects you might like:',
    toolsTag: 'Tools', parts: 'Project parts', photoOf: 'Picture', contactSubject: 'Portfolio contact',
    metaTitle: 'Alma Blaise — UX/UI & graphic designer',
    metaDesc: 'Alma Blaise, UX/UI and graphic designer in Barcelona. Innovation and positive-impact start-ups.',
  },
  es: {
    home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contáctame',
    seeProject: 'Ver el proyecto', seeAll: 'Descubre todos mis proyectos', seeAllBtn: 'Ver todos los proyectos',
    more: 'ver más', less: 'ver menos', moreBtn: 'Ver más', lessBtn: 'Ver menos',
    tools: 'Mis herramientas', expertise: 'Áreas de especialidad', aboutMore: 'Más sobre mí',
    reco: 'Recomendaciones', languages: 'Idiomas', helloMore: '¿Quieres saber más?',
    workTogether: '¡Trabajemos juntos!', workSub: '¿Un proyecto, una idea, una pregunta? Escríbeme, te respondo rápido.',
    firstName: 'Nombre', lastName: 'Apellido', email: 'E-mail', phone: 'Teléfono', message: 'Tu mensaje',
    infos: 'Info', mail: 'Mail', location: 'Ubicación', city: 'Barcelona, España', otherProjects: 'Encuentra más proyectos en:',
    footerLines: ['En Barcelona desde 2022.', 'Descubre mi trabajo en mi portfolio.', '© Alma Blaise 2026. Todos los derechos reservados.'],
    allProjects: 'Todos los proyectos', prev: 'Anterior', next: 'Siguiente', menu: 'Menú',
    seeReco: 'Ver las recomendaciones', learned: 'Lo que aprendimos', othersTitle: 'Otros proyectos que te pueden interesar:',
    toolsTag: 'Tools', parts: 'Partes del proyecto', photoOf: 'Foto', contactSubject: 'Contacto portfolio',
    metaTitle: 'Alma Blaise — Diseñadora UX/UI y gráfica',
    metaDesc: 'Alma Blaise, diseñadora UX/UI y gráfica en Barcelona. Start-ups de innovación e impacto positivo.',
  },
  ca: {
    home: 'Inici', projects: 'Projectes', about: 'Sobre mi', contact: "Contacta'm",
    seeProject: 'Veure el projecte', seeAll: 'Descobreix tots els meus projectes', seeAllBtn: 'Veure tots els projectes',
    more: 'veure més', less: 'veure menys', moreBtn: 'Veure més', lessBtn: 'Veure menys',
    tools: 'Les meves eines', expertise: "Àrees d'especialitat", aboutMore: 'Més sobre mi',
    reco: 'Recomanacions', languages: 'Idiomes', helloMore: 'Vols saber-ne més?',
    workTogether: 'Treballem junts!', workSub: "Un projecte, una idea, una pregunta? Escriu-me, et respondré ràpid.",
    firstName: 'Nom', lastName: 'Cognom', email: 'E-mail', phone: 'Telèfon', message: 'El teu missatge',
    infos: 'Info', mail: 'Mail', location: 'Ubicació', city: 'Barcelona, Espanya', otherProjects: 'Troba més projectes a:',
    footerLines: ['A Barcelona des del 2022.', 'Descobreix la meva feina al meu portfolio.', '© Alma Blaise 2026. Tots els drets reservats.'],
    allProjects: 'Tots els projectes', prev: 'Anterior', next: 'Següent', menu: 'Menú',
    seeReco: 'Veure les recomanacions', learned: 'El que vam aprendre', othersTitle: 'Altres projectes que et poden interessar:',
    toolsTag: 'Tools', parts: 'Parts del projecte', photoOf: 'Foto', contactSubject: 'Contacte portfolio',
    metaTitle: 'Alma Blaise — Dissenyadora UX/UI i gràfica',
    metaDesc: "Alma Blaise, dissenyadora UX/UI i gràfica a Barcelona. Start-ups d'innovació i d'impacte positiu.",
  },
};

export type UI = (typeof ui)['fr'];

// Traduction des tags (cartes projets, menus)
const tagNames: Record<string, L> = {
  'Identité visuelle': { fr: 'Identité visuelle', en: 'Visual identity', es: 'Identidad visual', ca: 'Identitat visual' },
  'ID visuelle': { fr: 'ID visuelle', en: 'Visual ID', es: 'ID visual', ca: 'ID visual' },
  'Photo & vidéo': { fr: 'Photo & vidéo', en: 'Photo & video', es: 'Foto y vídeo', ca: 'Foto i vídeo' },
};
export const tagLabel = (t: string, lang: Lang) => tagNames[t]?.[lang] ?? t;
