// Infos générales du site. Modifie ici, tout le site se met à jour.
import type { L } from '../i18n';

export const site = {
  name: 'Alma Blaise',
  email: 'almablaise.9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alma-blaise-302a43170/',
  behance: 'https://www.behance.net/pommeblais430c',
  instagram: '', // TODO : lien Instagram (optionnel — l'icône est masquée tant que c'est vide)
  cv: '/cv-alma-blaise.pdf',
  url: 'https://almablaise-portfolio.vercel.app',
  urlLabel: 'almablaise-portfolio.vercel.app',
};

// Recommandations (accueil, à propos, catalogue). Pour ajouter une reco : une ligne de plus dans testimonials.
export const showTestimonials = true;
// Recos sur les pages projet : encore en faux texte, à activer plus tard
export const showProjectTestimonials = false;

export type Testimonial = { text: string; name: string; role: string | L; initials?: string; photo?: string };
export const lorem =
  'Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation. Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation.';
export const testimonials: Testimonial[] = [
  {
    // Texte original de Yohan (LinkedIn), gardé tel quel dans toutes les langues
    text: "Alma travaille pour Jumanji et toutes les boîtes du studio (HomeCycle, GaiaConnect, Capsule Club) depuis plusieurs années et nous sommes très satisfaits de son travail et de sa valeur ajoutée depuis tout ce temps. Que ce soit son travail sur le design graphique, l'UI et même la création de supports visuels (sites internet, decks, créations réseaux sociaux…), elle a su se développer dans plusieurs domaines clés du design. Récemment, sa prise en main des outils IA nous a permis de franchir un cap certain dans l'exécution de tâches complexes. Elle a su se développer par elle-même et auprès de designers aguerris de l'équipe. Je la recommande à 1000 %.\nDe plus, sa personnalité toujours positive et motivée en fait un élément en or de l'équipe !",
    name: 'Yohan Lafon',
    initials: 'YL',
    photo: '/images/reco/yohan.jpg',
    role: { fr: 'Cofondateur de Jumanji Studio · mon responsable direct', en: 'Co-founder of Jumanji Studio · my direct manager', es: 'Cofundador de Jumanji Studio · mi responsable directo', ca: 'Cofundador de Jumanji Studio · el meu responsable directe' },
  },
];

// Les 5 premiers outils s'affichent toujours ; les autres sont derrière « Voir plus »
export const mainTools = 5;
export const tools = ['Figma', 'Miro', 'Claude IA Pro', 'GitHub', 'Adobe Suite', 'Vercel', 'Méthode Agile', 'Scrum', 'Double Diamant', 'Webflow', 'Notion'];

export const languages: L<string[]> = {
  fr: ['Français', 'Hongrois', 'Anglais', 'Espagnol', 'Catalan'],
  en: ['French', 'Hungarian', 'English', 'Spanish', 'Catalan'],
  es: ['Francés', 'Húngaro', 'Inglés', 'Español', 'Catalán'],
  ca: ['Francès', 'Hongarès', 'Anglès', 'Castellà', 'Català'],
};

// Domaines d'expertise : la liste qui se déroule sous chaque bouton
export const expertise: { key: 'ux' | 'ui' | 'graphic'; label: L; items: L<string[]> }[] = [
  {
    key: 'ux',
    label: { fr: 'UX design', en: 'UX design', es: 'Diseño UX', ca: 'Disseny UX' },
    items: {
      fr: ['User research', 'Entretiens utilisateurs', 'Synthèse d’insights', 'Personas & archétypes', 'How Might We', 'Customer journey', 'Architecture de l’information', 'Wireframes', 'Ateliers d’idéation', 'Tests d’utilisabilité', 'Double diamant', 'Service design'],
      en: ['User research', 'User interviews', 'Insight synthesis', 'Personas & archetypes', 'How Might We', 'Customer journey', 'Information architecture', 'Wireframes', 'Ideation workshops', 'Usability testing', 'Double diamond', 'Service design'],
      es: ['User research', 'Entrevistas a usuarios', 'Síntesis de insights', 'Personas y arquetipos', 'How Might We', 'Customer journey', 'Arquitectura de la información', 'Wireframes', 'Talleres de ideación', 'Tests de usabilidad', 'Doble diamante', 'Service design'],
      ca: ['User research', 'Entrevistes a usuaris', "Síntesi d'insights", 'Persones i arquetips', 'How Might We', 'Customer journey', "Arquitectura de la informació", 'Wireframes', "Tallers d'ideació", "Tests d'usabilitat", 'Doble diamant', 'Service design'],
    },
  },
  {
    key: 'ui',
    label: { fr: 'UI design', en: 'UI design', es: 'Diseño UI', ca: 'Disseny UI' },
    items: {
      fr: ['Design system', 'Maquettes web & mobile', 'Prototypage interactif', 'Responsive design', 'Composants & UI kits', 'Accessibilité', 'Micro-interactions', 'Emails', 'Mise en ligne (Webflow, Vercel)'],
      en: ['Design system', 'Web & mobile mockups', 'Interactive prototyping', 'Responsive design', 'Components & UI kits', 'Accessibility', 'Micro-interactions', 'Emails', 'Publishing (Webflow, Vercel)'],
      es: ['Design system', 'Maquetas web y móvil', 'Prototipado interactivo', 'Responsive design', 'Componentes y UI kits', 'Accesibilidad', 'Microinteracciones', 'Emails', 'Publicación (Webflow, Vercel)'],
      ca: ['Design system', 'Maquetes web i mòbil', 'Prototipatge interactiu', 'Responsive design', 'Components i UI kits', 'Accessibilitat', 'Microinteraccions', 'Emails', 'Publicació (Webflow, Vercel)'],
    },
  },
  {
    key: 'graphic',
    label: { fr: 'Design graphique', en: 'Graphic design', es: 'Diseño gráfico', ca: 'Disseny gràfic' },
    items: {
      fr: ['Identité visuelle', 'Logotype', 'Charte graphique', 'Direction artistique', 'Typographie', 'Print & éditions', 'Contenus réseaux sociaux', 'Ads', 'Shooting photo', 'Montage vidéo', 'Illustration'],
      en: ['Visual identity', 'Logo design', 'Brand guidelines', 'Art direction', 'Typography', 'Print & editorial', 'Social media content', 'Ads', 'Photo shoots', 'Video editing', 'Illustration'],
      es: ['Identidad visual', 'Logotipo', 'Manual de marca', 'Dirección de arte', 'Tipografía', 'Print y editorial', 'Contenidos para redes', 'Ads', 'Sesiones de fotos', 'Edición de vídeo', 'Ilustración'],
      ca: ['Identitat visual', 'Logotip', 'Manual de marca', "Direcció d'art", 'Tipografia', 'Print i editorial', 'Continguts per a xarxes', 'Ads', 'Sessions de fotos', 'Edició de vídeo', 'Il·lustració'],
    },
  },
];
