// Liste des projets : ordre d'affichage, carte, tags.
// Pour masquer un projet du site : draft: true

export type Category = 'ux' | 'ui' | 'graphic';
export type Project = {
  slug: string;
  title: string;
  card: string; // image de la carte
  tags: string[];
  categories: Category[];
  excerpt: string; // texte court de la carte (page « Mes projets »)
  listCard?: string; // image différente sur la page « Mes projets »
  listTags?: string[]; // tags différents sur la page « Mes projets »
  listed?: boolean; // false = pas de carte sur « Mes projets » (la page existe quand même)
  featured?: boolean; // affiché sur l'accueil
  draft?: boolean;
};

const ex = 'Le est simplement du faux texte employé dans la composition et la mise en page avant.';

export const projects: Project[] = [
  { slug: 'jumanji-studio', title: 'Jumanji Studio', card: '/images/projects/jumanji-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui', 'graphic'], excerpt: ex, featured: true },
  { slug: 'capsule-club', title: 'Capsule Club', card: '/images/projects/capsule-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui', 'graphic'], excerpt: ex, featured: true },
  { slug: 'homecycle', title: 'HomeCycle', card: '/images/projects/homecycle-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui', 'graphic'], excerpt: ex, featured: true },
  { slug: 'allride', title: 'AllRide', card: '/images/projects/allride-card.jpg', tags: ['UX design', 'UI design', 'Branding'], categories: ['ux', 'ui'], excerpt: ex, featured: true, listCard: '/images/projects/allride-3d.jpg', listTags: ['UX design', 'UI design', '3D'] },
  { slug: 'gaiaconnect', title: 'GaiaConnect', card: '/images/projects/gaia-card.jpg', tags: ['UX design', 'Visual Identity'], categories: ['ux', 'graphic'], excerpt: ex, featured: true, listTags: ['Design graphique', 'Branding'] },
  { slug: 'marion-cas', title: 'Marion Cas', card: '/images/projects/marion-cas/1.jpg', tags: ['UX design', 'UI design'], categories: ['ux', 'ui'], excerpt: ex },
  { slug: 'choregraphy', title: 'Choregraphy', card: '/images/projects/choregraphy-card.jpg', tags: ['UX design', 'UI design'], categories: ['ux', 'ui'], excerpt: ex, listed: false },
];

export const visibleProjects = projects.filter((p) => !p.draft);
