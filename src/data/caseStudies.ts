// Contenu des pages projets (études de cas), dans les 3 langues.
// - visuals : photos de la section (la 1re s'affiche d'abord, les autres défilent)
// - domains / tools : ce qui s'affiche dans les menus « UX design ▾ » et « Tools ▾ »
// - more : texte complet affiché au clic sur « Voir plus » (HTML simple autorisé)
// Les textes entre [crochets] sont à compléter.
import type { L } from '../i18n';

export type Kind = 'ux' | 'ui' | 'photo' | 'branding';
export type Section = {
  title: L;
  kind: Kind;
  tag: 'UX design' | 'UI design';
  paras: L<string[]>;
  bullets?: L<string[]>;
  after?: L<string[]>;
  more?: L;
  visuals: string[];
  link?: { href: string; kind: 'site' | 'demo' }; // bouton affiché sur le visuel (voir le site / tester la maquette)
  domains: L<string[]>;
  tools: string[];
  learned?: L<{ strong: string; text: string }[]>;
};
export type CaseStudy = {
  title: string;
  bg: string;
  logo?: string;
  wide?: boolean;
  brand?: string; // nom de la partie « identité » : 'Branding' ou 'Identité visuelle' (par défaut)
  intro: L<string[]>;
  sections: Section[];
  recoTitle: L;
  reco: { name: string; role: string }[];
  team?: { title: L; text: L; photos: string[] };
};

const v = (slug: string, n: number, letters: string) => letters.split('').map((l) => `/images/projects/${slug}/${n}-${l}.jpg`);
const same = (s: string): L => ({ fr: s, en: s, es: s , ca: s});
const todo: L = {
  fr: "[À compléter : ce que j'ai fait sur cette partie, en 2-3 phrases courtes.]",
  en: '[To complete: what I did on this part, in 2-3 short sentences.]',
  es: '[Por completar: lo que hice en esta parte, en 2-3 frases cortas.]',
  ca: '[Per completar: el que vaig fer en aquesta part, en 2-3 frases curtes.]',
};
const todoList: L<string[]> = { fr: ['À compléter'], en: ['To complete'], es: ['Por completar'], ca: ['Per completar'] };
const notes: L = { fr: 'Notes des collègues', en: 'Notes from colleagues', es: 'Notas de compañeros', ca: 'Notes de companys' };

