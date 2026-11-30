// Infos générales du site. Modifie ici, tout le site se met à jour.

export const site = {
  name: 'Alma Blaise',
  email: 'almablaise.9@gmail.com',
  city: 'Barcelone, Espagne',
  linkedin: '', // TODO : colle ici le lien de ton profil LinkedIn
  behance: 'https://www.behance.net/pommeblais430c',
  instagram: '', // TODO : lien Instagram (optionnel)
  cv: '/cv-alma-blaise.pdf',
  domain: 'www.almablaise.com',
};

export type Testimonial = { text: string; name: string; role: string };

const lorem =
  'Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation. Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation.';

// Recommandations de la page d'accueil / à propos / catalogue (textes à remplacer)
export const testimonials: Testimonial[] = [
  { text: lorem, name: 'Yohan Lafond', role: 'CEO chez @JumanjiStudio' },
  { text: lorem, name: 'Marion Cas', role: 'CEO chez @JumanjiStudio' },
  { text: lorem, name: 'Valerian', role: 'CEO chez @JumanjiStudio' },
  { text: lorem, name: 'Yohan Lafond', role: 'CEO chez @JumanjiStudio' },
];

export const tools = ['Figma', 'Miro', 'Adobe Suite', 'Claude IA Pro', 'Vercel', 'GitHub', 'Méthode Agile', 'Scrum', 'Double Diamant', 'Webflow', 'Notion'];
export const languages = ['Français', 'Hongrois', 'Anglais', 'Espagnol', 'Catalan'];
export const expertise = [
  { label: 'UX design', key: 'ux' },
  { label: 'UI design', key: 'ui' },
  { label: 'Design graphique', key: 'graphic' },
];
export { lorem };
