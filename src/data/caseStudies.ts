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
  outro?: { title: L<string>; html: L<string> }; // bloc sous le visuel (« Ce qu'on a appris », « Livrables »…)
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
        "Capsule Club emmène les équipes d'entreprise à la rencontre des pionniers de la transition écologique, en Provence. Team buildings, séminaires ou learning expeditions : on vit une expérience concrète sur le terrain, plutôt que de la théorie en salle.",
        "J'accompagne Capsule Club depuis le tout début. Le projet est né de notre recherche sur la déconsommation chez Jumanji, et j'ai grandi avec lui : recherche utilisateur, construction de l'offre, identité visuelle, site web et supports de communication. Ce travail a beaucoup évolué, au fil des explorations, des benchmarks et des itérations avec les fondateurs. Je te laisse découvrir chaque étape ci-dessous.",
      ],
      en: [
        'Capsule Club takes company teams to meet pioneers of the ecological transition, in Provence. Team buildings, seminars or learning expeditions: you live a hands-on experience in the field, rather than theory in a meeting room.',
        'I’ve supported Capsule Club from the very beginning. The project was born from our research on de-consumption at Jumanji, and I grew with it: user research, building the offer, visual identity, website and communication materials. This work evolved a lot, through explorations, benchmarks and iterations with the founders. Discover each step below.',
      ],
      es: [
        'Capsule Club lleva a los equipos de empresa a conocer a los pioneros de la transición ecológica, en la Provenza. Team buildings, seminarios o learning expeditions: se vive una experiencia concreta sobre el terreno, en lugar de teoría en una sala.',
        'Acompaño a Capsule Club desde el principio. El proyecto nació de nuestra investigación sobre el desconsumo en Jumanji, y he crecido con él: investigación de usuarios, construcción de la oferta, identidad visual, web y soportes de comunicación. Este trabajo ha evolucionado mucho, a base de exploraciones, benchmarks e iteraciones con los fundadores. Te dejo descubrir cada etapa aquí abajo.',
      ],
      ca: [
        "Capsule Club porta els equips d'empresa a conèixer els pioners de la transició ecològica, a la Provença. Team buildings, seminaris o learning expeditions: es viu una experiència concreta sobre el terreny, en lloc de teoria en una sala.",
        "Acompanyo Capsule Club des del principi. El projecte va néixer de la nostra recerca sobre el desconsum a Jumanji, i he crescut amb ell: recerca d'usuaris, construcció de l'oferta, identitat visual, web i suports de comunicació. Aquesta feina ha evolucionat molt, a força d'exploracions, benchmarks i iteracions amb els fundadors. Et deixo descobrir cada etapa aquí sota.",
      ],
    },
    sections: [
      {
        title: { fr: 'Travail UX', en: 'UX work', es: 'Trabajo UX', ca: 'Treball UX' },
        kind: 'ux', tag: 'UX design',
        paras: {
          fr: ["Pour Capsule Club, j'ai pris le lead sur la partie UX, en lien étroit avec les fondateurs. L'objectif : construire le nouveau site sur de bonnes bases. Entretiens, pain points, insights, personas, archétypes : avant de dessiner la moindre page, nous avons vérifié que nos offres répondaient vraiment aux besoins de nos clients…"],
          en: ['For Capsule Club, I took the lead on UX, working closely with the founders. The goal: to build the new website on solid foundations. Interviews, pain points, insights, personas, archetypes: before drawing a single page, we checked that our offers truly met our customers’ needs…'],
          es: ['En Capsule Club lideré la parte de UX, en estrecha colaboración con los fundadores. El objetivo: construir la nueva web sobre buenas bases. Entrevistas, pain points, insights, personas, arquetipos: antes de dibujar la primera página, comprobamos que nuestras ofertas respondían de verdad a las necesidades de nuestros clientes…'],
          ca: ["A Capsule Club vaig liderar la part d'UX, en estreta col·laboració amb els fundadors. L'objectiu: construir la nova web sobre bones bases. Entrevistes, pain points, insights, persones, arquetips: abans de dibuixar la primera pàgina, vam comprovar que les nostres ofertes responien de debò a les necessitats dels nostres clients…"],
        },
        more: {
          fr: "<p>Ma démarche s'est faite en quatre temps, tous sur Miro :</p><ol><li><strong>Mieux connaître nos clients</strong> : à partir des entretiens utilisateurs et de nos échanges de prospection, j'ai listé les pain points de chaque profil (dirigeants, RH et managers, responsables RSE ou innovation), en distinguant ce qui était vérifié de ce qui restait une hypothèse. J'en ai ensuite tiré des insights.</li><li><strong>Revoir nos personas et nos archétypes</strong> : avec ces insights, j'ai retravaillé nos 6 personas, puis défini 3 archétypes comportementaux : le Pragmatique pressé, le Débloqueur et le Négociateur de l'ombre. Pour chacun, j'ai formulé un défi How Might We pour guider la suite. Par exemple : « Comment pourrions-nous équiper le Négociateur de l'ombre d'un argumentaire prêt à défendre en interne, à un prix qu'il peut faire valider sans porter seul le risque ? »</li><li><strong>Revoir nos offres</strong> : j'ai confronté nos offres à ces personas et à notre proposition de valeur, pour voir lesquelles répondaient vraiment à leurs besoins. Nous les avons ensuite ajustées et restructurées en 3 niveaux.</li><li><strong>Faire le match pour construire le site</strong> : une fois offres et personas alignées, j'ai construit l'architecture du site (sitemap, navigation) puis les wireframes, en m'inspirant de benchmarks comme Inexpedition ou Masterclass. Le but : que chaque visiteur trouve vite l'offre qui lui correspond.</li></ol>",
          en: "<p>My approach had four stages, all on Miro:</p><ol><li><strong>Getting to know our customers better</strong>: from the user interviews and our prospecting conversations, I listed the pain points of each profile (executives, HR and managers, CSR or innovation leads), separating what was verified from what was still a hypothesis. I then drew insights from them.</li><li><strong>Reworking our personas and archetypes</strong>: with these insights, I reworked our 6 personas, then defined 3 behavioural archetypes: the Busy Pragmatist, the Unblocker and the Shadow Negotiator. For each one, I wrote a How Might We challenge to guide the next steps. For example: “How might we equip the Shadow Negotiator with a pitch ready to defend internally, at a price they can get approved without carrying the risk alone?”</li><li><strong>Reworking our offers</strong>: I compared our offers with these personas and our value proposition, to see which ones truly met their needs. We then adjusted them and restructured them into 3 levels.</li><li><strong>Making the match to build the website</strong>: once offers and personas were aligned, I built the site architecture (sitemap, navigation) and then the wireframes, drawing on benchmarks such as Inexpedition and Masterclass. The goal: every visitor quickly finds the offer that suits them.</li></ol>",
          es: "<p>Mi proceso tuvo cuatro etapas, todas en Miro:</p><ol><li><strong>Conocer mejor a nuestros clientes</strong>: a partir de las entrevistas a usuarios y de nuestros intercambios de prospección, enumeré los pain points de cada perfil (directivos, RR. HH. y mánagers, responsables de RSC o innovación), distinguiendo lo verificado de lo que seguía siendo una hipótesis. Después saqué los insights.</li><li><strong>Revisar nuestras personas y arquetipos</strong>: con esos insights, rehíce nuestras 6 personas y definí 3 arquetipos de comportamiento: el Pragmático con prisa, el Desbloqueador y el Negociador en la sombra. Para cada uno formulé un reto How Might We para guiar los siguientes pasos. Por ejemplo: «¿Cómo podríamos darle al Negociador en la sombra un argumentario listo para defender internamente, a un precio que pueda hacer aprobar sin asumir solo el riesgo?».</li><li><strong>Revisar nuestras ofertas</strong>: contrasté nuestras ofertas con esas personas y con nuestra propuesta de valor, para ver cuáles respondían de verdad a sus necesidades. Después las ajustamos y las reestructuramos en 3 niveles.</li><li><strong>Hacer el match para construir la web</strong>: una vez alineadas ofertas y personas, construí la arquitectura de la web (sitemap, navegación) y después los wireframes, inspirándome en benchmarks como Inexpedition o Masterclass. El objetivo: que cada visitante encuentre rápido la oferta que le corresponde.</li></ol>",
          ca: "<p>El meu procés va tenir quatre etapes, totes a Miro:</p><ol><li><strong>Conèixer millor els nostres clients</strong>: a partir de les entrevistes a usuaris i dels nostres intercanvis de prospecció, vaig fer la llista dels pain points de cada perfil (directius, RH i mànagers, responsables d'RSC o innovació), distingint el que estava verificat del que encara era una hipòtesi. Després en vaig extreure els insights.</li><li><strong>Revisar les nostres persones i arquetips</strong>: amb aquests insights, vaig refer les nostres 6 persones i vaig definir 3 arquetips de comportament: el Pragmàtic amb pressa, el Desbloquejador i el Negociador a l'ombra. Per a cadascun vaig formular un repte How Might We per guiar els passos següents. Per exemple: «Com podríem donar al Negociador a l'ombra un argumentari llest per defensar internament, a un preu que pugui fer aprovar sense assumir sol el risc?».</li><li><strong>Revisar les nostres ofertes</strong>: vaig contrastar les nostres ofertes amb aquestes persones i amb la nostra proposta de valor, per veure quines responien de debò a les seves necessitats. Després les vam ajustar i reestructurar en 3 nivells.</li><li><strong>Fer el match per construir la web</strong>: un cop alineades ofertes i persones, vaig construir l'arquitectura de la web (sitemap, navegació) i després els wireframes, inspirant-me en benchmarks com Inexpedition o Masterclass. L'objectiu: que cada visitant trobi ràpid l'oferta que li correspon.</li></ol>",
        },
        visuals: v('capsule-club', 1, 'abcdefg'),
        outro: {
          title: { fr: "Ce qu'on a appris", en: 'What we learned', es: 'Lo que aprendimos', ca: 'El que vam aprendre' },
          html: {
            fr: "<ul><li><strong>Celui qui achète n'est pas toujours celui qui décide.</strong> Il doit souvent convaincre sa direction, et il a besoin de preuves concrètes pour le faire.</li><li><strong>Le prix doit se justifier.</strong> Un team building classique tourne autour de 80 € par personne. Une expérience plus chère doit montrer clairement ce qu'elle apporte de plus.</li><li><strong>Les mots comptent.</strong> « Low tech » fait fuir, alors que « robustesse » ou « exploration » rassurent et distinguent une offre sérieuse d'un concept vague.</li><li><strong>L'offre est devenue plus lisible.</strong> Elle est passée à 3 niveaux, selon la profondeur de l'expérience : « je vais voir », « j'en fais quelque chose », « on m'accompagne dans la durée ».</li></ul>",
            en: "<ul><li><strong>The buyer isn’t always the decision-maker.</strong> They often have to convince their management, and they need concrete proof to do it.</li><li><strong>The price has to be justified.</strong> A classic team building costs around €80 per person. A more expensive experience has to show clearly what extra value it brings.</li><li><strong>Words matter.</strong> “Low tech” scares people off, while “robustness” or “exploration” reassure and set a serious offer apart from a vague concept.</li><li><strong>The offer became clearer.</strong> It now has 3 levels, depending on how deep the experience goes: “I go and see”, “I do something with it”, “I’m supported over time”.</li></ul>",
            es: "<ul><li><strong>Quien compra no siempre es quien decide.</strong> A menudo tiene que convencer a su dirección, y necesita pruebas concretas para hacerlo.</li><li><strong>El precio tiene que justificarse.</strong> Un team building clásico ronda los 80 € por persona. Una experiencia más cara tiene que mostrar claramente lo que aporta de más.</li><li><strong>Las palabras importan.</strong> «Low tech» ahuyenta, mientras que «robustez» o «exploración» tranquilizan y distinguen una oferta seria de un concepto vago.</li><li><strong>La oferta se volvió más clara.</strong> Pasó a 3 niveles, según la profundidad de la experiencia: «voy a ver», «hago algo con ello», «me acompañan a largo plazo».</li></ul>",
            ca: "<ul><li><strong>Qui compra no sempre és qui decideix.</strong> Sovint ha de convèncer la seva direcció, i necessita proves concretes per fer-ho.</li><li><strong>El preu s'ha de justificar.</strong> Un team building clàssic costa uns 80 € per persona. Una experiència més cara ha de mostrar clarament què aporta de més.</li><li><strong>Les paraules compten.</strong> «Low tech» espanta, mentre que «robustesa» o «exploració» tranquil·litzen i distingeixen una oferta seriosa d'un concepte vague.</li><li><strong>L'oferta es va fer més clara.</strong> Va passar a 3 nivells, segons la profunditat de l'experiència: «vaig a veure», «en faig alguna cosa», «m'acompanyen a llarg termini».</li></ul>",
          },
        },
        domains: {
          fr: ['Entretiens', 'Pain points & insights', 'Personas', 'Archétypes', 'How Might We', 'Architecture de l’offre', 'Sitemap & wireframes', 'Benchmark'],
          en: ['Interviews', 'Pain points & insights', 'Personas', 'Archetypes', 'How Might We', 'Offer architecture', 'Sitemap & wireframes', 'Benchmark'],
          es: ['Entrevistas', 'Pain points e insights', 'Personas', 'Arquetipos', 'How Might We', 'Arquitectura de la oferta', 'Sitemap y wireframes', 'Benchmark'],
          ca: ['Entrevistes', 'Pain points i insights', 'Persones', 'Arquetips', 'How Might We', "Arquitectura de l'oferta", 'Sitemap i wireframes', 'Benchmark'],
        },
        tools: ['Miro', 'Notion'],
      },
      {
        title: { fr: 'Travail UI et production', en: 'UI work and production', es: 'Trabajo UI y producción', ca: 'Treball UI i producció' },
        kind: 'ui', tag: 'UI design',
        paras: {
          fr: ["J'ai conçu tout le site de Capsule Club, de l'UI jusqu'au développement. Une première version est née sur Figma et Webflow. Puis, avec l'arrivée des nouveaux outils d'IA, j'ai appris à développer le site moi-même, de Figma jusqu'au code, avec Claude, GitHub et Vercel…"],
          en: ['I designed the whole Capsule Club website, from UI to development. A first version was born in Figma and Webflow. Then, with the arrival of new AI tools, I learned to build the site myself, from Figma to code, with Claude, GitHub and Vercel…'],
          es: ['Diseñé toda la web de Capsule Club, de la UI al desarrollo. Una primera versión nació en Figma y Webflow. Después, con la llegada de las nuevas herramientas de IA, aprendí a desarrollar la web yo misma, de Figma al código, con Claude, GitHub y Vercel…'],
          ca: ["Vaig dissenyar tota la web de Capsule Club, de la UI al desenvolupament. Una primera versió va néixer a Figma i Webflow. Després, amb l'arribada de les noves eines d'IA, vaig aprendre a desenvolupar la web jo mateixa, de Figma al codi, amb Claude, GitHub i Vercel…"],
        },
        more: {
          fr: "<ol><li><strong>Une première version sur Webflow</strong> : j'ai d'abord conçu un premier site sur Figma, puis je l'ai monté sur Webflow.</li><li><strong>Wireframes et prototype</strong> : pour la nouvelle version, je suis repartie des wireframes, puis j'ai créé un prototype sur Figma. Il a été validé par l'équipe après plusieurs allers-retours.</li><li><strong>Design system</strong> : j'ai construit le design system du site : design tokens (couleurs, typographies, espacements) et composants réutilisables (boutons, cartes, sections). Il garde l'interface cohérente et fait gagner du temps à chaque nouvelle page.</li><li><strong>Du design au code</strong> : une fois le feu vert donné, j'ai développé le site moi-même avec Claude, puis je l'ai publié grâce à GitHub et Vercel. Une nouvelle façon de travailler, qui me permet de passer de l'idée au site en ligne beaucoup plus vite.</li><li><strong>Itérations et visibilité</strong> : le site continue d'évoluer au fil des retours. En ce moment, je travaille sur le SEO et le GEO, pour qu'il soit mieux référencé sur Google comme dans les réponses des IA.</li></ol>",
          en: "<ol><li><strong>A first version on Webflow</strong>: I first designed a site in Figma, then built it on Webflow.</li><li><strong>Wireframes and prototype</strong>: for the new version, I started again from the wireframes, then created a prototype in Figma. The team approved it after several rounds of feedback.</li><li><strong>Design system</strong>: I built the site’s design system: design tokens (colours, typefaces, spacing) and reusable components (buttons, cards, sections). It keeps the interface consistent and saves time on every new page.</li><li><strong>From design to code</strong>: once we got the green light, I built the site myself with Claude, then published it with GitHub and Vercel. A new way of working that lets me go from idea to live website much faster.</li><li><strong>Iterations and visibility</strong>: the site keeps evolving with feedback. Right now, I’m working on SEO and GEO, so it ranks better on Google and in AI answers.</li></ol>",
          es: "<ol><li><strong>Una primera versión en Webflow</strong>: primero diseñé una web en Figma y después la monté en Webflow.</li><li><strong>Wireframes y prototipo</strong>: para la nueva versión, volví a partir de los wireframes y después creé un prototipo en Figma. El equipo lo validó tras varias idas y vueltas.</li><li><strong>Design system</strong>: construí el design system de la web: design tokens (colores, tipografías, espaciados) y componentes reutilizables (botones, tarjetas, secciones). Mantiene la interfaz coherente y ahorra tiempo en cada nueva página.</li><li><strong>Del diseño al código</strong>: una vez recibida la luz verde, desarrollé la web yo misma con Claude y después la publiqué con GitHub y Vercel. Una nueva forma de trabajar, que me permite pasar de la idea a la web publicada mucho más rápido.</li><li><strong>Iteraciones y visibilidad</strong>: la web sigue evolucionando con los comentarios. Ahora mismo trabajo en el SEO y el GEO, para que se posicione mejor en Google y en las respuestas de las IA.</li></ol>",
          ca: "<ol><li><strong>Una primera versió a Webflow</strong>: primer vaig dissenyar una web a Figma i després la vaig muntar a Webflow.</li><li><strong>Wireframes i prototip</strong>: per a la nova versió, vaig tornar a partir dels wireframes i després vaig crear un prototip a Figma. L'equip el va validar després de diverses anades i tornades.</li><li><strong>Design system</strong>: vaig construir el design system de la web: design tokens (colors, tipografies, espaiats) i components reutilitzables (botons, targetes, seccions). Manté la interfície coherent i fa guanyar temps a cada nova pàgina.</li><li><strong>Del disseny al codi</strong>: un cop rebuda la llum verda, vaig desenvolupar la web jo mateixa amb Claude i després la vaig publicar amb GitHub i Vercel. Una nova manera de treballar, que em permet passar de la idea a la web publicada molt més ràpid.</li><li><strong>Iteracions i visibilitat</strong>: la web continua evolucionant amb els comentaris. Ara mateix treballo en el SEO i el GEO, perquè es posicioni millor a Google i a les respostes de les IA.</li></ol>",
        },
        visuals: ['/videos/capsule-site.mp4', ...v('capsule-club', 2, 'bc')],
        link: { href: 'https://capsuleclub.fr/', kind: 'site' },
        outro: {
          title: { fr: 'Livrables', en: 'Deliverables', es: 'Entregables', ca: 'Entregables' },
          html: {
            fr: '<ul><li>Wireframes et prototype sur Figma</li><li>Design system : design tokens et composants</li><li>Site développé avec Claude et publié sur GitHub et Vercel : <a href="https://capsuleclub.fr/" target="_blank" rel="noopener">capsuleclub.fr</a></li><li>Version mobile responsive</li></ul>',
            en: '<ul><li>Wireframes and prototype in Figma</li><li>Design system: design tokens and components</li><li>Site built with Claude and published with GitHub and Vercel: <a href="https://capsuleclub.fr/" target="_blank" rel="noopener">capsuleclub.fr</a></li><li>Responsive mobile version</li></ul>',
            es: '<ul><li>Wireframes y prototipo en Figma</li><li>Design system: design tokens y componentes</li><li>Web desarrollada con Claude y publicada con GitHub y Vercel: <a href="https://capsuleclub.fr/" target="_blank" rel="noopener">capsuleclub.fr</a></li><li>Versión móvil responsive</li></ul>',
            ca: '<ul><li>Wireframes i prototip a Figma</li><li>Design system: design tokens i components</li><li>Web desenvolupada amb Claude i publicada amb GitHub i Vercel: <a href="https://capsuleclub.fr/" target="_blank" rel="noopener">capsuleclub.fr</a></li><li>Versió mòbil responsive</li></ul>',
          },
        },
        domains: {
          fr: ['Wireframes', 'Prototypage', 'Design system', 'Design tokens', 'Responsive', 'Développement avec l’IA', 'Mise en ligne', 'SEO & GEO'],
          en: ['Wireframes', 'Prototyping', 'Design system', 'Design tokens', 'Responsive', 'AI-assisted development', 'Publishing', 'SEO & GEO'],
          es: ['Wireframes', 'Prototipado', 'Design system', 'Design tokens', 'Responsive', 'Desarrollo con IA', 'Publicación', 'SEO y GEO'],
          ca: ['Wireframes', 'Prototipatge', 'Design system', 'Design tokens', 'Responsive', 'Desenvolupament amb IA', 'Publicació', 'SEO i GEO'],
        },
        tools: ['Figma', 'Webflow', 'Claude (IA)', 'GitHub', 'Vercel'],
      },
      {
        title: { fr: "Création de l'identité visuelle", en: 'Creating the visual identity', es: 'Creación de la identidad visual', ca: "Creació de la identitat visual" },
        kind: 'branding', tag: 'UX design',
        paras: {
          fr: ["J'ai créé l'identité visuelle de Capsule Club, puis je l'ai fait évoluer au fil des retours de l'équipe. Son fil rouge, c'est la promesse de la marque : « On ne vous explique pas le changement. Vous l'explorez. »…"],
          en: ['I created Capsule Club’s visual identity, then evolved it with the team’s feedback. Its common thread is the brand promise: “We don’t explain change to you. You explore it.”…'],
          es: ['Creé la identidad visual de Capsule Club y después la hice evolucionar con los comentarios del equipo. Su hilo conductor es la promesa de la marca: «No te explicamos el cambio. Lo exploras».…'],
          ca: ["Vaig crear la identitat visual de Capsule Club i després la vaig fer evolucionar amb els comentaris de l'equip. El seu fil conductor és la promesa de la marca: «No t'expliquem el canvi. L'explores».…"],
        },
        more: {
          fr: "<ol><li><strong>Une identité à l'image des valeurs</strong><br/>Capsule Club défend 4 valeurs : l'ancrage dans le réel, l'engagement radical, le collectif et l'audace. L'identité devait les faire ressentir au premier regard : une marque qui ose, loin du jargon RH et des visuels de consulting.<ol><li><strong>Les couleurs</strong> : un noir profond en fond principal, pour un univers fort et assumé. Un orange vif pour l'énergie et l'action, réservé aux boutons, aux mots-clés et au point du logo. Le lila et le jaune apportent de la douceur et rythment les cartes et les badges.</li><li><strong>Les typographies</strong> : Agrandir pour les titres, large et affirmée, pour un ton direct et audacieux. Satoshi pour le texte, moderne et très lisible.</li><li><strong>Le logo</strong> : un logotype décliné sur fond sombre, clair, lila ou orange, avec des règles d'usage précises (contraste, taille minimum, couleur du point).</li><li><strong>Les composants</strong> : boutons arrondis en forme de pilule, pills et tags, cartes aux coins très arrondis. C'est la base du design system du site.</li><li><strong>Le ton de voix</strong> : direct, incarné, audacieux et collectif. Des phrases courtes, des lieux et des personnes réelles, et des verbes d'action : « Vous explorez », « Vous revenez ».</li></ol></li><li><strong>Les déclinaisons</strong><br/>J'ai ensuite décliné l'identité sur tous les supports : le site, des affiches, la plaquette de l'événement et le deck.</li></ol>",
          en: "<ol><li><strong>An identity that reflects its values</strong><br/>Capsule Club stands for 4 values: being grounded in reality, radical commitment, the collective and boldness. The identity had to make people feel them at first glance: a brand that dares, far from HR jargon and consulting visuals.<ol><li><strong>Colours</strong>: a deep black as the main background, for a strong, confident world. A bright orange for energy and action, kept for buttons, keywords and the dot in the logo. Lilac and yellow add softness and give rhythm to cards and badges.</li><li><strong>Typefaces</strong>: Agrandir for headings, wide and assertive, for a direct and bold tone. Satoshi for body text, modern and very legible.</li><li><strong>The logo</strong>: a logotype available on dark, light, lilac or orange backgrounds, with precise usage rules (contrast, minimum size, colour of the dot).</li><li><strong>Components</strong>: rounded pill-shaped buttons, pills and tags, cards with very rounded corners. They are the basis of the site’s design system.</li><li><strong>Tone of voice</strong>: direct, embodied, bold and collective. Short sentences, real places and people, and action verbs: “You explore”, “You come back”.</li></ol></li><li><strong>The roll-out</strong><br/>I then rolled out the identity across every medium: the website, posters, the event brochure and the deck.</li></ol>",
          es: "<ol><li><strong>Una identidad a imagen de sus valores</strong><br/>Capsule Club defiende 4 valores: el arraigo en lo real, el compromiso radical, lo colectivo y la audacia. La identidad tenía que transmitirlos a primera vista: una marca que se atreve, lejos de la jerga de RR. HH. y de los visuales de consultoría.<ol><li><strong>Los colores</strong>: un negro profundo como fondo principal, para un universo fuerte y asumido. Un naranja vivo para la energía y la acción, reservado a los botones, las palabras clave y el punto del logo. El lila y el amarillo aportan suavidad y dan ritmo a las tarjetas y los badges.</li><li><strong>Las tipografías</strong>: Agrandir para los títulos, ancha y firme, para un tono directo y audaz. Satoshi para el texto, moderna y muy legible.</li><li><strong>El logo</strong>: un logotipo declinado sobre fondo oscuro, claro, lila o naranja, con reglas de uso precisas (contraste, tamaño mínimo, color del punto).</li><li><strong>Los componentes</strong>: botones redondeados en forma de píldora, pills y tags, tarjetas con esquinas muy redondeadas. Son la base del design system de la web.</li><li><strong>El tono de voz</strong>: directo, encarnado, audaz y colectivo. Frases cortas, lugares y personas reales, y verbos de acción: «Exploras», «Vuelves».</li></ol></li><li><strong>Las declinaciones</strong><br/>Después adapté la identidad a todos los soportes: la web, carteles, el folleto del evento y el deck.</li></ol>",
          ca: "<ol><li><strong>Una identitat a imatge dels seus valors</strong><br/>Capsule Club defensa 4 valors: l'arrelament en el real, el compromís radical, el col·lectiu i l'audàcia. La identitat els havia de fer sentir a primera vista: una marca que s'atreveix, lluny de la jerga de RH i dels visuals de consultoria.<ol><li><strong>Els colors</strong>: un negre profund com a fons principal, per a un univers fort i assumit. Un taronja viu per a l'energia i l'acció, reservat als botons, les paraules clau i el punt del logo. El lila i el groc aporten suavitat i donen ritme a les targetes i els badges.</li><li><strong>Les tipografies</strong>: Agrandir per als títols, ampla i ferma, per a un to directe i audaç. Satoshi per al text, moderna i molt llegible.</li><li><strong>El logo</strong>: un logotip declinat sobre fons fosc, clar, lila o taronja, amb regles d'ús precises (contrast, mida mínima, color del punt).</li><li><strong>Els components</strong>: botons arrodonits en forma de píndola, pills i tags, targetes amb cantonades molt arrodonides. Són la base del design system de la web.</li><li><strong>El to de veu</strong>: directe, encarnat, audaç i col·lectiu. Frases curtes, llocs i persones reals, i verbs d'acció: «Explores», «Tornes».</li></ol></li><li><strong>Les declinacions</strong><br/>Després vaig declinar la identitat a tots els suports: la web, cartells, el fullet de l'esdeveniment i el deck.</li></ol>",
        },
        visuals: v('capsule-club', 3, 'abcd'),
        domains: {
          fr: ['Identité visuelle', 'Logotype', 'Couleurs & typographies', 'Composants', 'Ton de voix', 'Affiches', 'Plaquette', 'Deck'],
          en: ['Visual identity', 'Logo design', 'Colours & typefaces', 'Components', 'Tone of voice', 'Posters', 'Brochure', 'Deck'],
          es: ['Identidad visual', 'Logotipo', 'Colores y tipografías', 'Componentes', 'Tono de voz', 'Carteles', 'Folleto', 'Deck'],
          ca: ['Identitat visual', 'Logotip', 'Colors i tipografies', 'Components', 'To de veu', 'Cartells', 'Fullet', 'Deck'],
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
        "Jumanji Studio est un start-up studio à impact. Sa mission : imaginer, lancer et faire grandir des entreprises qui changent nos façons de vivre et de consommer. Plusieurs start-ups y sont nées, dont HomeCycle, Gaia Connect et Capsule Club.",
        "Chez Jumanji, j'ai mené un rebranding complet : nouvelle identité visuelle et nouveau logotype, de la recherche jusqu'aux déclinaisons. Côté UX, j'ai mené la recherche avec les utilisateurs et l'équipe pour faire émerger de nouvelles idées d'entreprises, dont Capsule Club. J'ai aussi conçu les prototypes du nouveau site, puis je l'ai mis en ligne. Et à chaque meetup, je préparais et organisais les shootings photo pour créer les contenus de la marque.",
      ],
      en: [
        'Jumanji Studio is an impact start-up studio. Its mission: to imagine, launch and grow companies that change the way we live and consume. Several start-ups were born there, including HomeCycle, Gaia Connect and Capsule Club.',
        'At Jumanji, I led a complete rebranding: new visual identity and new logo, from research to roll-out. On the UX side, I led research with users and the team to bring out new business ideas, including Capsule Club. I also designed the prototypes of the new website, then put it online. And at every meetup, I prepared and organised the photo shoots to create the brand’s content.',
      ],
      es: [
        'Jumanji Studio es un start-up studio de impacto. Su misión: imaginar, lanzar y hacer crecer empresas que cambian nuestra forma de vivir y de consumir. Allí nacieron varias start-ups, entre ellas HomeCycle, Gaia Connect y Capsule Club.',
        'En Jumanji dirigí un rebranding completo: nueva identidad visual y nuevo logotipo, desde la investigación hasta las declinaciones. En la parte UX, dirigí la investigación con usuarios y con el equipo para hacer surgir nuevas ideas de empresa, entre ellas Capsule Club. También diseñé los prototipos de la nueva web y después la publiqué. Y en cada meetup, preparaba y organizaba las sesiones de fotos para crear los contenidos de la marca.',
      ],
      ca: [
        "Jumanji Studio és un start-up studio d'impacte. La seva missió: imaginar, llançar i fer créixer empreses que canvien la nostra manera de viure i de consumir. Hi han nascut diverses start-ups, entre elles HomeCycle, Gaia Connect i Capsule Club.",
        "A Jumanji vaig dirigir un rebranding complet: nova identitat visual i nou logotip, de la recerca fins a les declinacions. A la part UX, vaig dirigir la recerca amb usuaris i amb l'equip per fer sorgir noves idees d'empresa, entre elles Capsule Club. També vaig dissenyar els prototips de la nova web i després la vaig publicar. I a cada meetup, preparava i organitzava les sessions de fotos per crear els continguts de la marca.",
      ],
    },
    sections: [
      {
        title: { fr: 'Travail UX sur la déconsommation', en: 'UX work on de-consumption', es: 'Trabajo UX sobre el desconsumo', ca: 'Treball UX sobre el desconsum' },
        kind: 'ux', tag: 'UX design',
        paras: {
          fr: ["Chaque année, Jumanji explore quelques grands sujets à impact pour imaginer ses futures start-ups. J'ai participé à celui de la déconsommation : comment consommer moins, mais mieux, sans se sentir privé ? De la recherche utilisateur à l'idéation, tout a été mené sur Miro…"],
          en: ['Every year, Jumanji explores a few big impact topics to imagine its future start-ups. I took part in the one on de-consumption: how can we consume less, but better, without feeling deprived? From user research to ideation, everything was done on Miro…'],
          es: ['Cada año, Jumanji explora algunos grandes temas de impacto para imaginar sus futuras start-ups. Participé en el del desconsumo: ¿cómo consumir menos, pero mejor, sin sentirse privado? De la investigación con usuarios a la ideación, todo se hizo en Miro…'],
          ca: ["Cada any, Jumanji explora alguns grans temes d'impacte per imaginar les seves futures start-ups. Vaig participar en el del desconsum: com consumir menys, però millor, sense sentir-se privat? De la recerca amb usuaris a la ideació, tot es va fer a Miro…"],
        },
        more: {
          fr: "<p><strong>La déconsommation, c'est quoi ?</strong><br/>C'est le choix de réduire volontairement ce qu'on achète, pour la planète, pour son budget ou pour son bien-être. Notre question de départ : qu'est-ce qui pousse les gens à vouloir consommer moins, et qu'est-ce qui les en empêche ?</p><ol><li><strong>Questionnaire et entretiens utilisateurs</strong> : nous avons d'abord diffusé un questionnaire, puis mené [nombre] entretiens pour creuser les réponses : habitudes, motivations, freins et domaines de consommation.</li><li><strong>Synthèse sur Miro</strong> : nous avons classé les réponses par domaine (transports, logement, alimentation, voyages, électronique) et par raison de réduire (écologie, économies, santé, travailler moins, désencombrer, réduire le stress), puis extrait les insights et les points de douleur.</li><li><strong>Opportunités et user stories</strong> : 6 pistes sont ressorties, dont les conseils pratiques, la motivation en groupe et le coaching. Nous les avons traduites en user stories, par exemple : « En tant que consommateur engagé, je veux dépenser plus dans des expériences que dans des objets, pour gagner en qualité de vie. »</li><li><strong>Idéation en équipe</strong> : chacun a proposé des concepts, que nous avons ensuite testés et triés : coaching slow travel, « Smartbox de la sobriété », club de consommateurs…</li></ol>",
          en: "<p><strong>What is de-consumption?</strong><br/>It is the choice to deliberately reduce what we buy, for the planet, for our budget or for our well-being. Our starting question: what makes people want to consume less, and what stops them?</p><ol><li><strong>Survey and user interviews</strong>: we first shared a survey, then ran [number] interviews to dig into the answers: habits, motivations, barriers and areas of consumption.</li><li><strong>Synthesis on Miro</strong>: we sorted the answers by area (transport, housing, food, travel, electronics) and by reason to cut down (ecology, savings, health, working less, decluttering, reducing stress), then pulled out the insights and pain points.</li><li><strong>Opportunities and user stories</strong>: 6 leads came out, including practical tips, group motivation and coaching. We turned them into user stories, for example: “As a committed consumer, I want to spend more on experiences than on things, to improve my quality of life.”</li><li><strong>Team ideation</strong>: everyone suggested concepts, which we then tested and sorted: slow travel coaching, a “sobriety Smartbox”, a consumers’ club…</li></ol>",
          es: "<p><strong>¿Qué es el desconsumo?</strong><br/>Es la decisión de reducir voluntariamente lo que compramos, por el planeta, por el bolsillo o por el bienestar. Nuestra pregunta de partida: ¿qué impulsa a la gente a querer consumir menos, y qué se lo impide?</p><ol><li><strong>Cuestionario y entrevistas a usuarios</strong>: primero difundimos un cuestionario y después hicimos [número] entrevistas para profundizar en las respuestas: hábitos, motivaciones, frenos y ámbitos de consumo.</li><li><strong>Síntesis en Miro</strong>: clasificamos las respuestas por ámbito (transporte, vivienda, alimentación, viajes, electrónica) y por motivo para reducir (ecología, ahorro, salud, trabajar menos, despejar, reducir el estrés), y después extrajimos los insights y los puntos de dolor.</li><li><strong>Oportunidades y user stories</strong>: salieron 6 pistas, entre ellas los consejos prácticos, la motivación en grupo y el coaching. Las tradujimos en user stories, por ejemplo: «Como consumidor comprometido, quiero gastar más en experiencias que en objetos, para ganar calidad de vida».</li><li><strong>Ideación en equipo</strong>: cada uno propuso conceptos, que después probamos y seleccionamos: coaching de slow travel, «Smartbox de la sobriedad», club de consumidores…</li></ol>",
          ca: "<p><strong>Què és el desconsum?</strong><br/>És la decisió de reduir voluntàriament el que comprem, pel planeta, per la butxaca o pel benestar. La nostra pregunta de partida: què empeny la gent a voler consumir menys, i què els ho impedeix?</p><ol><li><strong>Qüestionari i entrevistes a usuaris</strong>: primer vam difondre un qüestionari i després vam fer [nombre] entrevistes per aprofundir en les respostes: hàbits, motivacions, frens i àmbits de consum.</li><li><strong>Síntesi a Miro</strong>: vam classificar les respostes per àmbit (transport, habitatge, alimentació, viatges, electrònica) i per motiu per reduir (ecologia, estalvi, salut, treballar menys, alliberar espai, reduir l'estrès), i després en vam extreure els insights i els punts de dolor.</li><li><strong>Oportunitats i user stories</strong>: en van sortir 6 pistes, entre elles els consells pràctics, la motivació en grup i el coaching. Les vam traduir en user stories, per exemple: «Com a consumidor compromès, vull gastar més en experiències que en objectes, per guanyar qualitat de vida».</li><li><strong>Ideació en equip</strong>: cadascú va proposar conceptes, que després vam provar i triar: coaching de slow travel, «Smartbox de la sobrietat», club de consumidors…</li></ol>",
        },
        visuals: v('jumanji-studio', 1, 'abcde'),
        outro: {
          title: { fr: "Ce qu'on a appris", en: 'What we learned', es: 'Lo que aprendimos', ca: 'El que vam aprendre' },
          html: {
            fr: "<ul><li><strong>La déconsommation doit faire envie.</strong> Les gens ne veulent pas de privation : il faut un récit désirable et positif, qui promet du bien-être.</li><li><strong>Certains domaines sont plus durs que d'autres.</strong> Réduire ses vêtements ou ses loisirs est facile ; les transports, le logement et l'alimentation, beaucoup moins.</li><li><strong>Le groupe aide à passer à l'action.</strong> L'habitude et le manque de volonté sont les premiers freins, et avancer à plusieurs aide à les dépasser.</li></ul><p>Ce travail a donné naissance à Capsule Club, qui emmène les équipes vivre des expériences chez des pionniers de la transition, plutôt que de consommer plus.</p>",
            en: "<ul><li><strong>De-consumption has to be appealing.</strong> People don’t want to feel deprived: it needs a desirable, positive story that promises well-being.</li><li><strong>Some areas are harder than others.</strong> Cutting down on clothes or leisure is easy; transport, housing and food, much less so.</li><li><strong>The group helps people take action.</strong> Habit and lack of willpower are the main barriers, and moving forward together helps overcome them.</li></ul><p>This work gave birth to Capsule Club, which takes teams to live experiences with pioneers of the transition, rather than consuming more.</p>",
            es: "<ul><li><strong>El desconsumo tiene que apetecer.</strong> La gente no quiere privarse: hace falta un relato deseable y positivo, que prometa bienestar.</li><li><strong>Algunos ámbitos son más difíciles que otros.</strong> Reducir la ropa o el ocio es fácil; el transporte, la vivienda y la alimentación, mucho menos.</li><li><strong>El grupo ayuda a pasar a la acción.</strong> La costumbre y la falta de voluntad son los primeros frenos, y avanzar en grupo ayuda a superarlos.</li></ul><p>Este trabajo dio origen a Capsule Club, que lleva a los equipos a vivir experiencias con pioneros de la transición, en lugar de consumir más.</p>",
            ca: "<ul><li><strong>El desconsum ha de fer ganes.</strong> La gent no vol privar-se: cal un relat desitjable i positiu, que prometi benestar.</li><li><strong>Alguns àmbits són més difícils que d'altres.</strong> Reduir la roba o l'oci és fàcil; el transport, l'habitatge i l'alimentació, molt menys.</li><li><strong>El grup ajuda a passar a l'acció.</strong> L'hàbit i la manca de voluntat són els primers frens, i avançar en grup ajuda a superar-los.</li></ul><p>Aquest treball va donar origen a Capsule Club, que porta els equips a viure experiències amb pioners de la transició, en lloc de consumir més.</p>",
          },
        },
        domains: {
          fr: ['Questionnaire', 'Entretiens utilisateurs', 'Synthèse Miro', 'Insights & points de douleur', 'User stories', 'Idéation'],
          en: ['Survey', 'User interviews', 'Miro synthesis', 'Insights & pain points', 'User stories', 'Ideation'],
          es: ['Cuestionario', 'Entrevistas a usuarios', 'Síntesis en Miro', 'Insights y puntos de dolor', 'User stories', 'Ideación'],
          ca: ['Qüestionari', 'Entrevistes a usuaris', 'Síntesi a Miro', 'Insights i punts de dolor', 'User stories', 'Ideació'],
        },
        tools: ['Miro', 'Figma'],
      },
      {
        title: { fr: 'UX/UI, refonte du site et publication', en: 'UX/UI, website redesign and publishing', es: 'UX/UI, rediseño de la web y publicación', ca: 'UX/UI, redisseny de la web i publicació' },
        kind: 'ui', tag: 'UI design',
        paras: {
          fr: ["J'ai refait le site de Jumanji Studio avec la nouvelle charte : wireframes et prototypes sur Figma, design system, puis publication sur Webflow. Le site a évolué au fil des retours de l'équipe, jusqu'à sa version responsive…"],
          en: ['I redesigned the Jumanji Studio website with the new brand: wireframes and prototypes in Figma, design system, then publishing on Webflow. The site evolved with the team’s feedback, all the way to its responsive version…'],
          es: ['Rehice la web de Jumanji Studio con la nueva identidad: wireframes y prototipos en Figma, design system y después publicación en Webflow. La web evolucionó con los comentarios del equipo, hasta su versión responsive…'],
          ca: ["Vaig refer la web de Jumanji Studio amb la nova identitat: wireframes i prototips a Figma, design system i després publicació a Webflow. La web va evolucionar amb els comentaris de l'equip, fins a la seva versió responsive…"],
        },
        more: {
          fr: "<ol><li><strong>Wireframes et prototypes</strong> : j'ai d'abord posé la structure des pages sur Figma avec des wireframes, puis je les ai transformés en maquettes et en prototypes avec la nouvelle charte.</li><li><strong>Itérations</strong> : chaque version a été présentée à mes collègues. Leurs retours m'ont permis d'ajuster les contenus, la navigation et la mise en page.</li><li><strong>Design system</strong> : j'ai construit les composants du site (boutons, cartes, sections) pour garder une interface cohérente et faire évoluer le site facilement.</li><li><strong>De nouvelles pages</strong> : avec le temps, le site s'est enrichi, avec par exemple les pages Fellowship, Investisseurs, Notre histoire et Steward Ownership.</li><li><strong>Responsive</strong> : j'ai conçu les versions mobiles de chaque page, pour une lecture fluide sur tous les écrans.</li><li><strong>Contenus photo</strong> : j'ai organisé des photos avec l'équipe pour illustrer le site et lui donner un visage humain.</li></ol><p>Enfin, j'ai publié le site moi-même sur Webflow.</p>",
          en: "<ol><li><strong>Wireframes and prototypes</strong>: I first set out the page structure in Figma with wireframes, then turned them into mockups and prototypes with the new brand.</li><li><strong>Iterations</strong>: each version was presented to my colleagues. Their feedback helped me adjust the content, the navigation and the layout.</li><li><strong>Design system</strong>: I built the site’s components (buttons, cards, sections) to keep a consistent interface and make the site easy to evolve.</li><li><strong>New pages</strong>: over time the site grew, with for example the Fellowship, Investors, Our story and Steward Ownership pages.</li><li><strong>Responsive</strong>: I designed the mobile version of every page, for smooth reading on all screens.</li><li><strong>Photo content</strong>: I organised photos with the team to illustrate the site and give it a human face.</li></ol><p>Finally, I published the site myself on Webflow.</p>",
          es: "<ol><li><strong>Wireframes y prototipos</strong>: primero definí la estructura de las páginas en Figma con wireframes, y después los convertí en maquetas y prototipos con la nueva identidad.</li><li><strong>Iteraciones</strong>: cada versión se presentó a mis compañeros. Sus comentarios me permitieron ajustar los contenidos, la navegación y la maquetación.</li><li><strong>Design system</strong>: construí los componentes de la web (botones, tarjetas, secciones) para mantener una interfaz coherente y hacer evolucionar la web fácilmente.</li><li><strong>Nuevas páginas</strong>: con el tiempo la web creció, por ejemplo con las páginas Fellowship, Inversores, Nuestra historia y Steward Ownership.</li><li><strong>Responsive</strong>: diseñé las versiones móviles de cada página, para una lectura fluida en todas las pantallas.</li><li><strong>Contenidos fotográficos</strong>: organicé fotos con el equipo para ilustrar la web y darle un rostro humano.</li></ol><p>Por último, publiqué la web yo misma en Webflow.</p>",
          ca: "<ol><li><strong>Wireframes i prototips</strong>: primer vaig definir l'estructura de les pàgines a Figma amb wireframes, i després els vaig convertir en maquetes i prototips amb la nova identitat.</li><li><strong>Iteracions</strong>: cada versió es va presentar als meus companys. Els seus comentaris em van permetre ajustar els continguts, la navegació i la maquetació.</li><li><strong>Design system</strong>: vaig construir els components de la web (botons, targetes, seccions) per mantenir una interfície coherent i fer evolucionar la web fàcilment.</li><li><strong>Noves pàgines</strong>: amb el temps la web va créixer, per exemple amb les pàgines Fellowship, Inversors, La nostra història i Steward Ownership.</li><li><strong>Responsive</strong>: vaig dissenyar les versions mòbils de cada pàgina, per a una lectura fluida a totes les pantalles.</li><li><strong>Continguts fotogràfics</strong>: vaig organitzar fotos amb l'equip per il·lustrar la web i donar-li un rostre humà.</li></ol><p>Finalment, vaig publicar la web jo mateixa a Webflow.</p>",
        },
        visuals: ['/videos/jumanji-site.mp4', ...v('jumanji-studio', 2, 'b')],
        link: { href: 'https://www.jumanji.studio/', kind: 'site' },
        outro: {
          title: { fr: 'Livrables', en: 'Deliverables', es: 'Entregables', ca: 'Entregables' },
          html: {
            fr: '<ul><li>Wireframes, maquettes et prototypes sur Figma</li><li>Design system du site</li><li>Versions desktop et mobile de toutes les pages</li><li>Site publié sur Webflow : <a href="https://www.jumanji.studio/" target="_blank" rel="noopener">jumanji.studio</a></li></ul>',
            en: '<ul><li>Wireframes, mockups and prototypes in Figma</li><li>Website design system</li><li>Desktop and mobile versions of every page</li><li>Site published on Webflow: <a href="https://www.jumanji.studio/" target="_blank" rel="noopener">jumanji.studio</a></li></ul>',
            es: '<ul><li>Wireframes, maquetas y prototipos en Figma</li><li>Design system de la web</li><li>Versiones desktop y móvil de todas las páginas</li><li>Web publicada en Webflow: <a href="https://www.jumanji.studio/" target="_blank" rel="noopener">jumanji.studio</a></li></ul>',
            ca: '<ul><li>Wireframes, maquetes i prototips a Figma</li><li>Design system de la web</li><li>Versions desktop i mòbil de totes les pàgines</li><li>Web publicada a Webflow: <a href="https://www.jumanji.studio/" target="_blank" rel="noopener">jumanji.studio</a></li></ul>',
          },
        },
        domains: {
          fr: ['Wireframes', 'Prototypage', 'Itérations', 'Design system', 'Responsive', 'Intégration Webflow'],
          en: ['Wireframes', 'Prototyping', 'Iterations', 'Design system', 'Responsive', 'Webflow build'],
          es: ['Wireframes', 'Prototipado', 'Iteraciones', 'Design system', 'Responsive', 'Maquetación en Webflow'],
          ca: ['Wireframes', 'Prototipatge', 'Iteracions', 'Design system', 'Responsive', 'Maquetació a Webflow'],
        },
        tools: ['Figma', 'Webflow'],
      },
      {
        title: { fr: 'Identité visuelle et création de contenus', en: 'Visual identity and content creation', es: 'Identidad visual y creación de contenidos', ca: 'Identitat visual i creació de continguts' },
        kind: 'branding', tag: 'UX design',
        paras: {
          fr: ["J'ai refait toute l'identité visuelle de Jumanji Studio, logotype compris. L'objectif : une marque plus moderne, qui sorte du cliché de la « jungle » et reflète ce qu'est vraiment le studio, humain, collectif et engagé…"],
          en: ['I redid Jumanji Studio’s whole visual identity, logo included. The goal: a more modern brand that moves away from the “jungle” cliché and reflects what the studio really is, human, collective and committed…'],
          es: ['Rehice toda la identidad visual de Jumanji Studio, logotipo incluido. El objetivo: una marca más moderna, que salga del cliché de la «jungla» y refleje lo que el estudio es de verdad, humano, colectivo y comprometido…'],
          ca: ["Vaig refer tota la identitat visual de Jumanji Studio, logotip inclòs. L'objectiu: una marca més moderna, que surti del clixé de la «jungla» i reflecteixi el que l'estudi és de debò, humà, col·lectiu i compromès…"],
        },
        more: {
          fr: "<ol><li><strong>Le point de départ</strong><br/>Le nom Jumanji évoque tout de suite la jungle, et l'ancienne identité jouait beaucoup sur ce cliché. L'équipe voulait une image plus moderne, à la hauteur d'un start-up studio qui lance des entreprises robustes et inspirantes. Après plusieurs pistes de recherche et des allers-retours avec l'équipe, l'identité s'est construite autour de trois idées :<ol><li><strong>Humanité et collectif</strong> : des formes simples et organiques, imbriquées, qui évoquent une construction collective et une approche collaborative.</li><li><strong>Impact positif</strong> : un vert lime vif et actif, symbole d'énergie et d'espoir, pour incarner l'engagement écologique. Il est associé à un rouge corail, qui apporte une touche d'urgence et de détermination à agir maintenant.</li><li><strong>Sobriété désirable</strong> : un gris anthracite et un blanc cassé pour ancrer la palette, et une typographie épurée, pour montrer qu'un futur durable peut rester beau et accessible.</li></ol></li><li><strong>Les typographies</strong><br/>• Montserrat, moderne et géométrique, pour la fiabilité et l'innovation. Elle est lisible et accessible à tous.<br/>• Caveat, manuscrite, pour la touche humaine et empathique. C'est elle qui écrit « studio » dans le logo, et les petites annotations rappellent la créativité et la construction collective.</li><li><strong>Les déclinaisons</strong><br/>J'ai ensuite décliné l'identité sur LinkedIn, les réseaux sociaux et les présentations. J'ai aussi aidé sur les contenus : photos pendant les meetups et préparation de shootings pour les réseaux sociaux.</li></ol>",
          en: "<ol><li><strong>The starting point</strong><br/>The name Jumanji immediately brings the jungle to mind, and the old identity leaned heavily on that cliché. The team wanted a more modern image, worthy of a start-up studio that launches robust and inspiring companies. After several research directions and back-and-forths with the team, the identity was built around three ideas:<ol><li><strong>Humanity and collective</strong>: simple, organic, interlocking shapes that evoke collective building and a collaborative approach.</li><li><strong>Positive impact</strong>: a bright, active lime green, a symbol of energy and hope, to embody ecological commitment. It is paired with a coral red, which adds a touch of urgency and determination to act now.</li><li><strong>Desirable sobriety</strong>: a charcoal grey and an off-white to anchor the palette, and a clean typeface, to show that a sustainable future can stay beautiful and accessible.</li></ol></li><li><strong>The typefaces</strong><br/>• Montserrat, modern and geometric, for reliability and innovation. It is legible and accessible to everyone.<br/>• Caveat, handwritten, for the human and empathetic touch. It writes “studio” in the logo, and the small annotations recall creativity and collective building.</li><li><strong>The roll-out</strong><br/>I then rolled out the identity on LinkedIn, social media and presentations. I also helped with content: pictures during meetups and preparing photo shoots for social media.</li></ol>",
          es: "<ol><li><strong>El punto de partida</strong><br/>El nombre Jumanji evoca enseguida la jungla, y la antigua identidad jugaba mucho con ese cliché. El equipo quería una imagen más moderna, a la altura de un start-up studio que lanza empresas sólidas e inspiradoras. Tras varias líneas de investigación e idas y vueltas con el equipo, la identidad se construyó en torno a tres ideas:<ol><li><strong>Humanidad y colectivo</strong>: formas simples y orgánicas, encajadas, que evocan una construcción colectiva y un enfoque colaborativo.</li><li><strong>Impacto positivo</strong>: un verde lima vivo y activo, símbolo de energía y de esperanza, para encarnar el compromiso ecológico. Va asociado a un rojo coral, que aporta un toque de urgencia y de determinación para actuar ahora.</li><li><strong>Sobriedad deseable</strong>: un gris antracita y un blanco roto para anclar la paleta, y una tipografía depurada, para mostrar que un futuro sostenible puede seguir siendo bonito y accesible.</li></ol></li><li><strong>Las tipografías</strong><br/>• Montserrat, moderna y geométrica, para la fiabilidad y la innovación. Es legible y accesible para todos.<br/>• Caveat, manuscrita, para el toque humano y empático. Es la que escribe «studio» en el logo, y las pequeñas anotaciones recuerdan la creatividad y la construcción colectiva.</li><li><strong>Las declinaciones</strong><br/>Después adapté la identidad a LinkedIn, las redes sociales y las presentaciones. También ayudé con los contenidos: fotos durante los meetups y preparación de sesiones de fotos para redes sociales.</li></ol>",
          ca: "<ol><li><strong>El punt de partida</strong><br/>El nom Jumanji evoca de seguida la jungla, i l'antiga identitat jugava molt amb aquest clixé. L'equip volia una imatge més moderna, a l'altura d'un start-up studio que llança empreses sòlides i inspiradores. Després de diverses línies de recerca i anades i tornades amb l'equip, la identitat es va construir al voltant de tres idees:<ol><li><strong>Humanitat i col·lectiu</strong>: formes simples i orgàniques, encaixades, que evoquen una construcció col·lectiva i un enfocament col·laboratiu.</li><li><strong>Impacte positiu</strong>: un verd llima viu i actiu, símbol d'energia i d'esperança, per encarnar el compromís ecològic. Va associat a un vermell corall, que aporta un toc d'urgència i de determinació per actuar ara.</li><li><strong>Sobrietat desitjable</strong>: un gris antracita i un blanc trencat per ancorar la paleta, i una tipografia depurada, per mostrar que un futur sostenible pot continuar sent bonic i accessible.</li></ol></li><li><strong>Les tipografies</strong><br/>• Montserrat, moderna i geomètrica, per a la fiabilitat i la innovació. És llegible i accessible per a tothom.<br/>• Caveat, manuscrita, per al toc humà i empàtic. És la que escriu «studio» al logo, i les petites anotacions recorden la creativitat i la construcció col·lectiva.</li><li><strong>Les declinacions</strong><br/>Després vaig declinar la identitat a LinkedIn, les xarxes socials i les presentacions. També vaig ajudar amb els continguts: fotos durant els meetups i preparació de sessions de fotos per a xarxes socials.</li></ol>",
        },
        visuals: v('jumanji-studio', 3, 'abc'),
        outro: {
          title: { fr: 'Livrables', en: 'Deliverables', es: 'Entregables', ca: 'Entregables' },
          html: {
            fr: '<ul><li>Charte graphique complète : logotype, monogramme, couleurs, typographies</li><li>Templates pour LinkedIn, les réseaux sociaux et les présentations</li><li>Contenus photo des meetups</li></ul>',
            en: '<ul><li>Complete brand guidelines: logo, monogram, colours, typefaces</li><li>Templates for LinkedIn, social media and presentations</li><li>Photo content from the meetups</li></ul>',
            es: '<ul><li>Manual de marca completo: logotipo, monograma, colores, tipografías</li><li>Plantillas para LinkedIn, redes sociales y presentaciones</li><li>Contenidos fotográficos de los meetups</li></ul>',
            ca: '<ul><li>Manual de marca complet: logotip, monograma, colors, tipografies</li><li>Plantilles per a LinkedIn, xarxes socials i presentacions</li><li>Continguts fotogràfics dels meetups</li></ul>',
          },
        },
        domains: {
          fr: ['Identité visuelle', 'Logotype', 'Charte graphique', 'Couleurs & typographies', 'Portraits & supports', 'LinkedIn', 'Présentations', 'Photo'],
          en: ['Visual identity', 'Logo design', 'Brand guidelines', 'Colours & typefaces', 'Portraits & materials', 'LinkedIn', 'Presentations', 'Photography'],
          es: ['Identidad visual', 'Logotipo', 'Manual de marca', 'Colores y tipografías', 'Retratos y soportes', 'LinkedIn', 'Presentaciones', 'Fotografía'],
          ca: ['Identitat visual', 'Logotip', 'Manual de marca', 'Colors i tipografies', 'Retrats i suports', 'LinkedIn', 'Presentacions', 'Fotografia'],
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
        fr: "Un bon travail vient aussi d'une bonne équipe. Nous travaillons à distance, mais tous les trois mois, les équipes de HomeCycle, Capsule Club, Gaia Connect, Beyond Growth et Jumanji se retrouvent. Ces meetups servent à faire avancer les projets, à clarifier les priorités… et à partager de vrais bons moments.",
        en: 'Good work also comes from a good team. We work remotely, but every three months the HomeCycle, Capsule Club, Gaia Connect, Beyond Growth and Jumanji teams get together. These meetups help move projects forward, clarify priorities… and share some really good moments.',
        es: 'Un buen trabajo también viene de un buen equipo. Trabajamos en remoto, pero cada tres meses los equipos de HomeCycle, Capsule Club, Gaia Connect, Beyond Growth y Jumanji nos reunimos. Estos meetups sirven para avanzar en los proyectos, aclarar prioridades… y compartir muy buenos momentos.',
        ca: "Una bona feina també ve d'un bon equip. Treballem en remot, però cada tres mesos els equips d'HomeCycle, Capsule Club, Gaia Connect, Beyond Growth i Jumanji ens reunim. Aquests meetups serveixen per avançar en els projectes, aclarir prioritats… i compartir molt bons moments.",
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
