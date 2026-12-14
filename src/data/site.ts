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

export type Testimonial = { text: string | L; name: string; role: string | L; initials?: string; photo?: string; link?: string };
export const lorem =
  'Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation. Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression. Remplace-moi par la vraie recommandation.';
export const testimonials: Testimonial[] = [
  {
    // Texte original de Yohan (LinkedIn) en français ; traductions fidèles pour les autres langues
    text: { fr: "Alma travaille pour Jumanji et toutes les boîtes du studio (HomeCycle, GaiaConnect, Capsule Club) depuis plusieurs années et nous sommes très satisfaits de son travail et de sa valeur ajoutée depuis tout ce temps. Que ce soit son travail sur le design graphique, l'UI et même la création de supports visuels (sites internet, decks, créations réseaux sociaux…), elle a su se développer dans plusieurs domaines clés du design. Récemment, sa prise en main des outils IA nous a permis de franchir un cap certain dans l'exécution de tâches complexes. Elle a su se développer par elle-même et auprès de designers aguerris de l'équipe. Je la recommande à 1000 %.\nDe plus, sa personnalité toujours positive et motivée en fait un élément en or de l'équipe !", en: "Alma has been working for Jumanji and all the studio's companies (HomeCycle, GaiaConnect, Capsule Club) for several years, and we have been very happy with her work and the value she brings throughout this time. Whether in graphic design, UI or even creating visual assets (websites, decks, social media content…), she has grown across several key areas of design. Recently, her mastery of AI tools has helped us take a real step forward in carrying out complex tasks. She has grown both on her own and alongside the team's experienced designers. I recommend her 1000%.\nOn top of that, her always positive and motivated personality makes her a golden member of the team!", es: "Alma trabaja para Jumanji y todas las empresas del estudio (HomeCycle, GaiaConnect, Capsule Club) desde hace varios años y estamos muy satisfechos con su trabajo y el valor que aporta desde entonces. Ya sea en diseño gráfico, UI o incluso en la creación de soportes visuales (webs, decks, contenidos para redes sociales…), ha sabido crecer en varios ámbitos clave del diseño. Recientemente, su dominio de las herramientas de IA nos ha permitido dar un verdadero salto en la ejecución de tareas complejas. Ha sabido crecer por sí misma y junto a diseñadores experimentados del equipo. La recomiendo al 1000 %.\nAdemás, su personalidad siempre positiva y motivada la convierte en un miembro de oro del equipo.", ca: "L'Alma treballa per a Jumanji i totes les empreses de l'estudi (HomeCycle, GaiaConnect, Capsule Club) des de fa diversos anys i estem molt satisfets de la seva feina i del valor que aporta des de llavors. Ja sigui en disseny gràfic, UI o fins i tot en la creació de suports visuals (webs, decks, continguts per a xarxes socials…), ha sabut créixer en diversos àmbits clau del disseny. Recentment, el seu domini de les eines d'IA ens ha permès fer un veritable salt en l'execució de tasques complexes. Ha sabut créixer per ella mateixa i al costat de dissenyadors experimentats de l'equip. La recomano al 1000 %.\nA més, la seva personalitat sempre positiva i motivada la converteix en un membre d'or de l'equip!" },
    name: 'Yohan Lafon',
    initials: 'YL',
    photo: '/images/reco/yohan.jpg',
    link: 'https://www.linkedin.com/in/yohan-lafon-1207681a/',
    role: { fr: 'Cofondateur de Jumanji Studio', en: 'Co-founder of Jumanji Studio', es: 'Cofundador de Jumanji Studio', ca: 'Cofundador de Jumanji Studio' },
  },
  {
    // Extrait de la lettre de Choregraphy (original en anglais) ; traductions fidèles pour les autres langues
    text: { fr: "Alma a travaillé dans notre entreprise Choregraphy […] en tant que Junior Experience Designer et graphiste. […] Alma a contribué à la préparation d'ateliers d'experience design (accueil des clients, animation de sous-ateliers) […] et a conçu une méthodologie appliquée d'experience design pour faciliter l'intégration de nouveaux collaborateurs et le lancement d'un projet chez Choregraphy.\nAlma a mis ses compétences professionnelles […] et ses qualités relationnelles (initiative, travail d'équipe) au service de nos projets et de son apprentissage, et pour toutes ces raisons, nous la recommandons chaleureusement.", en: "Alma has worked in our company Choregraphy […] as a Junior Experience Designer and Graphic Designer. […] Alma was in charge of the contribution to the preparation of experience design workshops (customer reception, animation of sub-workshops) […] and of the conception of an applied methodology of experience design to facilitate the integration of new collaborators and the start of a project at Choregraphy.\nAlma has put her professional skills […], her interpersonal skills (initiative, teamwork) at the service of our projects and her learning, and for all these reasons, we warmly recommend her.", es: "Alma trabajó en nuestra empresa Choregraphy […] como Junior Experience Designer y diseñadora gráfica. […] Alma contribuyó a la preparación de talleres de experience design (acogida de clientes, dinamización de subtalleres) […] y diseñó una metodología aplicada de experience design para facilitar la integración de nuevos colaboradores y el arranque de un proyecto en Choregraphy.\nAlma puso sus competencias profesionales […] y sus habilidades interpersonales (iniciativa, trabajo en equipo) al servicio de nuestros proyectos y de su aprendizaje, y por todas estas razones, la recomendamos calurosamente.", ca: "L'Alma va treballar a la nostra empresa Choregraphy […] com a Junior Experience Designer i dissenyadora gràfica. […] L'Alma va contribuir a la preparació de tallers d'experience design (acollida de clients, dinamització de subtallers) […] i va dissenyar una metodologia aplicada d'experience design per facilitar la integració de nous col·laboradors i l'inici d'un projecte a Choregraphy.\nL'Alma va posar les seves competències professionals […] i les seves habilitats interpersonals (iniciativa, treball en equip) al servei dels nostres projectes i del seu aprenentatge, i per totes aquestes raons, la recomanem calorosament." },
    name: 'Géraldine Hatchuel',
    initials: 'GH',
    photo: '/images/reco/geraldine.jpg',
    link: 'https://www.linkedin.com/in/g%C3%A9raldine-salom%C3%A9-hatchuel-356a0311/',
    role: { fr: 'CEO et fondatrice de Choregraphy — we design experience', en: 'CEO and founder of Choregraphy — we design experience', es: 'CEO y fundadora de Choregraphy — we design experience', ca: 'CEO i fundadora de Choregraphy — we design experience' },
  },
  {
    // Reco LinkedIn de Valerian (déc. 2026) — original en français, fautes de frappe corrigées
    text: { fr: "Au sein du collectif d'entreprises Jumanji, j'ai passé plusieurs années à voir Alma évoluer et apporter sa touche créative à une dizaine de projets dans l'économie circulaire, le mentorat, le conseil et l'éducation.\nC'est d'abord l'attitude d'Alma qu'on retient : positive, souriante, discrète mais très professionnelle et toujours preneuse d'un nouveau challenge. Tout le monde sait qu'on peut compter sur elle et c'est tellement précieux.\nAlma a su évoluer avec nous, s'adapter aux complexités des petites entreprises : des rushs et des besoins de voir loin alors qu'on ne saura toujours pas de quoi demain sera fait. Elle a aussi su rester pertinente même au passage de la vague IA.\nC'est une équipière solide et talentueuse qu'on est fiers d'avoir à nos côtés !", en: "Within the Jumanji collective of companies, I've spent several years watching Alma grow and bring her creative touch to a dozen projects in the circular economy, mentoring, consulting and education.\nWhat stands out first is Alma's attitude: positive, smiling, discreet but very professional, and always up for a new challenge. Everyone knows they can count on her, and that is so precious.\nAlma has grown with us and adapted to the complexities of small companies: rushes, and the need to look far ahead while never quite knowing what tomorrow will bring. She has also stayed relevant through the AI wave.\nShe's a solid and talented teammate we're proud to have by our side!", es: "Dentro del colectivo de empresas Jumanji, he pasado varios años viendo a Alma evolucionar y aportar su toque creativo a una decena de proyectos de economía circular, mentoría, consultoría y educación.\nLo primero que se recuerda de Alma es su actitud: positiva, sonriente, discreta pero muy profesional y siempre dispuesta a un nuevo reto. Todo el mundo sabe que puede contar con ella, y eso es muy valioso.\nAlma ha sabido evolucionar con nosotros y adaptarse a las complejidades de las pequeñas empresas: las prisas y la necesidad de mirar lejos sin saber nunca del todo qué nos deparará el mañana. También ha sabido seguir siendo relevante con la llegada de la ola de la IA.\n¡Es una compañera sólida y con talento, y estamos orgullosos de tenerla a nuestro lado!", ca: "Dins del col·lectiu d'empreses Jumanji, he passat diversos anys veient l'Alma evolucionar i aportar el seu toc creatiu a una desena de projectes d'economia circular, mentoria, consultoria i educació.\nEl primer que es recorda de l'Alma és la seva actitud: positiva, somrient, discreta però molt professional i sempre disposada a un nou repte. Tothom sap que pot comptar amb ella, i això és molt valuós.\nL'Alma ha sabut evolucionar amb nosaltres i adaptar-se a les complexitats de les petites empreses: les presses i la necessitat de mirar lluny sense saber mai del tot què ens portarà el demà. També ha sabut continuar sent rellevant amb l'arribada de l'onada de la IA.\nÉs una companya sòlida i amb talent, i estem orgullosos de tenir-la al nostre costat!" },
    name: 'Valerian Fauvel',
    initials: 'VF',
    photo: '/images/reco/valerian.jpg',
    link: 'https://www.linkedin.com/in/valerianfauvel/',
    role: { fr: 'Cofondateur de Jumanji Studio', en: 'Co-founder of Jumanji Studio', es: 'Cofundador de Jumanji Studio', ca: 'Cofundador de Jumanji Studio' },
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
