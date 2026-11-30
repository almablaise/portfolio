// Contenu des pages projets (études de cas). Généré depuis la maquette Figma « Portfolio 2027 — Web ».
// Pour modifier un texte : change-le ici. Les textes entre [crochets] sont à compléter.
// visual: image de la section (null = encadré gris « à venir »). more: texte affiché avec « Voir plus ».

export type Kind = 'ux' | 'ui' | 'photo' | 'branding';
export type Section = { title: string; kind: Kind; tag: string; paras: string[]; bullets?: string[]; after?: string[]; more?: string; visual: string | null; learned?: { strong: string; text: string }[] };
export type CaseStudy = { title: string; bg: string; logo?: string; intro: string[]; wide?: boolean; sections: Section[]; recoTitle: string; reco: { name: string; role: string }[]; team?: { title: string; text: string; photos: string[] } };

const TEAM_TEXT =
  "Un bon travail vient aussi d'une bonne équipe. Nous travaillons à distance, mais tous les trois mois, les équipes de HomeCycle, Gaia Connect, Beyond Growth et Jumanji se retrouvent. Ces meetups servent à faire avancer les projets, à clarifier les priorités… et à partager de vrais bons moments.";

export const caseStudies: Record<string, CaseStudy> = {
  'homecycle': {
    title: "HomeCycle",
    bg: '#f1edfd',
    logo: '/images/projects/logos/homecycle.png',
    wide: true,
    intro: ["HomeCycle loue de l'électroménager par abonnement. Lave-linge, frigo, lave-vaisselle : l'appareil est livré, entretenu et réparé sans frais. Quand il ne sert plus, il est reconditionné ou réemployé. L'idée : moins acheter, faire durer les machines et apprendre à en prendre soin. Chez HomeCycle, j'ai mené un rebranding complet : nouvelle identité visuelle et logotype, recherche UX avec les utilisateurs et l'équipe, prototypes du site et emails d'onboarding sur Figma, direction artistique des shootings photo et création de contenus pour les réseaux sociaux. Je te laisse découvrir chaque projet en détail ci-dessous."],
    sections: [
      { title: "Travail UX : User Interviews + Strategy", kind: 'ux', tag: 'UX design', paras: ["Pour comprendre les vrais besoins des clients de HomeCycle, j'ai mené la recherche avec l'équipe en suivant la méthode du double diamant : entretiens utilisateurs, synthèse des insights, priorisation, puis archétypes et défis How Might We…"], more: '' /* TODO : texte complet affiché au clic sur « Voir plus » */, visual: '/images/projects/homecycle/1.jpg', learned: [
          { strong: 'La location doit rassurer.', text: "L'attachement à la propriété freine, sauf si l'offre est clairement rentable et sans risque." },
          { strong: 'En cas de panne, chaque jour compte.', text: 'Les clients veulent une réponse rapide et se sentir accompagnés.' },
          { strong: "Les clients veulent être guidés dans l'entretien de leurs machines.", text: "Cet insight a inspiré nos emails d'onboarding." },
        ] },
      { title: "Travail UI : Protyping + Design System", kind: 'ui', tag: 'UX design', paras: ["En partant des insights de la recherche, j'ai conçu le nouveau site de HomeCycle : wireframes, design system, puis prototypes sur Figma, avec beaucoup d'itérations en équipe. J'ai aussi créé les emails d'onboarding…"], more: '' /* TODO : texte complet affiché au clic sur « Voir plus » */, visual: '/images/projects/homecycle/2.jpg' },
      { title: "Travail UX/UI : Onboarding Interactif", kind: 'ui', tag: 'UX design', paras: ["Pour aider chaque client à bien démarrer avec son lave-linge, j'ai conçu un parcours d'onboarding en trois temps : une fiche interactive pensée pour le smartphone, un quiz à J+15 et un mémo à coller sur la machine…"], more: '' /* TODO : texte complet affiché au clic sur « Voir plus » */, visual: '/images/projects/homecycle/3.jpg' },
      { title: "Shooting Photo et Montage Videos", kind: 'photo', tag: 'UX design', paras: ["Pour le nouveau site et les réseaux sociaux, j'ai mené la direction artistique des shootings photo et créé des vidéos pour les ads, du scénario jusqu'au montage…"], more: '' /* TODO : texte complet affiché au clic sur « Voir plus » */, visual: '/images/projects/homecycle/4.jpg' },
      { title: "Branding et réseaux sociaux", kind: 'branding', tag: 'UX design', paras: ["J'ai mené le rebranding complet de HomeCycle, pour une identité plus moderne et plus attractive. J'ai gardé le violet doux de départ et je l'ai associé à un jaune plein de peps…"], more: '' /* TODO : texte complet affiché au clic sur « Voir plus » */, visual: '/images/projects/homecycle/5.jpg' },
    ],
    recoTitle: "Notes des collègues",
    reco: [{ name: "Prenom", role: "Titre chez @Startup" }, { name: "Le photographe", role: "le photographe" }, { name: "Valentin", role: "Chez HC" }],
  },
  'capsule-club': {
    title: "Capsule Club",
    bg: '#fff7ed',
    intro: ["Capsule Club emmène les équipes sur le terrain, chez des pionniers de la transition écologique. Au programme : séminaires, team buildings et learning expeditions, en ce moment en région PACA. On y découvre par exemple un restaurant qui cuisine au soleil ou un transport de marchandises à la voile.", "J'ai accompagné Capsule Club depuis ses débuts : recherche utilisateur, construction de l'offre, identité visuelle, site web et supports de communication."],
    sections: [
      { title: "Travail UX", kind: 'ux', tag: 'UX design', paras: ["Pour bien comprendre les futurs clients, j'ai mené la recherche sur un board Miro."], bullets: ["Entretiens et création des personas et archétypes.", "Définition des problématiques avec des questions « Comment pourrions-nous… ? ».", "Architecture du site et de l'offre, organisée autour des besoins des clients."], visual: '/images/projects/capsule-club/1.jpg' },
      { title: "Travail UI et production", kind: 'ui', tag: 'UI design', paras: ["J'ai construit le design system du site, puis j'ai publié le site moi-même.", "Pour le développement, j'ai travaillé avec Claude (IA), GitHub et Vercel."], visual: '/images/projects/capsule-club/2.jpg' },
      { title: "Création de l'identité visuelle", kind: 'branding', tag: 'UX design', paras: ["J'ai créé l'identité visuelle de Capsule Club, puis je l'ai fait évoluer au fil des retours de l'équipe. [Ajouter l'intention : couleurs, typo, logo.]", "Je l'ai ensuite déclinée sur les supports : affiche et plaquette pour l'événement « La Fête de la Low'tomne » à Marseille, [deck Tour de France des industries sobres et souveraines — à confirmer]."], visual: '/images/projects/capsule-club/3.jpg' },
    ],
    recoTitle: "Notes des collègues",
    reco: [{ name: "Yohan Lafond", role: "CEO chez @Capsule" }, { name: "Felix", role: "Capsule" }, { name: "Nelly", role: "Capsule" }],
  },
  'jumanji-studio': {
    title: "Jumanji Studio",
    bg: '#f2fff1',
    intro: ["Jumanji Studio est un start-up studio à impact. Sa mission : créer et faire grandir des entreprises qui proposent de nouveaux modes de vie et de consommation. C'est lui qui a lancé HomeCycle, Gaia Connect, Capsule Club ou encore Opaléa.", "Chez Jumanji, j'ai travaillé sur la recherche de nouvelles idées d'entreprises, la nouvelle identité visuelle et le site web."],
    sections: [
      { title: "Travail UX sur la déconsommation", kind: 'ux', tag: 'UX design', paras: ["Chaque année, Jumanji explore quelques grands sujets à impact. J'ai participé à celui de la déconsommation."], bullets: ["Écriture et itération de storyboards.", "Entretiens utilisateurs.", "Recherche des insights et des points de douleur."], after: ["Ce travail a donné naissance à une nouvelle start-up : Capsule Club."], visual: '/images/projects/jumanji-studio/1.jpg' },
      { title: "UX/UI, refonte du site et publication", kind: 'ui', tag: 'UI design', paras: ["J'ai refait le site de Jumanji Studio avec la nouvelle charte : wireframes, design system sur Figma, prototypage.", "J'ai ensuite publié le site sur Webflow."], visual: '/images/projects/jumanji-studio/2.jpg' },
      { title: "Identité visuelle et création de contenus", kind: 'branding', tag: 'UX design', paras: ["J'ai refait toute l'identité visuelle de Jumanji, logotype compris. Je l'ai déclinée sur LinkedIn, les réseaux sociaux et les présentations [dont le pitch deck Jumanji 2030 — à confirmer].", "J'ai aussi aidé sur les contenus : photos pendant les meetups et préparation de shootings pour les réseaux sociaux."], visual: '/images/projects/jumanji-studio/3.jpg' },
    ],
    recoTitle: "Notes des collègues",
    reco: [{ name: "Yohan Lafond", role: "CEO chez @Capsule" }, { name: "Marine", role: "Capsule" }, { name: "Val", role: "Capsule" }],
    team: { title: 'Photos avec toutes les équipes de Jumanji Studio !', text: TEAM_TEXT, photos: [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/projects/jumanji-studio/team/${n}.jpg`) },
  },
  'gaiaconnect': {
    title: "Gaia Connect x Le Tournant",
    bg: '#f1fbff',
    intro: ["Gaia Connect est une plateforme de mentorat. Elle aide les personnes qui veulent se reconvertir vers un métier à impact. Plus de 300 mentors bénévoles y partagent leur expérience.", "Le Tournant, c'est la porte d'entrée vers les carrières à impact, portée par la même équipe. On y trouve des guides, des formations et des bilans de compétences.", "J'ai travaillé sur les deux. Pour Gaia Connect, j'ai décliné la charte existante et créé des contenus. Pour Le Tournant, j'ai créé l'identité visuelle à partir de celle de Gaia, et conçu l'expérience du site."],
    sections: [
      { title: "Travail UX/UI sur Le Tournant", kind: 'ui', tag: 'UX design', paras: ["J'ai créé les wireframes d'une marketplace de formations et d'accompagnements.", "J'ai ensuite conçu le design system et les maquettes du site, développé avec l'aide d'un développeur."], visual: '/images/projects/gaiaconnect/1.jpg' },
      { title: "Création d'ads et contenus visuels", kind: 'branding', tag: 'UI design', paras: ["J'ai décliné la charte Gaia Connect sur différents supports : kakemonos, réseaux sociaux, visuels de communication.", "J'ai aussi créé des ads et des vidéos pour les réseaux sociaux. Une question m'a guidée : comment capter l'attention dès les premières secondes ?"], visual: '/images/projects/gaiaconnect/2.jpg' },
    ],
    recoTitle: "Notes des collègues",
    reco: [{ name: "Ben", role: "CEO chez @Capsule" }, { name: "Eloise ? la codeuse", role: "Capsule" }, { name: "Val", role: "Capsule" }],
  },
  'marion-cas': {
    title: "Marion Cas",
    bg: '#fff5c3',
    intro: ["Marion Cas est consultante en marketing et IA pour les marques grand public. Ancienne directrice marketing chez L'Oréal, elle aide les équipes à produire plus de contenu grâce à l'IA, sans perdre l'identité de la marque.", "Pour Marion, j'ai créé l'identité visuelle, le site web et ses visuels LinkedIn."],
    sections: [
      { title: "Construction du site web, de A à Z", kind: 'ui', tag: 'UX design', paras: ["J'ai conçu et produit tout le site marion-cas.com : design system, maquettes, puis mise en ligne."], visual: '/images/projects/marion-cas/1.jpg' },
      { title: "Création de l'identité et branding LinkedIn", kind: 'branding', tag: 'UI design', paras: ["J'ai commencé par beaucoup de recherches et d'essais pour trouver le bon style. Le résultat : une charte [à décrire en une phrase].", "Sur LinkedIn, j'ai créé sa bannière, ses visuels de sélection et sa photo de profil. J'ai aussi écrit et mis en forme certains de ses posts."], visual: '/images/projects/marion-cas/2.jpg' },
    ],
    recoTitle: "Avis du client !",
    reco: [{ name: "Marion Cas", role: "CEO chez @Capsule" }],
  },
  'allride': {
    title: "AllRide",
    bg: '#f1fbff',
    intro: ["AllRide est un projet de fin de master, réalisé en groupe à BAU, à Barcelone. Le thème : l'économie circulaire. [Ajouter en une phrase ce qu'est AllRide et le problème qu'il résout.]", "Dans l'équipe, je me suis occupée de [mon rôle : recherche, UX, UI, identité…]."],
    sections: [
      { title: "Travail UX", kind: 'ux', tag: 'UX design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
      { title: "UX et UI, refonte site et publication", kind: 'ui', tag: 'UI design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
      { title: "Creation Identitee visuelle + crea de contenus", kind: 'branding', tag: 'UX design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
    ],
    recoTitle: "Notes des coéquipiers",
    reco: [{ name: "Kika", role: "CEO chez @Capsule" }, { name: "Cansu", role: "Capsule" }, { name: "Natura", role: "Capsule" }],
  },
  'choregraphy': {
    title: "Choregraphy – We Design Experience",
    bg: '#fff1f1',
    intro: ["Choregraphy est une agence parisienne de design d'expérience. [Ajouter en une phrase ce qu'elle fait et pour quels clients.]", "J'y ai travaillé de juillet 2021 à janvier 2022, comme designer graphique et designer d'expérience junior. [Ajouter les projets sur lesquels j'ai travaillé.]"],
    sections: [
      { title: "Travail UX", kind: 'ux', tag: 'UX design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
      { title: "UX et UI, refonte site et publication", kind: 'ui', tag: 'UI design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
      { title: "Creation Identitee visuelle + crea de contenus", kind: 'branding', tag: 'UX design', paras: ["[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]"], visual: null },
    ],
    recoTitle: "Note de référence",
    reco: [{ name: "Marion Cas", role: "CEO chez @Capsule" }],
  },
};
