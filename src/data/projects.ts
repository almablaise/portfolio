// Liste des projets : ordre d'affichage, carte, tags.
// Pour masquer complètement un projet du site : draft: true
import type { L } from '../i18n';

export type Category = 'ux' | 'ui' | 'graphic';
export type Project = {
  slug: string;
  title: string;
  card: string; // image de la carte
  tags: string[];
  categories: Category[];
  excerpt: L; // texte court de la carte (page « Mes projets »)
  listCard?: string; // image différente sur la page « Mes projets »
  listTags?: string[]; // tags différents sur la page « Mes projets »
  featured?: boolean; // affiché dans les cartes de l'accueil
  listed?: boolean; // false = pas de carte sur « Mes projets » (la page existe quand même)
  draft?: boolean;
};

const ex: L = {
  fr: 'Le est simplement du faux texte employé dans la composition et la mise en page avant.',
  en: 'Placeholder text: a short description of the project goes here.',
  es: 'Texto provisional: aquí va una breve descripción del proyecto.',
  ca: "Text provisional: aquí va una breu descripció del projecte.",
};

export const projects: Project[] = [
  { slug: 'jumanji-studio', title: 'Jumanji Studio', card: '/images/projects/jumanji-card.jpg', tags: ['UX design', 'UI design', 'Identité visuelle'], categories: ['ux', 'ui', 'graphic'], excerpt: { fr: "Rebranding d'un start-up studio à impact : identité, recherche UX, nouveau site et contenus de marque.", en: "Rebrand of an impact start-up studio: identity, UX research, new website and brand content.", es: "Rebranding de un start-up studio de impacto: identidad, investigación UX, nueva web y contenidos de marca.", ca: "Rebranding d'un start-up studio d'impacte: identitat, recerca UX, nova web i continguts de marca." }, featured: true },
  { slug: 'capsule-club', title: 'Capsule Club', card: '/images/projects/capsule-card.jpg', tags: ['UX design', 'UI design', 'Identité visuelle'], categories: ['ux', 'ui', 'graphic'], excerpt: { fr: "Des team buildings au cœur de la transition écologique : recherche, offre, identité visuelle et site web.", en: "Team buildings at the heart of the ecological transition: research, offer, visual identity and website.", es: "Team buildings en el corazón de la transición ecológica: investigación, oferta, identidad visual y web.", ca: "Team buildings al cor de la transició ecològica: recerca, oferta, identitat visual i web." }, featured: true },
  { slug: 'homecycle', title: 'HomeCycle', card: '/images/projects/homecycle-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui', 'graphic'], excerpt: { fr: "Rebranding complet d'un service de location d'électroménager : identité, recherche UX, site, onboarding et shootings.", en: "Full rebrand of an appliance rental service: identity, UX research, website, onboarding and photo shoots.", es: "Rebranding completo de un servicio de alquiler de electrodomésticos: identidad, investigación UX, web, onboarding y sesiones de fotos.", ca: "Rebranding complet d'un servei de lloguer d'electrodomèstics: identitat, recerca UX, web, onboarding i sessions de fotos." }, featured: true },
  { slug: 'allride', title: 'AllRide', card: '/images/projects/allride-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui', 'graphic'], excerpt: { fr: "Application de covoiturage pour les trajets du quotidien : recherche UX, personas, design sprint, identité, tests utilisateurs et prototype.", en: "Carpooling app for everyday commutes: UX research, personas, design sprint, identity, user testing and prototype.", es: "App de coche compartido para los trayectos diarios: investigación UX, personas, design sprint, identidad, tests con usuarios y prototipo.", ca: "App de cotxe compartit per als trajectes diaris: recerca UX, persones, design sprint, identitat, tests amb usuaris i prototip." }, featured: true, listCard: '/images/projects/allride-3d.jpg', listTags: ['UX design', 'UI design', '3D'] },
  { slug: 'gaiaconnect', title: 'GaiaConnect', card: '/images/projects/gaia-card.jpg', tags: ['UX design', 'UI design', 'Identité visuelle'], categories: ['ux', 'ui', 'graphic'], excerpt: { fr: "Mentorat vers les métiers à impact : déclinaisons de charte, campagnes, réseaux sociaux et identité du Tournant.", en: "Mentoring towards impact careers: brand adaptations, campaigns, social media and Le Tournant's identity.", es: "Mentoría hacia empleos de impacto: adaptaciones de marca, campañas, redes sociales e identidad de Le Tournant.", ca: "Mentoria cap a feines d'impacte: adaptacions de marca, campanyes, xarxes socials i identitat de Le Tournant." }, featured: true },
  { slug: 'marion-cas', title: 'Marion Cas', card: '/images/projects/marion-card.jpg', tags: ['UI design', 'Identité visuelle'], categories: ['ui', 'graphic'], excerpt: { fr: "Identité visuelle et site web d'une consultante en marketing et IA, de la recherche à la mise en ligne.", en: "Visual identity and website for a marketing and AI consultant, from research to launch.", es: "Identidad visual y web de una consultora de marketing e IA, de la investigación al lanzamiento.", ca: "Identitat visual i web d'una consultora de màrqueting i IA, de la recerca al llançament." }, featured: true },
  { slug: 'choregraphy', title: 'Choregraphy', card: '/images/projects/choregraphy-card.jpg', tags: ['UX design', 'Branding'], categories: ['ux', 'graphic'], excerpt: { fr: "Studio de design d'expérience à impact : ateliers de design thinking, parcours expérientiels, supports visuels et réseaux sociaux.", en: "Impact-driven experience design studio: design thinking workshops, experience journeys, visual materials and social media.", es: "Estudio de diseño de experiencia con impacto: talleres de design thinking, recorridos experienciales, soportes visuales y redes sociales.", ca: "Estudi de disseny d'experiència amb impacte: tallers de design thinking, recorreguts experiencials, suports visuals i xarxes socials." } },
];

export const visibleProjects = projects.filter((p) => !p.draft);