export const caseStudies: Record<string, CaseStudy> = {
  homecycle: {
    title: 'HomeCycle',
    bg: '#f1edfd',
    logo: '/images/projects/logos/homecycle.png',
    wide: true,
    brand: 'Branding',
    intro: {
      fr: ["HomeCycle loue de l'électroménager par abonnement. Lave-linge, frigo, lave-vaisselle : l'appareil est livré, entretenu et réparé sans frais. Quand il ne sert plus, il est reconditionné ou réemployé. L'idée : moins acheter, faire durer les machines et apprendre à en prendre soin. Chez HomeCycle, j'ai mené un rebranding complet : nouvelle identité visuelle et logotype, recherche UX avec les utilisateurs et l'équipe, prototypes du site et emails d'onboarding sur Figma, direction artistique des shootings photo et création de contenus pour les réseaux sociaux. Je te laisse découvrir chaque projet en détail ci-dessous."],
      en: ['HomeCycle rents home appliances on a subscription. Washing machine, fridge, dishwasher: the appliance is delivered, maintained and repaired at no extra cost. When it’s no longer needed, it’s refurbished or reused. The idea: buy less, make machines last and learn to take care of them. At HomeCycle, I led a full rebranding: new visual identity and logo, UX research with users and the team, website and onboarding email prototypes in Figma, art direction of the photo shoots and social media content. Discover each project in detail below.'],
      es: ['HomeCycle alquila electrodomésticos por suscripción. Lavadora, nevera, lavavajillas: el aparato se entrega, se mantiene y se repara sin coste. Cuando ya no se usa, se reacondiciona o se reutiliza. La idea: comprar menos, hacer durar las máquinas y aprender a cuidarlas. En HomeCycle dirigí un rebranding completo: nueva identidad visual y logotipo, investigación UX con usuarios y equipo, prototipos de la web y emails de onboarding en Figma, dirección de arte de las sesiones de fotos y contenidos para redes sociales. Descubre cada proyecto en detalle aquí abajo.'],
      ca: ["L'HomeCycle lloga electrodomèstics per subscripció. Rentadora, nevera, rentaplats: l'aparell s'entrega, es manté i es repara sense cost. Quan ja no es fa servir, es recondiciona o es reutilitza. La idea: comprar menys, fer durar les màquines i aprendre a cuidar-les. A HomeCycle vaig dirigir un rebranding complet: nova identitat visual i logotip, recerca UX amb usuaris i equip, prototips de la web i emails d'onboarding a Figma, direcció d'art de les sessions de fotos i continguts per a xarxes socials. Descobreix cada projecte en detall aquí sota."],
    },
    sections: [
      {
        title: { fr: 'Travail UX : User Interviews + Strategy', en: 'UX work: User Interviews + Strategy', es: 'Trabajo UX: User Interviews + Strategy', ca: 'Treball UX: User Interviews + Strategy' },
        kind: 'ux', tag: 'UX design',
        paras: {
          fr: ["Pour comprendre les vrais besoins des clients de HomeCycle, j'ai mené la recherche avec l'équipe en suivant la méthode du double diamant : entretiens utilisateurs, synthèse des insights, priorisation, puis archétypes et défis How Might We…"],
          en: ['To understand what HomeCycle customers really need, I led the research with the team using the double diamond method: user interviews, insight synthesis, prioritisation, then archetypes and How Might We challenges…'],
          es: ['Para entender las necesidades reales de los clientes de HomeCycle, dirigí la investigación con el equipo siguiendo el método del doble diamante: entrevistas a usuarios, síntesis de insights, priorización, y luego arquetipos y retos How Might We…'],
          ca: ["Per entendre les necessitats reals dels clients d'HomeCycle, vaig dirigir la recerca amb l'equip seguint el mètode del doble diamant: entrevistes a usuaris, síntesi d'insights, priorització, i després arquetips i reptes How Might We…"],
        },
        more: {
          fr: "<p>Pour comprendre les vrais besoins des clients de HomeCycle, j'ai mené la recherche avec l'équipe en suivant la méthode du double diamant.</p><ol><li><strong>Entretiens utilisateurs</strong> : 8 entretiens en visio, de 30 à 45 minutes, avec une grille commune : contexte, pains, delights et points à creuser. J'ai pris les notes de la plupart des entretiens et j'en ai mené deux moi-même.</li><li><strong>Synthèse</strong> : nous avons regroupé les réponses en 27 insights.</li><li><strong>Priorisation</strong> : vote en équipe (dot voting), puis classement des besoins selon deux axes : ce qui pèse le plus pour les clients, et ce qui est faisable pour HomeCycle.</li><li><strong>Archétypes et défis</strong> : nous avons créé 4 archétypes, chacun construit à partir de 4 insights : la Débrouillarde débordée, le Frugal frustré, l'Engagé perplexe et l'Indécis démotivé. Pour chacun, nous avons formulé des défis en How Might We, par exemple : « Comment offrir une solution immédiate dès qu'un appareil tombe en panne ? ». Ces défis ont nourri nos sessions d'idéation en équipe.</li></ol>",
          en: "<p>To understand what HomeCycle customers really need, I led the research with the team using the double diamond method.</p><ol><li><strong>User interviews</strong>: 8 video interviews of 30 to 45 minutes, with a shared guide: context, pains, delights and points to dig into. I took notes in most interviews and led two of them myself.</li><li><strong>Synthesis</strong>: we grouped the answers into 27 insights.</li><li><strong>Prioritisation</strong>: team dot voting, then ranking the needs on two axes: what matters most to customers, and what is feasible for HomeCycle.</li><li><strong>Archetypes and challenges</strong>: we created 4 archetypes, each built from 4 insights: the Overwhelmed Resourceful, the Frustrated Frugal, the Puzzled Committed and the Unmotivated Undecided. For each, we wrote How Might We challenges, for example: “How might we offer an immediate solution as soon as an appliance breaks down?”. These challenges fed our team ideation sessions.</li></ol>",
          es: '<p>Para entender las necesidades reales de los clientes de HomeCycle, dirigí la investigación con el equipo siguiendo el método del doble diamante.</p><ol><li><strong>Entrevistas a usuarios</strong>: 8 entrevistas por videollamada de 30 a 45 minutos, con una guía común: contexto, pains, delights y puntos a profundizar. Tomé notas en la mayoría y dirigí dos yo misma.</li><li><strong>Síntesis</strong>: agrupamos las respuestas en 27 insights.</li><li><strong>Priorización</strong>: votación en equipo (dot voting) y clasificación de las necesidades según dos ejes: lo que más pesa para los clientes y lo que es viable para HomeCycle.</li><li><strong>Arquetipos y retos</strong>: creamos 4 arquetipos, cada uno a partir de 4 insights: la Apañada desbordada, el Frugal frustrado, el Comprometido perplejo y el Indeciso desmotivado. Para cada uno formulamos retos How Might We, por ejemplo: «¿Cómo ofrecer una solución inmediata en cuanto un aparato se avería?». Estos retos alimentaron nuestras sesiones de ideación en equipo.</li></ol>',
          ca: "<p>Per entendre les necessitats reals dels clients d'HomeCycle, vaig dirigir la recerca amb l'equip seguint el mètode del doble diamant.</p><ol><li><strong>Entrevistes a usuaris</strong>: 8 entrevistes per videotrucada de 30 a 45 minuts, amb una guia comuna: context, pains, delights i punts per aprofundir. Vaig prendre notes en la majoria i en vaig dirigir dues jo mateixa.</li><li><strong>Síntesi</strong>: vam agrupar les respostes en 27 insights.</li><li><strong>Priorització</strong>: votació en equip (dot voting) i classificació de les necessitats segons dos eixos: el que pesa més per als clients i el que és viable per a HomeCycle.</li><li><strong>Arquetips i reptes</strong>: vam crear 4 arquetips, cadascun a partir de 4 insights: l'Espavilada desbordada, el Frugal frustrat, el Compromès perplex i l'Indecís desmotivat. Per a cadascun vam formular reptes How Might We, per exemple: «Com oferir una solució immediata quan un aparell s'espatlla?». Aquests reptes van alimentar les nostres sessions d'ideació en equip.</li></ol>",
        },
        visuals: v('homecycle', 1, 'abcdef'),
        domains: {
          fr: ['Entretiens utilisateurs', 'Synthèse d’insights', 'Dot voting', 'Priorisation', 'Archétypes', 'How Might We', 'Double diamant'],
          en: ['User interviews', 'Insight synthesis', 'Dot voting', 'Prioritisation', 'Archetypes', 'How Might We', 'Double diamond'],
          es: ['Entrevistas a usuarios', 'Síntesis de insights', 'Dot voting', 'Priorización', 'Arquetipos', 'How Might We', 'Doble diamante'],
          ca: ['Entrevistes a usuaris', "Síntesi d'insights", 'Dot voting', 'Priorització', 'Arquetips', 'How Might We', 'Doble diamant'],
        },
        tools: ['Miro', 'Google Meet', 'Notion'],
        learned: {
          fr: [
            { strong: 'La location doit rassurer.', text: "L'attachement à la propriété freine, sauf si l'offre est clairement rentable et sans risque." },
            { strong: 'En cas de panne, chaque jour compte.', text: 'Les clients veulent une réponse rapide et se sentir accompagnés.' },
            { strong: "Les clients veulent être guidés dans l'entretien de leurs machines.", text: "Cet insight a inspiré nos emails d'onboarding." },
          ],
          en: [
            { strong: 'Renting has to feel safe.', text: 'Attachment to ownership holds people back, unless the offer is clearly worth it and risk-free.' },
            { strong: 'When something breaks, every day counts.', text: 'Customers want a quick answer and to feel supported.' },
            { strong: 'Customers want guidance to maintain their machines.', text: 'This insight inspired our onboarding emails.' },
          ],
          es: [
            { strong: 'El alquiler tiene que dar confianza.', text: 'El apego a la propiedad frena, salvo si la oferta es claramente rentable y sin riesgo.' },
            { strong: 'Cuando hay una avería, cada día cuenta.', text: 'Los clientes quieren una respuesta rápida y sentirse acompañados.' },
            { strong: 'Los clientes quieren que les guíen en el mantenimiento de sus máquinas.', text: 'Este insight inspiró nuestros emails de onboarding.' },
          ],
          ca: [
            { strong: 'El lloguer ha de donar confiança.', text: "L'afecció a la propietat frena, tret que l'oferta sigui clarament rendible i sense risc." },
            { strong: 'Quan hi ha una avaria, cada dia compta.', text: 'Els clients volen una resposta ràpida i sentir-se acompanyats.' },
            { strong: 'Els clients volen que els guiïn en el manteniment de les seves màquines.', text: "Aquest insight va inspirar els nostres emails d'onboarding." },
          ],
        },
      },
      {
        title: { fr: 'Travail UI : Prototyping + Design System', en: 'UI work: Prototyping + Design System', es: 'Trabajo UI: Prototyping + Design System', ca: 'Treball UI: Prototyping + Design System' },
        kind: 'ui', tag: 'UX design',
        paras: {
          fr: ["En partant des insights de la recherche, j'ai conçu le nouveau site de HomeCycle : wireframes, design system, puis prototypes sur Figma, avec beaucoup d'itérations en équipe. J'ai aussi créé les emails d'onboarding…"],
          en: ['Building on the research insights, I designed the new HomeCycle website: wireframes, design system, then prototypes in Figma, with lots of team iterations. I also created the onboarding emails…'],
          es: ['A partir de los insights de la investigación, diseñé la nueva web de HomeCycle: wireframes, design system y prototipos en Figma, con muchas iteraciones en equipo. También creé los emails de onboarding…'],
          ca: ["A partir dels insights de la recerca, vaig dissenyar la nova web d'HomeCycle: wireframes, design system i prototips a Figma, amb moltes iteracions en equip. També vaig crear els emails d'onboarding…"],
        },
        more: {
          fr: "<p>En partant des insights de la recherche, j'ai conçu le nouveau site de HomeCycle sur Figma.</p><ol><li><strong>Wireframes</strong> : j'ai d'abord posé la structure des pages et le parcours client avec ma collègue chargée du copywriting, pour répondre aux défis identifiés en entretien. Par exemple : « Comment rendre plus lisibles les offres de location, sans jargon ni surprise ? ».</li><li><strong>Design system</strong> : j'ai ensuite construit un design system à partir de la nouvelle identité (couleurs, typographies, composants), pour garder une interface cohérente et accessible sur tout le site.</li><li><strong>Prototypage</strong> : j'ai assemblé des prototypes interactifs pour tester les parcours avant le développement.</li><li><strong>Itérations</strong> : chaque version a été revue avec l'équipe, puis ajustée. Il y a eu beaucoup d'allers-retours avant d'arriver au résultat final.</li></ol>",
          en: '<p>Building on the research insights, I designed the new HomeCycle website in Figma.</p><ol><li><strong>Wireframes</strong>: I first laid out the page structure and customer journey with my copywriting colleague, to answer the challenges found in the interviews. For example: “How might we make rental offers easier to read, with no jargon and no surprises?”.</li><li><strong>Design system</strong>: I then built a design system from the new identity (colours, typography, components), to keep the interface consistent and accessible across the site.</li><li><strong>Prototyping</strong>: I put together interactive prototypes to test the journeys before development.</li><li><strong>Iterations</strong>: each version was reviewed with the team, then adjusted. There was a lot of back and forth before the final result.</li></ol>',
          es: '<p>A partir de los insights de la investigación, diseñé la nueva web de HomeCycle en Figma.</p><ol><li><strong>Wireframes</strong>: primero definí la estructura de las páginas y el recorrido del cliente con mi compañera de copywriting, para responder a los retos detectados en las entrevistas. Por ejemplo: «¿Cómo hacer más claras las ofertas de alquiler, sin jerga ni sorpresas?».</li><li><strong>Design system</strong>: después construí un design system a partir de la nueva identidad (colores, tipografías, componentes) para mantener una interfaz coherente y accesible en toda la web.</li><li><strong>Prototipado</strong>: monté prototipos interactivos para probar los recorridos antes del desarrollo.</li><li><strong>Iteraciones</strong>: cada versión se revisó con el equipo y se ajustó. Hubo muchas idas y vueltas antes del resultado final.</li></ol>',
          ca: "<p>A partir dels insights de la recerca, vaig dissenyar la nova web d'HomeCycle a Figma.</p><ol><li><strong>Wireframes</strong>: primer vaig definir l'estructura de les pàgines i el recorregut del client amb la meva companya de copywriting, per respondre als reptes detectats a les entrevistes. Per exemple: «Com fer més clares les ofertes de lloguer, sense argot ni sorpreses?».</li><li><strong>Design system</strong>: després vaig construir un design system a partir de la nova identitat (colors, tipografies, components) per mantenir una interfície coherent i accessible a tota la web.</li><li><strong>Prototipatge</strong>: vaig muntar prototips interactius per provar els recorreguts abans del desenvolupament.</li><li><strong>Iteracions</strong>: cada versió es va revisar amb l'equip i es va ajustar. Hi va haver moltes anades i tornades abans del resultat final.</li></ol>",
        },
        visuals: ['/videos/homecycle-site.mp4'],
        domains: {
          fr: ['Wireframes', 'Parcours client', 'Design system', 'Prototypage', 'Itérations', 'Emails d’onboarding'],
          en: ['Wireframes', 'Customer journey', 'Design system', 'Prototyping', 'Iterations', 'Onboarding emails'],
          es: ['Wireframes', 'Recorrido del cliente', 'Design system', 'Prototipado', 'Iteraciones', 'Emails de onboarding'],
          ca: ['Wireframes', 'Recorregut del client', 'Design system', 'Prototipatge', 'Iteracions', "Emails d'onboarding"],
        },
        tools: ['Figma', 'Miro'],
      },
      {
        title: { fr: 'Travail UX/UI : Onboarding Interactif', en: 'UX/UI work: Interactive Onboarding', es: 'Trabajo UX/UI: Onboarding interactivo', ca: 'Treball UX/UI: Onboarding interactiu' },
        kind: 'ui', tag: 'UX design',
        paras: {
          fr: ["Pour aider chaque client à bien démarrer avec son lave-linge, j'ai conçu un parcours d'onboarding en trois temps : une fiche interactive pensée pour le smartphone, un quiz à J+15 et un mémo à coller sur la machine…"],
          en: ['To help each customer get started with their washing machine, I designed a three-step onboarding journey: an interactive guide made for smartphones, a quiz on day 15 and a memo to stick on the machine…'],
          es: ['Para ayudar a cada cliente a empezar bien con su lavadora, diseñé un onboarding en tres etapas: una ficha interactiva pensada para el móvil, un quiz el día 15 y una nota para pegar en la máquina…'],
          ca: ['Per ajudar cada client a començar bé amb la seva rentadora, vaig dissenyar un onboarding en tres etapes: una fitxa interactiva pensada per al mòbil, un quiz el dia 15 i una nota per enganxar a la màquina…'],
        },
        more: {
          fr: "<p><strong>L'objectif</strong><br/>Un client qui connaît sa machine l'entretient mieux. Résultat : moins de pannes pour lui, et moins de déplacements pour HomeCycle. Ce projet répond directement à un insight de la recherche : les clients veulent être guidés dans l'entretien de leurs appareils.</p><p><strong>Le parcours</strong></p><ol><li><strong>J0 : la fiche interactive.</strong> 2 à 3 jours après la livraison, un mail ouvre une fiche en 7 écrans, un sujet par écran : les particularités de la machine (4 cartes à retourner), l'eau de sa commune, les programmes utiles, les 4 gestes d'entretien animés et l'app hOn.</li><li><strong>J+15 : le quiz « Vrai ou faux ».</strong> 5 idées reçues à trier, sans note ni score, puis 2 questions pour vérifier les bons réflexes (app installée, trappe du filtre repérée).</li><li><strong>Le mémo A5.</strong> Une seule page en noir et blanc, à imprimer et coller sur la machine, avec les repères essentiels et un QR code vers l'espace client.</li></ol><p><strong>Mes choix de design</strong><br/>• <strong>Smartphone d'abord</strong> : une page par sujet plutôt qu'une longue page à faire défiler.<br/>• <strong>Une gamification douce</strong> : ni points ni badges, mais un hublot qui se remplit d'eau au fil de la progression. Le message : « vous avez fait quelque chose d'utile ».<br/>• <strong>Un ton rassurant</strong> : des phrases courtes, jamais infantilisantes, et aucun vocabulaire de panne dès le premier jour.</p><p><strong>Les itérations</strong><br/>Chaque version a été revue avec Laurent, le CPO de HomeCycle. Par exemple : les badges ont été remplacés par une progression, la longue page est devenue une fiche paginée, et l'eau a eu sa propre étape.</p>",
          en: "<p><strong>The goal</strong><br/>A customer who knows their machine takes better care of it. Result: fewer breakdowns for them, and fewer call-outs for HomeCycle. This project answers a research insight directly: customers want guidance to maintain their appliances.</p><p><strong>The journey</strong></p><ol><li><strong>Day 0: the interactive guide.</strong> 2 to 3 days after delivery, an email opens a 7-screen guide, one topic per screen: the machine’s specifics (4 flip cards), the local water, useful programmes, the 4 animated care steps and the hOn app.</li><li><strong>Day 15: the “True or false” quiz.</strong> 5 common beliefs to sort, with no grade or score, then 2 questions to check good habits (app installed, filter hatch found).</li><li><strong>The A5 memo.</strong> A single black and white page to print and stick on the machine, with the key tips and a QR code to the customer area.</li></ol><p><strong>My design choices</strong><br/>• <strong>Smartphone first</strong>: one page per topic rather than one long scrolling page.<br/>• <strong>Gentle gamification</strong>: no points or badges, but a porthole that fills with water as you progress. The message: “you did something useful”.<br/>• <strong>A reassuring tone</strong>: short sentences, never patronising, and no breakdown vocabulary on day one.</p><p><strong>Iterations</strong><br/>Each version was reviewed with Laurent, HomeCycle’s CPO. For example: badges were replaced by a progress bar, the long page became a paginated guide, and water got its own step.</p>",
          es: '<p><strong>El objetivo</strong><br/>Un cliente que conoce su máquina la cuida mejor. Resultado: menos averías para él y menos desplazamientos para HomeCycle. Este proyecto responde directamente a un insight de la investigación: los clientes quieren que les guíen en el mantenimiento de sus aparatos.</p><p><strong>El recorrido</strong></p><ol><li><strong>Día 0: la ficha interactiva.</strong> 2 o 3 días después de la entrega, un email abre una ficha de 7 pantallas, un tema por pantalla: las particularidades de la máquina (4 tarjetas para girar), el agua de su municipio, los programas útiles, los 4 gestos de mantenimiento animados y la app hOn.</li><li><strong>Día 15: el quiz «Verdadero o falso».</strong> 5 ideas preconcebidas para clasificar, sin nota ni puntuación, y luego 2 preguntas para comprobar los buenos reflejos (app instalada, tapa del filtro localizada).</li><li><strong>La nota A5.</strong> Una sola página en blanco y negro para imprimir y pegar en la máquina, con lo esencial y un código QR al área de cliente.</li></ol><p><strong>Mis decisiones de diseño</strong><br/>• <strong>Primero el móvil</strong>: una página por tema en lugar de una página larga.<br/>• <strong>Una gamificación suave</strong>: ni puntos ni insignias, sino un ojo de buey que se llena de agua a medida que avanzas. El mensaje: «has hecho algo útil».<br/>• <strong>Un tono tranquilizador</strong>: frases cortas, nunca infantiles, y nada de vocabulario de averías desde el primer día.</p><p><strong>Las iteraciones</strong><br/>Cada versión se revisó con Laurent, el CPO de HomeCycle. Por ejemplo: las insignias se sustituyeron por una barra de progreso, la página larga se convirtió en una ficha paginada y el agua tuvo su propia etapa.</p>',
          ca: "<p><strong>L'objectiu</strong><br/>Un client que coneix la seva màquina la cuida millor. Resultat: menys avaries per a ell i menys desplaçaments per a HomeCycle. Aquest projecte respon directament a un insight de la recerca: els clients volen que els guiïn en el manteniment dels seus aparells.</p><p><strong>El recorregut</strong></p><ol><li><strong>Dia 0: la fitxa interactiva.</strong> 2 o 3 dies després de l'entrega, un email obre una fitxa de 7 pantalles, un tema per pantalla: les particularitats de la màquina (4 targetes per girar), l'aigua del seu municipi, els programes útils, els 4 gestos de manteniment animats i l'app hOn.</li><li><strong>Dia 15: el quiz «Vertader o fals».</strong> 5 idees preconcebudes per classificar, sense nota ni puntuació, i després 2 preguntes per comprovar els bons reflexos (app instal·lada, tapa del filtre localitzada).</li><li><strong>La nota A5.</strong> Una sola pàgina en blanc i negre per imprimir i enganxar a la màquina, amb l'essencial i un codi QR a l'àrea de client.</li></ol><p><strong>Les meves decisions de disseny</strong><br/>• <strong>Primer el mòbil</strong>: una pàgina per tema en lloc d'una pàgina llarga.<br/>• <strong>Una gamificació suau</strong>: ni punts ni insígnies, sinó un ull de bou que s'omple d'aigua a mesura que avances. El missatge: «has fet una cosa útil».<br/>• <strong>Un to tranquil·litzador</strong>: frases curtes, mai infantils, i res de vocabulari d'avaries des del primer dia.</p><p><strong>Les iteracions</strong><br/>Cada versió es va revisar amb en Laurent, el CPO d'HomeCycle. Per exemple: les insígnies es van substituir per una barra de progrés, la pàgina llarga es va convertir en una fitxa paginada i l'aigua va tenir la seva pròpia etapa.</p>",
        },
        visuals: ['/videos/homecycle-onboarding.mp4'],
        link: { href: 'https://claude.ai/artifact/5WjT1P4qeKYZyYz2Cn659X', kind: 'demo' },
        domains: {
          fr: ['Parcours d’onboarding', 'Mobile first', 'Gamification douce', 'Quiz', 'UX writing', 'Prototypage'],
          en: ['Onboarding journey', 'Mobile first', 'Gentle gamification', 'Quiz', 'UX writing', 'Prototyping'],
          es: ['Recorrido de onboarding', 'Mobile first', 'Gamificación suave', 'Quiz', 'UX writing', 'Prototipado'],
          ca: ["Recorregut d'onboarding", 'Mobile first', 'Gamificació suau', 'Quiz', 'UX writing', 'Prototipatge'],
        },
        tools: ['Figma'],
      },
      {
        title: { fr: 'Shooting Photo et Montage Vidéos', en: 'Photo Shoot and Video Editing', es: 'Sesión de fotos y edición de vídeos', ca: 'Sessió de fotos i edició de vídeos' },
        kind: 'photo', tag: 'UX design',
        paras: {
          fr: ["Pour le nouveau site et les réseaux sociaux, j'ai mené la direction artistique des shootings photo et créé des vidéos pour les ads, du scénario jusqu'au montage…"],
          en: ['For the new website and social media, I art-directed the photo shoots and created videos for the ads, from script to editing…'],
          es: ['Para la nueva web y las redes sociales, llevé la dirección de arte de las sesiones de fotos y creé vídeos para los anuncios, del guion al montaje…'],
          ca: ["Per a la nova web i les xarxes socials, vaig portar la direcció d'art de les sessions de fotos i vaig crear vídeos per als anuncis, del guió al muntatge…"],
        },
        more: {
          fr: "<p><strong>Le shooting photo</strong><br/>J'ai piloté le shooting de A à Z, à Bordeaux, avec l'équipe et un photographe.</p><ol><li>Préparation : écriture des scénarios de chaque scène, organisation de la logistique et répartition des rôles dans l'équipe.</li><li>Sur place : échanges avec le photographe, choix des angles de prise de vue et vérification de la lumière.</li><li>Après le shooting : sélection des photos finales, puis retouches.</li></ol><p>Ces photos servent au nouveau site, aux réseaux sociaux et aux vidéos de présentation. À chaque meetup (Barcelone, Montpellier, Bordeaux, Paris), j'ai aussi produit des contenus photo.</p><p><strong>Les vidéos pour les ads</strong><br/>En parallèle, j'ai créé des vidéos publicitaires de A à Z : storyboard, mise en scène, écriture des textes, tournage, puis montage sur Premiere Pro. Mon entourage s'est prêté au jeu devant la caméra, et les retours de mes collègues m'ont aidée à affiner chaque version.</p>",
          en: '<p><strong>The photo shoot</strong><br/>I ran the shoot from start to finish, in Bordeaux, with the team and a photographer.</p><ol><li>Preparation: writing the script for each scene, organising the logistics and sharing roles within the team.</li><li>On set: working with the photographer, choosing the angles and checking the light.</li><li>After the shoot: selecting the final pictures, then retouching.</li></ol><p>These pictures are used on the new website, social media and presentation videos. At each meetup (Barcelona, Montpellier, Bordeaux, Paris), I also produced photo content.</p><p><strong>Videos for the ads</strong><br/>At the same time, I created ad videos from start to finish: storyboard, staging, copywriting, filming, then editing in Premiere Pro. Friends and family played along in front of the camera, and my colleagues’ feedback helped me refine each version.</p>',
          es: '<p><strong>La sesión de fotos</strong><br/>Dirigí la sesión de principio a fin, en Burdeos, con el equipo y un fotógrafo.</p><ol><li>Preparación: guion de cada escena, organización de la logística y reparto de roles en el equipo.</li><li>En el set: intercambio con el fotógrafo, elección de los ángulos y control de la luz.</li><li>Después: selección de las fotos finales y retoque.</li></ol><p>Estas fotos se usan en la nueva web, en redes sociales y en los vídeos de presentación. En cada meetup (Barcelona, Montpellier, Burdeos, París) también produje contenido fotográfico.</p><p><strong>Los vídeos para los anuncios</strong><br/>Paralelamente, creé vídeos publicitarios de principio a fin: storyboard, puesta en escena, textos, rodaje y montaje en Premiere Pro. Mi entorno se prestó al juego delante de la cámara, y el feedback de mis compañeros me ayudó a afinar cada versión.</p>',
          ca: "<p><strong>La sessió de fotos</strong><br/>Vaig dirigir la sessió de principi a fi, a Bordeus, amb l'equip i un fotògraf.</p><ol><li>Preparació: guió de cada escena, organització de la logística i repartiment de rols a l'equip.</li><li>Al set: intercanvi amb el fotògraf, elecció dels angles i control de la llum.</li><li>Després: selecció de les fotos finals i retoc.</li></ol><p>Aquestes fotos es fan servir a la nova web, a les xarxes socials i als vídeos de presentació. A cada meetup (Barcelona, Montpeller, Bordeus, París) també vaig produir contingut fotogràfic.</p><p><strong>Els vídeos per als anuncis</strong><br/>Paral·lelament, vaig crear vídeos publicitaris de principi a fi: storyboard, posada en escena, textos, rodatge i muntatge a Premiere Pro. El meu entorn es va prestar al joc davant de la càmera, i el feedback dels meus companys em va ajudar a afinar cada versió.</p>",
        },
        visuals: [...v('homecycle', 4, 'a'), '/videos/homecycle-ads.mp4', ...v('homecycle', 4, 'bcd')],
        domains: {
          fr: ['Direction artistique', 'Shooting photo', 'Scénarios', 'Storyboard', 'Tournage', 'Montage vidéo', 'Ads'],
          en: ['Art direction', 'Photo shoot', 'Scripts', 'Storyboard', 'Filming', 'Video editing', 'Ads'],
          es: ['Dirección de arte', 'Sesión de fotos', 'Guiones', 'Storyboard', 'Rodaje', 'Edición de vídeo', 'Ads'],
          ca: ["Direcció d'art", 'Sessió de fotos', 'Guions', 'Storyboard', 'Rodatge', 'Edició de vídeo', 'Ads'],
        },
        tools: ['Premiere Pro', 'Lightroom', 'Photoshop'],
      },
      {
        title: { fr: 'Branding et réseaux sociaux', en: 'Branding and social media', es: 'Branding y redes sociales', ca: 'Branding i xarxes socials' },
        kind: 'branding', tag: 'UX design',
        paras: {
          fr: ["J'ai mené le rebranding complet de HomeCycle, pour une identité plus moderne et plus attractive. J'ai gardé le violet doux de départ et je l'ai associé à un jaune plein de peps…"],
          en: ['I led HomeCycle’s full rebranding, for a more modern and appealing identity. I kept the original soft purple and paired it with a punchy yellow…'],
          es: ['Dirigí el rebranding completo de HomeCycle, para una identidad más moderna y atractiva. Mantuve el violeta suave original y lo combiné con un amarillo lleno de energía…'],
          ca: ["Vaig dirigir el rebranding complet d'HomeCycle, per a una identitat més moderna i atractiva. Vaig mantenir el violeta suau original i el vaig combinar amb un groc ple d'energia…"],
        },
        more: {
          fr: "<p><strong>Le point de départ</strong><br/>HomeCycle veut devenir la marque emblématique de la location d'électroménager en France, avec une offre simple et écolo. Face à Darty ou Boulanger, la marque devait inspirer confiance tout en restant accessible, aussi bien pour un jeune actif qui s'installe que pour une mère de famille qui veut alléger sa charge mentale.</p><p><strong>Ce que j'ai fait</strong></p><ol><li>Les couleurs : j'ai gardé le violet doux, qui portait déjà la douceur et la confiance de la marque, et je l'ai associé à un jaune vif. Ce jaune apporte de l'énergie et attire l'œil sur les boutons et les accroches.</li><li>Les typographies : Coiny pour les titres, ronde et chaleureuse, pour rendre l'électroménager plus sympathique. Space Grotesk pour le texte, moderne et très lisible.</li><li>Le logotype : un nouveau logo plus simple et plus mémorable, avec un pictogramme de machine à laver.</li><li>Les éléments graphiques : formes arrondies, cercles lavande en fond et pastilles pour les accroches, pour un univers cohérent sur tous les supports.</li></ol><p><strong>Les déclinaisons</strong><br/>J'ai ensuite créé les templates pour les réseaux sociaux, les bannières et les autres visuels de la marque, du site aux ads en passant par les emails.</p>",
          en: '<p><strong>The starting point</strong><br/>HomeCycle wants to become the go-to appliance rental brand in France, with a simple, eco-friendly offer. Up against Darty or Boulanger, the brand had to inspire trust while staying approachable, for a young professional moving in as well as for a mum who wants to lighten her mental load.</p><p><strong>What I did</strong></p><ol><li>Colours: I kept the soft purple, which already carried the brand’s gentleness and trust, and paired it with a bright yellow. This yellow brings energy and draws the eye to buttons and headlines.</li><li>Typography: Coiny for headings, round and warm, to make appliances feel friendlier. Space Grotesk for body text, modern and very readable.</li><li>Logo: a new, simpler and more memorable logo, with a washing machine icon.</li><li>Graphic elements: rounded shapes, lavender circles in the background and pills for headlines, for a consistent world across all media.</li></ol><p><strong>Roll-out</strong><br/>I then created the templates for social media, banners and the brand’s other visuals, from the website to the ads and emails.</p>',
          es: '<p><strong>El punto de partida</strong><br/>HomeCycle quiere convertirse en la marca de referencia del alquiler de electrodomésticos en Francia, con una oferta sencilla y ecológica. Frente a Darty o Boulanger, la marca debía inspirar confianza sin dejar de ser cercana, tanto para un joven que se independiza como para una madre que quiere aligerar su carga mental.</p><p><strong>Lo que hice</strong></p><ol><li>Los colores: mantuve el violeta suave, que ya transmitía la dulzura y la confianza de la marca, y lo combiné con un amarillo vivo. Este amarillo aporta energía y atrae la mirada hacia los botones y los titulares.</li><li>Las tipografías: Coiny para los títulos, redonda y cálida, para hacer los electrodomésticos más simpáticos. Space Grotesk para el texto, moderna y muy legible.</li><li>El logotipo: un logo nuevo, más sencillo y memorable, con un pictograma de lavadora.</li><li>Los elementos gráficos: formas redondeadas, círculos lavanda de fondo y etiquetas para los titulares, para un universo coherente en todos los soportes.</li></ol><p><strong>Las declinaciones</strong><br/>Después creé las plantillas para redes sociales, los banners y los demás visuales de la marca, de la web a los anuncios pasando por los emails.</p>',
          ca: "<p><strong>El punt de partida</strong><br/>HomeCycle vol convertir-se en la marca de referència del lloguer d'electrodomèstics a França, amb una oferta senzilla i ecològica. Davant de Darty o Boulanger, la marca havia d'inspirar confiança sense deixar de ser propera, tant per a un jove que s'independitza com per a una mare que vol alleugerir la seva càrrega mental.</p><p><strong>El que vaig fer</strong></p><ol><li>Els colors: vaig mantenir el violeta suau, que ja transmetia la dolçor i la confiança de la marca, i el vaig combinar amb un groc viu. Aquest groc aporta energia i atreu la mirada cap als botons i els titulars.</li><li>Les tipografies: Coiny per als títols, rodona i càlida, per fer els electrodomèstics més simpàtics. Space Grotesk per al text, moderna i molt llegible.</li><li>El logotip: un logo nou, més senzill i memorable, amb un pictograma de rentadora.</li><li>Els elements gràfics: formes arrodonides, cercles lavanda de fons i etiquetes per als titulars, per a un univers coherent en tots els suports.</li></ol><p><strong>Les declinacions</strong><br/>Després vaig crear les plantilles per a xarxes socials, els bàners i els altres visuals de la marca, de la web als anuncis passant pels emails.</p>",
        },
        visuals: v('homecycle', 5, 'abcdefg'),
        domains: {
          fr: ['Rebranding', 'Logotype', 'Charte graphique', 'Couleurs & typographies', 'Templates réseaux sociaux', 'Bannières', 'Ads'],
          en: ['Rebranding', 'Logo design', 'Brand guidelines', 'Colours & typography', 'Social media templates', 'Banners', 'Ads'],
          es: ['Rebranding', 'Logotipo', 'Manual de marca', 'Colores y tipografías', 'Plantillas para redes', 'Banners', 'Ads'],
          ca: ['Rebranding', 'Logotip', 'Manual de marca', 'Colors i tipografies', 'Plantilles per a xarxes', 'Bàners', 'Ads'],
        },
        tools: ['Illustrator', 'Figma', 'Photoshop'],
      },
    ],
    recoTitle: notes,
    reco: [
      { name: 'Prenom', role: 'Titre chez @Startup' },
      { name: 'Le photographe', role: 'le photographe' },
      { name: 'Valentin', role: 'Chez HC' },
    ],
  },

  'capsule-club': {
    title: 'Capsule Club',
    bg: '#fff7ed',
    intro: {
      fr: [
        'Capsule Club emmène les équipes sur le terrain, chez des pionniers de la transition écologique. Au programme : séminaires, team buildings et learning expeditions, en ce moment en région PACA. On y découvre par exemple un restaurant qui cuisine au soleil ou un transport de marchandises à la voile.',
        "J'ai accompagné Capsule Club depuis ses débuts : recherche utilisateur, construction de l'offre, identité visuelle, site web et supports de communication.",
      ],
      en: [
        'Capsule Club takes teams out into the field, to meet pioneers of the ecological transition. On the programme: seminars, team buildings and learning expeditions, currently in the PACA region. You might discover a restaurant that cooks with the sun, or goods transported by sail.',
        'I’ve supported Capsule Club since the very beginning: user research, building the offer, visual identity, website and communication materials.',
      ],
      es: [
        'Capsule Club lleva a los equipos al terreno, con pioneros de la transición ecológica. En el programa: seminarios, team buildings y learning expeditions, ahora mismo en la región PACA. Se descubre, por ejemplo, un restaurante que cocina con el sol o un transporte de mercancías a vela.',
        'Acompaño a Capsule Club desde sus inicios: investigación de usuarios, construcción de la oferta, identidad visual, web y soportes de comunicación.',
      ],
      ca: [
        "Capsule Club porta els equips al terreny, amb pioners de la transició ecològica. Al programa: seminaris, team buildings i learning expeditions, ara mateix a la regió PACA. S'hi descobreix, per exemple, un restaurant que cuina amb el sol o un transport de mercaderies a vela.",
        "Acompanyo Capsule Club des dels seus inicis: recerca d'usuaris, construcció de l'oferta, identitat visual, web i suports de comunicació.",
      ],
    },
    sections: [
      {
        title: { fr: 'Travail UX', en: 'UX work', es: 'Trabajo UX', ca: 'Treball UX' },
        kind: 'ux', tag: 'UX design',
        paras: { fr: ["Pour bien comprendre les futurs clients, j'ai mené la recherche sur un board Miro."], en: ['To really understand future customers, I led the research on a Miro board.'], es: ['Para entender bien a los futuros clientes, dirigí la investigación en un tablero de Miro.'], ca: ['Per entendre bé els futurs clients, vaig dirigir la recerca en un tauler de Miro.'] },
        bullets: {
          fr: ['Entretiens et création des personas et archétypes.', 'Définition des problématiques avec des questions « Comment pourrions-nous… ? ».', "Architecture du site et de l'offre, organisée autour des besoins des clients."],
          en: ['Interviews and creation of personas and archetypes.', 'Defining the problems with “How might we…?” questions.', 'Website and offer architecture, organised around customer needs.'],
          es: ['Entrevistas y creación de personas y arquetipos.', 'Definición de los problemas con preguntas «¿Cómo podríamos…?».', 'Arquitectura de la web y de la oferta, organizada en torno a las necesidades de los clientes.'],
          ca: ['Entrevistes i creació de persones i arquetips.', 'Definició dels problemes amb preguntes «Com podríem…?».', "Arquitectura de la web i de l'oferta, organitzada al voltant de les necessitats dels clients."],
        },
        visuals: v('capsule-club', 1, 'abcdefg'),
        domains: {
          fr: ['Entretiens', 'Pain points & insights', 'Personas', 'Archétypes', 'How Might We', 'Architecture de l’offre', 'Architecture du site'],
          en: ['Interviews', 'Pain points & insights', 'Personas', 'Archetypes', 'How Might We', 'Offer architecture', 'Site architecture'],
          es: ['Entrevistas', 'Pain points e insights', 'Personas', 'Arquetipos', 'How Might We', 'Arquitectura de la oferta', 'Arquitectura de la web'],
          ca: ['Entrevistes', 'Pain points i insights', 'Persones', 'Arquetips', 'How Might We', "Arquitectura de l'oferta", 'Arquitectura de la web'],
        },
        tools: ['Miro', 'Notion'],
      },
      {
        title: { fr: 'Travail UI et production', en: 'UI work and production', es: 'Trabajo UI y producción', ca: 'Treball UI i producció' },
        kind: 'ui', tag: 'UI design',
        paras: {
          fr: ["J'ai construit le design system du site, puis j'ai publié le site moi-même.", "Pour le développement, j'ai travaillé avec Claude (IA), GitHub et Vercel."],
          en: ['I built the website’s design system, then published the site myself.', 'For development, I worked with Claude (AI), GitHub and Vercel.'],
          es: ['Construí el design system de la web y la publiqué yo misma.', 'Para el desarrollo, trabajé con Claude (IA), GitHub y Vercel.'],
          ca: ['Vaig construir el design system de la web i la vaig publicar jo mateixa.', 'Per al desenvolupament, vaig treballar amb Claude (IA), GitHub i Vercel.'],
        },
        visuals: ['/videos/capsule-site.mp4', ...v('capsule-club', 2, 'bc')],
        link: { href: 'https://capsuleclub.fr/', kind: 'site' },
        domains: {
          fr: ['Design system', 'Maquettes', 'Responsive', 'Développement avec l’IA', 'Mise en ligne'],
          en: ['Design system', 'Mockups', 'Responsive', 'AI-assisted development', 'Publishing'],
          es: ['Design system', 'Maquetas', 'Responsive', 'Desarrollo con IA', 'Publicación'],
          ca: ['Design system', 'Maquetes', 'Responsive', 'Desenvolupament amb IA', 'Publicació'],
        },
        tools: ['Figma', 'Claude (IA)', 'GitHub', 'Vercel'],
      },
      {
        title: { fr: "Création de l'identité visuelle", en: 'Creating the visual identity', es: 'Creación de la identidad visual', ca: "Creació de la identitat visual" },
        kind: 'branding', tag: 'UX design',
        paras: {
          fr: ["J'ai créé l'identité visuelle de Capsule Club, puis je l'ai fait évoluer au fil des retours de l'équipe. [Ajouter l'intention : couleurs, typo, logo.]", "Je l'ai ensuite déclinée sur les supports : affiche et plaquette pour l'événement « La Fête de la Low'tomne » à Marseille, [deck Tour de France des industries sobres et souveraines — à confirmer]."],
          en: ['I created Capsule Club’s visual identity, then evolved it based on the team’s feedback. [Add the intention: colours, type, logo.]', 'I then rolled it out across materials: poster and brochure for the “La Fête de la Low’tomne” event in Marseille, [Tour de France of sober and sovereign industries deck — to confirm].'],
          es: ['Creé la identidad visual de Capsule Club y la hice evolucionar según el feedback del equipo. [Añadir la intención: colores, tipografía, logo.]', 'Después la declinamos en los soportes: cartel y folleto para el evento «La Fête de la Low’tomne» en Marsella, [deck Tour de France de las industrias sobrias y soberanas — por confirmar].'],
          ca: ["Vaig crear la identitat visual de Capsule Club i la vaig fer evolucionar segons el feedback de l'equip. [Afegir la intenció: colors, tipografia, logo.]", "Després la vam declinar en els suports: cartell i fullet per a l'esdeveniment «La Fête de la Low’tomne» a Marsella, [deck Tour de France de les indústries sòbries i sobiranes — per confirmar]."],
        },
        visuals: v('capsule-club', 3, 'abcd'),
        domains: {
          fr: ['Identité visuelle', 'Logotype', 'Couleurs & typographies', 'Formes graphiques', 'Affiche', 'Plaquette'],
          en: ['Visual identity', 'Logo design', 'Colours & typography', 'Graphic shapes', 'Poster', 'Brochure'],
          es: ['Identidad visual', 'Logotipo', 'Colores y tipografías', 'Formas gráficas', 'Cartel', 'Folleto'],
          ca: ['Identitat visual', 'Logotip', 'Colors i tipografies', 'Formes gràfiques', 'Cartell', 'Fullet'],
        },
        tools: ['Illustrator', 'InDesign', 'Figma'],
      },
    ],
    recoTitle: notes,
    reco: [
      { name: 'Yohan Lafond', role: 'CEO chez @Capsule' },
      { name: 'Felix', role: 'Capsule' },
      { name: 'Nelly', role: 'Capsule' },
    ],
  },

  'jumanji-studio': {
    title: 'Jumanji Studio',
    bg: '#f2fff1',
    intro: {
      fr: [
        "Jumanji Studio est un start-up studio à impact. Sa mission : créer et faire grandir des entreprises qui proposent de nouveaux modes de vie et de consommation. C'est lui qui a lancé HomeCycle, Gaia Connect, Capsule Club ou encore Opaléa.",
        "Chez Jumanji, j'ai travaillé sur la recherche de nouvelles idées d'entreprises, la nouvelle identité visuelle et le site web.",
      ],
      en: [
        'Jumanji Studio is an impact start-up studio. Its mission: to create and grow companies that offer new ways of living and consuming. It launched HomeCycle, Gaia Connect, Capsule Club and Opaléa.',
        'At Jumanji, I worked on researching new business ideas, the new visual identity and the website.',
      ],
      es: [
        'Jumanji Studio es un start-up studio de impacto. Su misión: crear y hacer crecer empresas que proponen nuevos modos de vida y de consumo. Lanzó HomeCycle, Gaia Connect, Capsule Club u Opaléa.',
        'En Jumanji trabajé en la búsqueda de nuevas ideas de empresa, la nueva identidad visual y la web.',
      ],
      ca: [
        "Jumanji Studio és un start-up studio d'impacte. La seva missió: crear i fer créixer empreses que proposen noves maneres de viure i de consumir. Ha llançat HomeCycle, Gaia Connect, Capsule Club o Opaléa.",
        "A Jumanji vaig treballar en la recerca de noves idees d'empresa, la nova identitat visual i la web.",
      ],
    },
    sections: [
      {
        title: { fr: 'Travail UX sur la déconsommation', en: 'UX work on de-consumption', es: 'Trabajo UX sobre el desconsumo', ca: 'Treball UX sobre el desconsum' },
        kind: 'ux', tag: 'UX design',
        paras: {
          fr: ["Chaque année, Jumanji explore quelques grands sujets à impact. J'ai participé à celui de la déconsommation."],
          en: ['Every year, Jumanji explores a few big impact topics. I took part in the one on de-consumption.'],
          es: ['Cada año, Jumanji explora algunos grandes temas de impacto. Participé en el del desconsumo.'],
          ca: ['Cada any, Jumanji explora alguns grans temes d\'impacte. Vaig participar en el del desconsum.'],
        },
        bullets: {
          fr: ['Écriture et itération de storyboards.', 'Entretiens utilisateurs.', 'Recherche des insights et des points de douleur.'],
          en: ['Writing and iterating storyboards.', 'User interviews.', 'Finding insights and pain points.'],
          es: ['Escritura e iteración de storyboards.', 'Entrevistas a usuarios.', 'Búsqueda de insights y puntos de dolor.'],
          ca: ['Escriptura i iteració de storyboards.', 'Entrevistes a usuaris.', 'Recerca d\'insights i punts de dolor.'],
        },
        after: { fr: ['Ce travail a donné naissance à une nouvelle start-up : Capsule Club.'], en: ['This work gave birth to a new start-up: Capsule Club.'], es: ['Este trabajo dio origen a una nueva start-up: Capsule Club.'], ca: ['Aquest treball va donar origen a una nova start-up: Capsule Club.'] },
        visuals: v('jumanji-studio', 1, 'abcde'),
        domains: {
          fr: ['Storyboards', 'Entretiens utilisateurs', 'Extraction d’insights', 'Points de douleur', 'Opportunités & hypothèses', 'Idéation'],
          en: ['Storyboards', 'User interviews', 'Insight extraction', 'Pain points', 'Opportunities & hypotheses', 'Ideation'],
          es: ['Storyboards', 'Entrevistas a usuarios', 'Extracción de insights', 'Puntos de dolor', 'Oportunidades e hipótesis', 'Ideación'],
          ca: ['Storyboards', 'Entrevistes a usuaris', "Extracció d'insights", 'Punts de dolor', 'Oportunitats i hipòtesis', 'Ideació'],
        },
        tools: ['Miro', 'Figma'],
      },
      {
        title: { fr: 'UX/UI, refonte du site et publication', en: 'UX/UI, website redesign and publishing', es: 'UX/UI, rediseño de la web y publicación', ca: 'UX/UI, redisseny de la web i publicació' },
        kind: 'ui', tag: 'UI design',
        paras: {
          fr: ["J'ai refait le site de Jumanji Studio avec la nouvelle charte : wireframes, design system sur Figma, prototypage.", "J'ai ensuite publié le site sur Webflow."],
          en: ['I redesigned the Jumanji Studio website with the new brand: wireframes, design system in Figma, prototyping.', 'I then published the site on Webflow.'],
          es: ['Rehice la web de Jumanji Studio con la nueva identidad: wireframes, design system en Figma, prototipado.', 'Después publiqué la web en Webflow.'],
          ca: ['Vaig refer la web de Jumanji Studio amb la nova identitat: wireframes, design system a Figma, prototipatge.', 'Després vaig publicar la web a Webflow.'],
        },
        visuals: ['/videos/jumanji-site.mp4', ...v('jumanji-studio', 2, 'b')],
        link: { href: 'https://www.jumanji.studio/', kind: 'site' },
        domains: {
          fr: ['Wireframes', 'Design system', 'Prototypage', 'Responsive', 'Intégration Webflow'],
          en: ['Wireframes', 'Design system', 'Prototyping', 'Responsive', 'Webflow build'],
          es: ['Wireframes', 'Design system', 'Prototipado', 'Responsive', 'Maquetación en Webflow'],
          ca: ['Wireframes', 'Design system', 'Prototipatge', 'Responsive', 'Maquetació a Webflow'],
        },
        tools: ['Figma', 'Webflow'],
      },
      {
        title: { fr: 'Identité visuelle et création de contenus', en: 'Visual identity and content creation', es: 'Identidad visual y creación de contenidos', ca: 'Identitat visual i creació de continguts' },
        kind: 'branding', tag: 'UX design',
        paras: {
          fr: ["J'ai refait toute l'identité visuelle de Jumanji, logotype compris. Je l'ai déclinée sur LinkedIn, les réseaux sociaux et les présentations [dont le pitch deck Jumanji 2030 — à confirmer].", "J'ai aussi aidé sur les contenus : photos pendant les meetups et préparation de shootings pour les réseaux sociaux."],
          en: ['I redid Jumanji’s whole visual identity, logo included. I rolled it out on LinkedIn, social media and presentations [including the Jumanji 2030 pitch deck — to confirm].', 'I also helped with content: pictures during meetups and preparing photo shoots for social media.'],
          es: ['Rehice toda la identidad visual de Jumanji, logotipo incluido. La declinamos en LinkedIn, redes sociales y presentaciones [incluido el pitch deck Jumanji 2030 — por confirmar].', 'También ayudé con los contenidos: fotos durante los meetups y preparación de sesiones de fotos para redes sociales.'],
          ca: ['Vaig refer tota la identitat visual de Jumanji, logotip inclòs. La vam declinar a LinkedIn, xarxes socials i presentacions [inclòs el pitch deck Jumanji 2030 — per confirmar].', 'També vaig ajudar amb els continguts: fotos durant els meetups i preparació de sessions de fotos per a xarxes socials.'],
        },
        visuals: v('jumanji-studio', 3, 'abc'),
        domains: {
          fr: ['Identité visuelle', 'Logotype', 'Charte graphique', 'Portraits & supports', 'LinkedIn', 'Présentations', 'Photo'],
          en: ['Visual identity', 'Logo design', 'Brand guidelines', 'Portraits & materials', 'LinkedIn', 'Presentations', 'Photography'],
          es: ['Identidad visual', 'Logotipo', 'Manual de marca', 'Retratos y soportes', 'LinkedIn', 'Presentaciones', 'Fotografía'],
          ca: ['Identitat visual', 'Logotip', 'Manual de marca', 'Retrats i suports', 'LinkedIn', 'Presentacions', 'Fotografia'],
        },
        tools: ['Illustrator', 'Figma', 'Photoshop'],
      },
    ],
    recoTitle: notes,
    reco: [
      { name: 'Yohan Lafond', role: 'CEO chez @Capsule' },
      { name: 'Marine', role: 'Capsule' },
      { name: 'Val', role: 'Capsule' },
    ],
    team: {
      title: { fr: 'Photos avec toutes les équipes de Jumanji Studio !', en: 'Pictures with all the Jumanji Studio teams!', es: '¡Fotos con todos los equipos de Jumanji Studio!', ca: 'Fotos amb tots els equips de Jumanji Studio!' },
      text: {
        fr: "Un bon travail vient aussi d'une bonne équipe. Nous travaillons à distance, mais tous les trois mois, les équipes de HomeCycle, Gaia Connect, Beyond Growth et Jumanji se retrouvent. Ces meetups servent à faire avancer les projets, à clarifier les priorités… et à partager de vrais bons moments.",
        en: 'Good work also comes from a good team. We work remotely, but every three months the HomeCycle, Gaia Connect, Beyond Growth and Jumanji teams get together. These meetups help move projects forward, clarify priorities… and share some really good moments.',
        es: 'Un buen trabajo también viene de un buen equipo. Trabajamos en remoto, pero cada tres meses los equipos de HomeCycle, Gaia Connect, Beyond Growth y Jumanji nos reunimos. Estos meetups sirven para avanzar en los proyectos, aclarar prioridades… y compartir muy buenos momentos.',
        ca: "Una bona feina també ve d'un bon equip. Treballem en remot, però cada tres mesos els equips d'HomeCycle, Gaia Connect, Beyond Growth i Jumanji ens reunim. Aquests meetups serveixen per avançar en els projectes, aclarir prioritats… i compartir molt bons moments.",
      },
      photos: [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/projects/jumanji-studio/team/${n}.jpg`),
    },
  },

  gaiaconnect: {
    title: 'Gaia Connect x Le Tournant',
    bg: '#f1fbff',
    intro: {
      fr: [
        'Gaia Connect est une plateforme de mentorat. Elle aide les personnes qui veulent se reconvertir vers un métier à impact. Plus de 300 mentors bénévoles y partagent leur expérience.',
        "Le Tournant, c'est la porte d'entrée vers les carrières à impact, portée par la même équipe. On y trouve des guides, des formations et des bilans de compétences.",
        "J'ai travaillé sur les deux. Pour Gaia Connect, j'ai décliné la charte existante et créé des contenus. Pour Le Tournant, j'ai créé l'identité visuelle à partir de celle de Gaia, et conçu l'expérience du site.",
      ],
      en: [
        'Gaia Connect is a mentoring platform. It helps people who want to switch to an impact job. More than 300 volunteer mentors share their experience there.',
        'Le Tournant is the gateway to impact careers, run by the same team. It offers guides, training and skills assessments.',
        'I worked on both. For Gaia Connect, I rolled out the existing brand and created content. For Le Tournant, I created the visual identity based on Gaia’s, and designed the website experience.',
      ],
      es: [
        'Gaia Connect es una plataforma de mentoría. Ayuda a las personas que quieren reconvertirse hacia un trabajo de impacto. Más de 300 mentores voluntarios comparten allí su experiencia.',
        'Le Tournant es la puerta de entrada a las carreras de impacto, del mismo equipo. Ofrece guías, formaciones y balances de competencias.',
        'Trabajé en los dos. Para Gaia Connect, declinamos la identidad existente y creé contenidos. Para Le Tournant, creé la identidad visual a partir de la de Gaia y diseñé la experiencia de la web.',
      ],
      ca: [
        "Gaia Connect és una plataforma de mentoria. Ajuda les persones que volen reconvertir-se cap a una feina d'impacte. Més de 300 mentors voluntaris hi comparteixen la seva experiència.",
        "Le Tournant és la porta d'entrada a les carreres d'impacte, del mateix equip. Ofereix guies, formacions i balanços de competències.",
        "Vaig treballar en tots dos. Per a Gaia Connect, vam declinar la identitat existent i vaig crear continguts. Per a Le Tournant, vaig crear la identitat visual a partir de la de Gaia i vaig dissenyar l'experiència de la web.",
      ],
    },
    sections: [
      {
        title: { fr: 'Travail UX/UI sur Le Tournant', en: 'UX/UI work on Le Tournant', es: 'Trabajo UX/UI en Le Tournant', ca: 'Treball UX/UI a Le Tournant' },
        kind: 'ui', tag: 'UX design',
        paras: {
          fr: ["J'ai créé les wireframes d'une marketplace de formations et d'accompagnements.", "J'ai ensuite conçu le design system et les maquettes du site, développé avec l'aide d'un développeur."],
          en: ['I created the wireframes for a marketplace of training and coaching programmes.', 'I then designed the design system and the website mockups, built with the help of a developer.'],
          es: ['Creé los wireframes de un marketplace de formaciones y acompañamientos.', 'Después diseñé el design system y las maquetas de la web, desarrollada con la ayuda de un desarrollador.'],
          ca: ['Vaig crear els wireframes d\'un marketplace de formacions i acompanyaments.', 'Després vaig dissenyar el design system i les maquetes de la web, desenvolupada amb l\'ajuda d\'un desenvolupador.'],
        },
        visuals: ['/videos/gaia-letournant.mp4', ...v('gaiaconnect', 1, 'bc')],
        domains: {
          fr: ['Wireframes', 'Marketplace', 'Identité visuelle', 'Design system', 'Maquettes web & mobile', 'Suivi du développement'],
          en: ['Wireframes', 'Marketplace', 'Visual identity', 'Design system', 'Web & mobile mockups', 'Development follow-up'],
          es: ['Wireframes', 'Marketplace', 'Identidad visual', 'Design system', 'Maquetas web y móvil', 'Seguimiento del desarrollo'],
          ca: ['Wireframes', 'Marketplace', 'Identitat visual', 'Design system', 'Maquetes web i mòbil', 'Seguiment del desenvolupament'],
        },
        tools: ['Figma', 'Illustrator'],
      },
      {
        title: { fr: "Création d'ads et contenus visuels", en: 'Ads and visual content', es: 'Creación de ads y contenidos visuales', ca: "Creació d'ads i continguts visuals" },
        kind: 'branding', tag: 'UI design',
        paras: {
          fr: ["J'ai décliné la charte Gaia Connect sur différents supports : kakemonos, réseaux sociaux, visuels de communication.", "J'ai aussi créé des ads et des vidéos pour les réseaux sociaux. Une question m'a guidée : comment capter l'attention dès les premières secondes ?"],
          en: ['I rolled out the Gaia Connect brand across different materials: roll-up banners, social media, communication visuals.', 'I also created ads and videos for social media. One question guided me: how do you catch attention in the first few seconds?'],
          es: ['Declinamos la identidad de Gaia Connect en distintos soportes: roll-ups, redes sociales, visuales de comunicación.', 'También creé anuncios y vídeos para redes sociales. Una pregunta me guió: ¿cómo captar la atención desde los primeros segundos?'],
          ca: ['Vam declinar la identitat de Gaia Connect en diferents suports: roll-ups, xarxes socials, visuals de comunicació.', 'També vaig crear anuncis i vídeos per a xarxes socials. Una pregunta em va guiar: com captar l\'atenció des dels primers segons?'],
        },
        visuals: v('gaiaconnect', 2, 'abcd'),
        domains: {
          fr: ['Déclinaison de charte', 'Ads', 'Vidéos', 'Réseaux sociaux', 'Kakemonos', 'Visuels de communication'],
          en: ['Brand roll-out', 'Ads', 'Videos', 'Social media', 'Roll-up banners', 'Communication visuals'],
          es: ['Declinación de marca', 'Ads', 'Vídeos', 'Redes sociales', 'Roll-ups', 'Visuales de comunicación'],
          ca: ['Declinació de marca', 'Ads', 'Vídeos', 'Xarxes socials', 'Roll-ups', 'Visuals de comunicació'],
        },
        tools: ['Figma', 'Illustrator', 'Premiere Pro'],
      },
    ],
    recoTitle: notes,
    reco: [
      { name: 'Ben', role: 'CEO chez @Capsule' },
      { name: 'Eloise ? la codeuse', role: 'Capsule' },
      { name: 'Val', role: 'Capsule' },
    ],
  },

  'marion-cas': {
    title: 'Marion Cas',
    bg: '#fff5c3',
    intro: {
      fr: [
        "Marion Cas est consultante en marketing et IA pour les marques grand public. Ancienne directrice marketing chez L'Oréal, elle aide les équipes à produire plus de contenu grâce à l'IA, sans perdre l'identité de la marque.",
        "Pour Marion, j'ai créé l'identité visuelle, le site web et ses visuels LinkedIn.",
      ],
      en: [
        'Marion Cas is a marketing and AI consultant for consumer brands. A former marketing director at L’Oréal, she helps teams produce more content with AI, without losing the brand’s identity.',
        'For Marion, I created the visual identity, the website and her LinkedIn visuals.',
      ],
      es: [
        'Marion Cas es consultora de marketing e IA para marcas de gran consumo. Exdirectora de marketing en L’Oréal, ayuda a los equipos a producir más contenido gracias a la IA, sin perder la identidad de la marca.',
        'Para Marion creé la identidad visual, la web y sus visuales de LinkedIn.',
      ],
      ca: [
        "Marion Cas és consultora de màrqueting i IA per a marques de gran consum. Exdirectora de màrqueting a L’Oréal, ajuda els equips a produir més contingut gràcies a la IA, sense perdre la identitat de la marca.",
        'Per a la Marion vaig crear la identitat visual, la web i els seus visuals de LinkedIn.',
      ],
    },
    sections: [
      {
        title: { fr: 'Construction du site web, de A à Z', en: 'Building the website, from A to Z', es: 'Construcción de la web, de la A a la Z', ca: "Construcció de la web, de l'A a la Z" },
        kind: 'ui', tag: 'UX design',
        paras: {
          fr: ["J'ai conçu et produit tout le site marion-cas.com : design system, maquettes, puis mise en ligne."],
          en: ['I designed and produced the whole marion-cas.com website: design system, mockups, then publishing.'],
          es: ['Diseñé y produje toda la web marion-cas.com: design system, maquetas y publicación.'],
          ca: ['Vaig dissenyar i produir tota la web marion-cas.com: design system, maquetes i publicació.'],
        },
        visuals: ['/videos/marion-site.mp4', ...v('marion-cas', 1, 'b')],
        link: { href: 'https://www.marion-cas.com/', kind: 'site' },
        domains: {
          fr: ['Arborescence', 'Design system', 'Maquettes web & mobile', 'Copywriting', 'Mise en ligne'],
          en: ['Site map', 'Design system', 'Web & mobile mockups', 'Copywriting', 'Publishing'],
          es: ['Arquitectura', 'Design system', 'Maquetas web y móvil', 'Copywriting', 'Publicación'],
          ca: ['Arquitectura', 'Design system', 'Maquetes web i mòbil', 'Copywriting', 'Publicació'],
        },
        tools: ['Figma', 'Webflow'],
      },
      {
        title: { fr: "Création de l'identité et branding LinkedIn", en: 'Identity and LinkedIn branding', es: 'Creación de la identidad y branding de LinkedIn', ca: 'Creació de la identitat i branding de LinkedIn' },
        kind: 'branding', tag: 'UI design',
        paras: {
          fr: ["J'ai commencé par beaucoup de recherches et d'essais pour trouver le bon style. Le résultat : une charte [à décrire en une phrase].", "Sur LinkedIn, j'ai créé sa bannière, ses visuels de sélection et sa photo de profil. J'ai aussi écrit et mis en forme certains de ses posts."],
          en: ['I started with lots of research and tests to find the right style. The result: brand guidelines [to describe in one sentence].', 'On LinkedIn, I created her banner, featured visuals and profile picture. I also wrote and designed some of her posts.'],
          es: ['Empecé con mucha investigación y pruebas para encontrar el estilo adecuado. El resultado: un manual de marca [a describir en una frase].', 'En LinkedIn creé su banner, sus visuales destacados y su foto de perfil. También escribí y maqueté algunos de sus posts.'],
          ca: ['Vaig començar amb molta recerca i proves per trobar l\'estil adequat. El resultat: un manual de marca [a descriure en una frase].', 'A LinkedIn vaig crear el seu bàner, els seus visuals destacats i la seva foto de perfil. També vaig escriure i maquetar alguns dels seus posts.'],
        },
        visuals: v('marion-cas', 2, 'abc'),
        domains: {
          fr: ['Recherches graphiques', 'Charte graphique', 'Couleurs & typographies', 'Bannière LinkedIn', 'Visuels de posts', 'Rédaction'],
          en: ['Visual research', 'Brand guidelines', 'Colours & typography', 'LinkedIn banner', 'Post visuals', 'Copywriting'],
          es: ['Investigación gráfica', 'Manual de marca', 'Colores y tipografías', 'Banner de LinkedIn', 'Visuales de posts', 'Redacción'],
          ca: ['Recerca gràfica', 'Manual de marca', 'Colors i tipografies', 'Bàner de LinkedIn', 'Visuals de posts', 'Redacció'],
        },
        tools: ['Illustrator', 'Figma', 'Photoshop'],
      },
    ],
    recoTitle: { fr: 'Avis du client !', en: 'Client review!', es: '¡Opinión del cliente!', ca: "L'opinió del client!" },
    reco: [{ name: 'Marion Cas', role: 'CEO chez @Capsule' }],
  },

  allride: {
    title: 'AllRide',
    bg: '#f1fbff',
    intro: {
      fr: ["AllRide est un projet de fin de master, réalisé en groupe à BAU, à Barcelone. Le thème : l'économie circulaire. [Ajouter en une phrase ce qu'est AllRide et le problème qu'il résout.]", "Dans l'équipe, je me suis occupée de [mon rôle : recherche, UX, UI, identité…]."],
      en: ['AllRide is a final master’s project, done as a group at BAU in Barcelona. The theme: the circular economy. [Add one sentence on what AllRide is and the problem it solves.]', 'In the team, I handled [my role: research, UX, UI, identity…].'],
      es: ['AllRide es un proyecto de fin de máster, realizado en grupo en BAU, en Barcelona. El tema: la economía circular. [Añadir en una frase qué es AllRide y qué problema resuelve.]', 'En el equipo me encargué de [mi rol: investigación, UX, UI, identidad…].'],
      ca: ['AllRide és un projecte de final de màster, fet en grup a BAU, a Barcelona. El tema: l\'economia circular. [Afegir en una frase què és AllRide i quin problema resol.]', 'A l\'equip em vaig encarregar de [el meu rol: recerca, UX, UI, identitat…].'],
    },
    sections: [
      { title: { fr: 'Travail UX', en: 'UX work', es: 'Trabajo UX', ca: 'Treball UX' }, kind: 'ux', tag: 'UX design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
      { title: { fr: 'UX et UI, refonte site et publication', en: 'UX and UI, website redesign and publishing', es: 'UX y UI, rediseño web y publicación', ca: 'UX i UI, redisseny web i publicació' }, kind: 'ui', tag: 'UI design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
      { title: { fr: 'Création identité visuelle + création de contenus', en: 'Visual identity + content creation', es: 'Identidad visual + creación de contenidos', ca: 'Identitat visual + creació de continguts' }, kind: 'branding', tag: 'UX design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
    ],
    recoTitle: { fr: 'Notes des coéquipiers', en: 'Notes from teammates', es: 'Notas de compañeros de equipo', ca: "Notes de companys d'equip" },
    reco: [
      { name: 'Kika', role: 'CEO chez @Capsule' },
      { name: 'Cansu', role: 'Capsule' },
      { name: 'Natura', role: 'Capsule' },
    ],
  },

  choregraphy: {
    title: 'Choregraphy – We Design Experience',
    bg: '#fff1f1',
    intro: {
      fr: ["Choregraphy est une agence parisienne de design d'expérience. [Ajouter en une phrase ce qu'elle fait et pour quels clients.]", "J'y ai travaillé de juillet 2021 à janvier 2022, comme designer graphique et designer d'expérience junior. [Ajouter les projets sur lesquels j'ai travaillé.]"],
      en: ['Choregraphy is a Parisian experience design agency. [Add one sentence on what it does and for which clients.]', 'I worked there from July 2021 to January 2022, as a junior graphic and experience designer. [Add the projects I worked on.]'],
      es: ['Choregraphy es una agencia parisina de diseño de experiencia. [Añadir en una frase lo que hace y para qué clientes.]', 'Trabajé allí de julio de 2021 a enero de 2022, como diseñadora gráfica y de experiencia junior. [Añadir los proyectos en los que trabajé.]'],
      ca: ['Choregraphy és una agència parisenca de disseny d\'experiència. [Afegir en una frase què fa i per a quins clients.]', 'Hi vaig treballar de juliol de 2021 a gener de 2022, com a dissenyadora gràfica i d\'experiència júnior. [Afegir els projectes en què vaig treballar.]'],
    },
    sections: [
      { title: { fr: 'Travail UX', en: 'UX work', es: 'Trabajo UX', ca: 'Treball UX' }, kind: 'ux', tag: 'UX design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
      { title: { fr: 'UX et UI, refonte site et publication', en: 'UX and UI, website redesign and publishing', es: 'UX y UI, rediseño web y publicación', ca: 'UX i UI, redisseny web i publicació' }, kind: 'ui', tag: 'UI design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
      { title: { fr: 'Création identité visuelle + création de contenus', en: 'Visual identity + content creation', es: 'Identidad visual + creación de contenidos', ca: 'Identitat visual + creació de continguts' }, kind: 'branding', tag: 'UX design', paras: { fr: [todo.fr], en: [todo.en], es: [todo.es], ca: [todo.ca] }, visuals: [], domains: todoList, tools: ['À compléter'] },
    ],
    recoTitle: { fr: 'Note de référence', en: 'Reference note', es: 'Nota de referencia', ca: 'Nota de referència' },
    reco: [{ name: 'Marion Cas', role: 'CEO chez @Capsule' }],
  },
};

void same;
