// CV (page À propos). Le plus récent en premier.
type Item = { date: string; text: string };

export const experience: Item[] = [
  { date: "Juillet 2024 – aujourd'hui", text: "Designer UX/UI chez Jumanji Studio, start-up studio à impact. Prototypes, design systems, entretiens utilisateurs, tests d'utilisabilité et design de sites web." },
  { date: "Janvier 2023 – aujourd'hui", text: 'Freelance en design UX/UI, graphisme et création de contenus, pour Beyond Growth et des clients privés. Paris · Barcelone.' },
  { date: 'Janvier 2024 – juin 2024', text: "Responsable communication chez brain.storm. Design UX/UI et création de l'identité visuelle. Barcelone." },
  { date: 'Mai 2022 – décembre 2022', text: 'Designer graphique et digital chez Artex, The Alchemy of Art & Finance. Conception visuelle, webdesign, supports internes et externes. Paris.' },
  { date: 'Février 2022 – avril 2022', text: "Designer graphique pour le collectif artistique et engagé Minuit 12, lauréat du programme Créart'UP soutenu par la Ville de Paris. Paris." },
  { date: 'Juillet 2021 – janvier 2022', text: "Designer graphique et designer d'expérience junior chez Choregraphy – We Design Experience. Paris." },
];

export const education: Item[] = [
  { date: 'Octobre 2023 – juin 2024', text: 'Master en Digital Experience Design, BAU, Barcelone (en espagnol).' },
  { date: 'Septembre 2016 – juin 2021', text: 'Master en design graphique et digital, Directrice artistique junior, ECV Paris (en français).' },
  { date: 'Septembre 2019 – décembre 2019', text: "Semestre d'échange en design graphique et digital, Design School Kolding (DSKD), Danemark (en anglais)." },
];

export const other: Item[] = [
  { date: 'Mars 2022 – septembre 2023', text: "Cours d'espagnol et de catalan à Expanish School, World Class et CPNL, Barcelone." },
  { date: '2015 – 2019', text: 'Animatrice de colonies de vacances (été et hiver) avec VIVA, IGESA et des centres de loisirs, France.' },
];
