import type { Lang } from './types';

type Door = { title: string; sub: string };
type Level = 'native' | 'full' | 'limited';

export interface Strings {
  langName: string;
  intro: string;
  doorsTitle: string;
  doors: { recruiter: Door; developer: Door; client: Door };
  workTitle: string;
  workNote: string;
  mapTitle: string;
  /** {countries} and {places} are filled in from content/places.ts */
  mapNote: string;
  mapCta: string;
  mapInline: string;
  recruitersTitle: string;
  summary: string;
  careerTitle: string;
  career: { role: string; org: string; when: string }[];
  educationTitle: string;
  education: { what: string; where: string }[];
  languagesTitle: string;
  languageNames: Record<Lang, string>;
  levels: Record<Level, string>;
  developersTitle: string;
  principles: string[];
  skillsDrawer: string;
  skillGroups: { build: string; integrate: string; ai: string; ship: string; consult: string };
  clientsTitle: string;
  clientsIntro: string;
  clientsBullets: string[];
  contactTitle: string;
  contactNote: string;
  backToTop: string;
  projectPage: { story: string; built: string; stack: string; role: string; client: string; period: string; back: string };
  map: { title: string; subtitle: string; tour: string; stop: string; showAll: string; born: string; now: string; back: string };
}

/** Your own languages and levels, in the order shown on the profile. */
export const spokenLanguages: { lang: Lang; level: Level }[] = [
  { lang: 'es', level: 'native' },
  { lang: 'ca', level: 'native' },
  { lang: 'en', level: 'full' },
  { lang: 'de', level: 'limited' },
  { lang: 'it', level: 'limited' },
];

const EMPA = 'EMPA Data & Management Consulting';
const UOC = 'Universitat Oberta de Catalunya';
const UPF = 'Universitat Pompeu Fabra';

export const strings: Record<Lang, Strings> = {
  en: {
    langName: 'English',
    intro:
      'Full-stack developer and technical consultant at [EMPA](https://empa.co). I build type-safe web, mobile and AI software, and connect it to the systems companies already run.',
    doorsTitle: "Who's visiting? Pick a door.",
    doors: {
      recruiter: { title: 'Recruiter', sub: 'Experience at a glance' },
      developer: { title: 'Developer', sub: 'Stack & how I build' },
      client: { title: 'Client', sub: 'What I can build for you' },
    },
    workTitle: 'Selected work at EMPA',
    workNote: 'Tap a tile to open the project. Client names are kept private.',
    mapTitle: "Places I've called home",
    mapNote: '{countries} countries, one Barcelona accent. Tap the map to fly around it.',
    mapCta: 'Explore the map',
    mapInline: 'Or open the map right here on GitHub',
    recruitersTitle: 'For recruiters',
    summary:
      'Full-stack developer and technical consultant with over two years at EMPA, on internal products and client projects across several industries. I combine hands-on engineering with a structured, consulting-minded approach: from turning requirements into clear specifications to integrating solutions into existing enterprise systems.',
    careerTitle: 'Career',
    career: [
      { role: 'Full-stack developer', org: EMPA, when: '2024 – today' },
      { role: 'Full-stack teacher assistant', org: 'CodeOp', when: '5 months' },
    ],
    educationTitle: 'Education & certifications',
    education: [
      { what: 'Full-Stack Development Bootcamp', where: 'CodeOp' },
      { what: 'Computer Programming', where: UOC },
      { what: 'TypeScript certification', where: 'Codecademy' },
      { what: "Master's in Social Media & Digital Marketing", where: UOC },
      { what: 'BA in Applied Languages', where: UPF },
    ],
    languagesTitle: 'Languages',
    languageNames: { es: 'Spanish', ca: 'Catalan', en: 'English', de: 'German', it: 'Italian' },
    levels: { native: 'Native', full: 'Full professional', limited: 'Limited working' },
    developersTitle: 'For developers',
    principles: [
      '**Type-safe end to end.** One schema, typed from Postgres to the screen, across web and mobile.',
      '**Integrations that survive real life.** Retries on the sending side, idempotency on the receiving side.',
      '**AI where it pays off.** And a person in the loop when the decision matters.',
      '**Requirements first.** User stories and acceptance criteria before the first line of code.',
    ],
    skillsDrawer: 'Open the skills drawer',
    skillGroups: { build: 'Build', integrate: 'Integrate', ai: 'AI', ship: 'Ship', consult: 'Consult' },
    clientsTitle: 'For clients',
    clientsIntro:
      'Most projects start as a need someone describes in a meeting. I help turn it into a clear specification, build it, and connect it to the tools you already use.',
    clientsBullets: [
      'Requirements analysis and client implementation',
      'Integration with Microsoft 365 and Business Central',
      'Agentic AI use cases, with human approval where it matters',
      'Data and information governance',
    ],
    contactTitle: 'Get in touch',
    contactNote: 'Write to me in Spanish, Catalan, English, German or Italian.',
    backToTop: '↑ Back to the doors',
    projectPage: { story: 'The story', built: 'What I built', stack: 'Stack', role: 'Role', client: 'Client', period: 'When', back: '← Back to the profile' },
    map: { title: "Places I've called home", subtitle: '{countries} countries · {places} places', tour: 'Take the tour', stop: 'Stop', showAll: 'Show all', born: 'Born here', now: 'Home now', back: 'Back to GitHub' },
  },

  es: {
    langName: 'Español',
    intro:
      'Desarrolladora full-stack y consultora técnica en [EMPA](https://empa.co). Construyo software web, móvil y de IA con tipado de extremo a extremo, y lo conecto con los sistemas que las empresas ya utilizan.',
    doorsTitle: '¿Quién eres? Elige una puerta.',
    doors: {
      recruiter: { title: 'Reclutamiento', sub: 'Mi experiencia de un vistazo' },
      developer: { title: 'Desarrollo', sub: 'Stack y cómo trabajo' },
      client: { title: 'Clientes', sub: 'Lo que puedo construir para tu empresa' },
    },
    workTitle: 'Proyectos destacados en EMPA',
    workNote: 'Toca una baldosa para abrir el proyecto. Los nombres de los clientes son confidenciales.',
    mapTitle: 'Los lugares donde he vivido',
    mapNote: '{countries} países, un acento de Barcelona. Toca el mapa para recorrerlo.',
    mapCta: 'Explorar el mapa',
    mapInline: 'O abre el mapa aquí mismo, en GitHub',
    recruitersTitle: 'Para reclutamiento',
    summary:
      'Desarrolladora full-stack y consultora técnica con más de dos años en EMPA, en productos internos y proyectos de cliente de varios sectores. Combino la ingeniería práctica con un enfoque estructurado de consultoría: desde convertir requisitos en especificaciones claras hasta integrar soluciones en los sistemas empresariales existentes.',
    careerTitle: 'Trayectoria',
    career: [
      { role: 'Desarrolladora full-stack', org: EMPA, when: '2024 – hoy' },
      { role: 'Profesora asistente full-stack', org: 'CodeOp', when: '5 meses' },
    ],
    educationTitle: 'Formación y certificaciones',
    education: [
      { what: 'Bootcamp de Desarrollo Full-Stack', where: 'CodeOp' },
      { what: 'Programación', where: UOC },
      { what: 'Certificación de TypeScript', where: 'Codecademy' },
      { what: 'Máster en Social Media y Marketing Digital', where: UOC },
      { what: 'Grado en Lenguas Aplicadas', where: UPF },
    ],
    languagesTitle: 'Idiomas',
    languageNames: { es: 'Español', ca: 'Catalán', en: 'Inglés', de: 'Alemán', it: 'Italiano' },
    levels: { native: 'Nativo', full: 'Profesional completo', limited: 'Profesional limitado' },
    developersTitle: 'Para desarrollo',
    principles: [
      '**Tipado de extremo a extremo.** Un solo esquema, tipado desde Postgres hasta la pantalla, en web y móvil.',
      '**Integraciones que aguantan la vida real.** Reintentos en el lado que envía, idempotencia en el que recibe.',
      '**IA donde aporta.** Y una persona en el proceso cuando la decisión importa.',
      '**Primero, los requisitos.** Historias de usuario y criterios de aceptación antes de la primera línea de código.',
    ],
    skillsDrawer: 'Abrir el cajón de habilidades',
    skillGroups: { build: 'Construir', integrate: 'Integrar', ai: 'IA', ship: 'Entregar', consult: 'Consultoría' },
    clientsTitle: 'Para clientes',
    clientsIntro:
      'La mayoría de los proyectos empiezan como una necesidad que alguien describe en una reunión. Ayudo a convertirla en una especificación clara, la construyo y la conecto con las herramientas que ya usáis.',
    clientsBullets: [
      'Análisis de requisitos e implementación con clientes',
      'Integración con Microsoft 365 y Business Central',
      'Casos de uso de IA agéntica, con aprobación humana donde importa',
      'Gobierno de datos y de la información',
    ],
    contactTitle: 'Hablemos',
    contactNote: 'Escríbeme en español, catalán, inglés, alemán o italiano.',
    backToTop: '↑ Volver a las puertas',
    projectPage: { story: 'La historia', built: 'Lo que construí', stack: 'Stack', role: 'Rol', client: 'Cliente', period: 'Cuándo', back: '← Volver al perfil' },
    map: { title: 'Los lugares donde he vivido', subtitle: '{countries} países · {places} lugares', tour: 'Hacer el recorrido', stop: 'Parar', showAll: 'Ver todo', born: 'Aquí nací', now: 'Mi casa hoy', back: 'Volver a GitHub' },
  },

  ca: {
    langName: 'Català',
    intro:
      "Desenvolupadora full-stack i consultora tècnica a [EMPA](https://empa.co). Construeixo programari web, mòbil i d'IA amb tipatge d'extrem a extrem, i el connecto amb els sistemes que les empreses ja fan servir.",
    doorsTitle: 'Qui ets? Tria una porta.',
    doors: {
      recruiter: { title: 'Selecció', sub: "La meva experiència d'un cop d'ull" },
      developer: { title: 'Desenvolupament', sub: 'Stack i com treballo' },
      client: { title: 'Clients', sub: 'El que puc construir per a la teva empresa' },
    },
    workTitle: 'Projectes destacats a EMPA',
    workNote: 'Toca una rajola per obrir el projecte. Els noms dels clients són confidencials.',
    mapTitle: 'Els llocs on he viscut',
    mapNote: '{countries} països, un accent de Barcelona. Toca el mapa per recórrer-lo.',
    mapCta: 'Explora el mapa',
    mapInline: 'O obre el mapa aquí mateix, a GitHub',
    recruitersTitle: 'Per a selecció',
    summary:
      "Desenvolupadora full-stack i consultora tècnica amb més de dos anys a EMPA, en productes interns i projectes de client de diversos sectors. Combino l'enginyeria pràctica amb un enfocament estructurat de consultoria: des de convertir requisits en especificacions clares fins a integrar solucions en els sistemes empresarials existents.",
    careerTitle: 'Trajectòria',
    career: [
      { role: 'Desenvolupadora full-stack', org: EMPA, when: '2024 – avui' },
      { role: 'Professora assistent full-stack', org: 'CodeOp', when: '5 mesos' },
    ],
    educationTitle: 'Formació i certificacions',
    education: [
      { what: 'Bootcamp de Desenvolupament Full-Stack', where: 'CodeOp' },
      { what: 'Programació', where: UOC },
      { what: 'Certificació de TypeScript', where: 'Codecademy' },
      { what: 'Màster en Social Media i Màrqueting Digital', where: UOC },
      { what: 'Grau en Llengües Aplicades', where: UPF },
    ],
    languagesTitle: 'Idiomes',
    languageNames: { es: 'Castellà', ca: 'Català', en: 'Anglès', de: 'Alemany', it: 'Italià' },
    levels: { native: 'Nadiu', full: 'Professional complet', limited: 'Professional limitat' },
    developersTitle: 'Per a desenvolupament',
    principles: [
      "**Tipatge d'extrem a extrem.** Un sol esquema, tipat des de Postgres fins a la pantalla, a web i mòbil.",
      '**Integracions que aguanten la vida real.** Reintents al costat que envia, idempotència al que rep.',
      '**IA on aporta valor.** I una persona dins del procés quan la decisió importa.',
      "**Primer, els requisits.** Històries d'usuari i criteris d'acceptació abans de la primera línia de codi.",
    ],
    skillsDrawer: "Obre el calaix d'habilitats",
    skillGroups: { build: 'Construir', integrate: 'Integrar', ai: 'IA', ship: 'Lliurar', consult: 'Consultoria' },
    clientsTitle: 'Per a clients',
    clientsIntro:
      'La majoria de projectes comencen com una necessitat que algú descriu en una reunió. Ajudo a convertir-la en una especificació clara, la construeixo i la connecto amb les eines que ja feu servir.',
    clientsBullets: [
      'Anàlisi de requisits i implementació amb clients',
      'Integració amb Microsoft 365 i Business Central',
      "Casos d'ús d'IA agèntica, amb aprovació humana on importa",
      'Govern de dades i de la informació',
    ],
    contactTitle: 'Parlem',
    contactNote: "Escriu-me en català, castellà, anglès, alemany o italià.",
    backToTop: '↑ Torna a les portes',
    projectPage: { story: 'La història', built: 'El que vaig construir', stack: 'Stack', role: 'Rol', client: 'Client', period: 'Quan', back: '← Torna al perfil' },
    map: { title: 'Els llocs on he viscut', subtitle: '{countries} països · {places} llocs', tour: 'Fes el recorregut', stop: 'Atura', showAll: "Mostra-ho tot", born: 'Aquí vaig néixer', now: 'Casa meva avui', back: 'Torna a GitHub' },
  },

  de: {
    langName: 'Deutsch',
    intro:
      'Full-Stack-Entwicklerin und technische Beraterin bei [EMPA](https://empa.co). Ich baue typsichere Web-, Mobile- und KI-Software und verbinde sie mit den Systemen, die Unternehmen bereits nutzen.',
    doorsTitle: 'Wer schaut vorbei? Wählen Sie eine Tür.',
    doors: {
      recruiter: { title: 'Recruiting', sub: 'Erfahrung auf einen Blick' },
      developer: { title: 'Entwicklung', sub: 'Stack & Arbeitsweise' },
      client: { title: 'Kunden', sub: 'Was ich für Ihr Unternehmen baue' },
    },
    workTitle: 'Ausgewählte Projekte bei EMPA',
    workNote: 'Tippen Sie auf eine Kachel, um das Projekt zu öffnen. Kundennamen bleiben vertraulich.',
    mapTitle: 'Orte, an denen ich gelebt habe',
    mapNote: '{countries} Länder, ein Akzent aus Barcelona. Tippen Sie auf die Karte, um sie zu erkunden.',
    mapCta: 'Karte erkunden',
    mapInline: 'Oder die Karte direkt hier auf GitHub öffnen',
    recruitersTitle: 'Für Recruiting',
    summary:
      'Full-Stack-Entwicklerin und technische Beraterin mit über zwei Jahren bei EMPA, an internen Produkten und Kundenprojekten aus mehreren Branchen. Ich verbinde praktische Entwicklung mit einem strukturierten, beratungsorientierten Vorgehen: von klaren Spezifikationen aus Anforderungen bis zur Integration in bestehende Unternehmenssysteme.',
    careerTitle: 'Werdegang',
    career: [
      { role: 'Full-Stack-Entwicklerin', org: EMPA, when: '2024 – heute' },
      { role: 'Full-Stack Teacher Assistant', org: 'CodeOp', when: '5 Monate' },
    ],
    educationTitle: 'Ausbildung & Zertifikate',
    education: [
      { what: 'Full-Stack-Development-Bootcamp', where: 'CodeOp' },
      { what: 'Programmierung', where: UOC },
      { what: 'TypeScript-Zertifikat', where: 'Codecademy' },
      { what: 'Master in Social Media & Digitalem Marketing', where: UOC },
      { what: 'Bachelor in Angewandten Sprachen', where: UPF },
    ],
    languagesTitle: 'Sprachen',
    languageNames: { es: 'Spanisch', ca: 'Katalanisch', en: 'Englisch', de: 'Deutsch', it: 'Italienisch' },
    levels: { native: 'Muttersprache', full: 'Verhandlungssicher', limited: 'Gute Kenntnisse' },
    developersTitle: 'Für Entwickler:innen',
    principles: [
      '**Typsicher von Anfang bis Ende.** Ein Schema, typisiert von Postgres bis zum Bildschirm, für Web und Mobile.',
      '**Integrationen, die den Alltag überstehen.** Retries auf der sendenden Seite, Idempotenz auf der empfangenden.',
      '**KI, wo sie sich lohnt.** Und ein Mensch im Prozess, wenn die Entscheidung zählt.',
      '**Anforderungen zuerst.** User Stories und Akzeptanzkriterien vor der ersten Zeile Code.',
    ],
    skillsDrawer: 'Die Skill-Schublade öffnen',
    skillGroups: { build: 'Bauen', integrate: 'Integrieren', ai: 'KI', ship: 'Ausliefern', consult: 'Beraten' },
    clientsTitle: 'Für Kunden',
    clientsIntro:
      'Die meisten Projekte beginnen als Bedarf, den jemand in einem Meeting beschreibt. Ich helfe, daraus eine klare Spezifikation zu machen, setze sie um und verbinde sie mit den Tools, die Sie bereits nutzen.',
    clientsBullets: [
      'Anforderungsanalyse und Implementierung beim Kunden',
      'Integration mit Microsoft 365 und Business Central',
      'Agentische KI-Anwendungsfälle, mit menschlicher Freigabe, wo es darauf ankommt',
      'Daten- und Information-Governance',
    ],
    contactTitle: 'Kontakt',
    contactNote: 'Schreiben Sie mir auf Spanisch, Katalanisch, Englisch, Deutsch oder Italienisch.',
    backToTop: '↑ Zurück zu den Türen',
    projectPage: { story: 'Die Story', built: 'Was ich gebaut habe', stack: 'Stack', role: 'Rolle', client: 'Kunde', period: 'Wann', back: '← Zurück zum Profil' },
    map: { title: 'Orte, an denen ich gelebt habe', subtitle: '{countries} Länder · {places} Orte', tour: 'Rundflug starten', stop: 'Stopp', showAll: 'Alle zeigen', born: 'Hier geboren', now: 'Heute zu Hause', back: 'Zurück zu GitHub' },
  },

  it: {
    langName: 'Italiano',
    intro:
      'Sviluppatrice full-stack e consulente tecnica in [EMPA](https://empa.co). Costruisco software web, mobile e di IA tipizzato end-to-end, e lo collego ai sistemi che le aziende usano già.',
    doorsTitle: 'Chi sei? Scegli una porta.',
    doors: {
      recruiter: { title: 'Recruiting', sub: 'La mia esperienza in breve' },
      developer: { title: 'Sviluppo', sub: 'Stack e come lavoro' },
      client: { title: 'Clienti', sub: 'Cosa posso realizzare per la tua azienda' },
    },
    workTitle: 'Progetti selezionati in EMPA',
    workNote: 'Tocca una piastrella per aprire il progetto. I nomi dei clienti restano riservati.',
    mapTitle: 'I luoghi in cui ho vissuto',
    mapNote: '{countries} paesi, un accento di Barcellona. Tocca la mappa per esplorarla.',
    mapCta: 'Esplora la mappa',
    mapInline: 'Oppure apri la mappa qui su GitHub',
    recruitersTitle: 'Per i recruiter',
    summary:
      "Sviluppatrice full-stack e consulente tecnica con oltre due anni in EMPA, su prodotti interni e progetti per clienti di diversi settori. Unisco lo sviluppo pratico a un approccio strutturato da consulente: dalla traduzione dei requisiti in specifiche chiare all'integrazione delle soluzioni nei sistemi aziendali esistenti.",
    careerTitle: 'Percorso',
    career: [
      { role: 'Sviluppatrice full-stack', org: EMPA, when: '2024 – oggi' },
      { role: 'Teacher assistant full-stack', org: 'CodeOp', when: '5 mesi' },
    ],
    educationTitle: 'Formazione e certificazioni',
    education: [
      { what: 'Bootcamp di sviluppo full-stack', where: 'CodeOp' },
      { what: 'Programmazione', where: UOC },
      { what: 'Certificazione TypeScript', where: 'Codecademy' },
      { what: 'Master in Social Media e Marketing Digitale', where: UOC },
      { what: 'Laurea in Lingue Applicate', where: UPF },
    ],
    languagesTitle: 'Lingue',
    languageNames: { es: 'Spagnolo', ca: 'Catalano', en: 'Inglese', de: 'Tedesco', it: 'Italiano' },
    levels: { native: 'Madrelingua', full: 'Professionale completo', limited: 'Professionale limitato' },
    developersTitle: 'Per chi sviluppa',
    principles: [
      '**Tipizzato end-to-end.** Un solo schema, tipizzato da Postgres allo schermo, su web e mobile.',
      '**Integrazioni che reggono la vita reale.** Retry dal lato che invia, idempotenza dal lato che riceve.',
      '**IA dove serve davvero.** E una persona nel processo quando la decisione conta.',
      '**Prima i requisiti.** User story e criteri di accettazione prima della prima riga di codice.',
    ],
    skillsDrawer: 'Apri il cassetto delle competenze',
    skillGroups: { build: 'Costruire', integrate: 'Integrare', ai: 'IA', ship: 'Rilasciare', consult: 'Consulenza' },
    clientsTitle: 'Per i clienti',
    clientsIntro:
      "La maggior parte dei progetti nasce da un'esigenza che qualcuno descrive in una riunione. Aiuto a trasformarla in una specifica chiara, la realizzo e la collego agli strumenti che usate già.",
    clientsBullets: [
      'Analisi dei requisiti e implementazione presso il cliente',
      'Integrazione con Microsoft 365 e Business Central',
      "Casi d'uso di IA agentica, con approvazione umana dove conta",
      'Governance dei dati e delle informazioni',
    ],
    contactTitle: 'Contatti',
    contactNote: 'Scrivimi in spagnolo, catalano, inglese, tedesco o italiano.',
    backToTop: '↑ Torna alle porte',
    projectPage: { story: 'La storia', built: 'Cosa ho realizzato', stack: 'Stack', role: 'Ruolo', client: 'Cliente', period: 'Quando', back: '← Torna al profilo' },
    map: { title: 'I luoghi in cui ho vissuto', subtitle: '{countries} paesi · {places} luoghi', tour: 'Fai il tour', stop: 'Ferma', showAll: 'Mostra tutto', born: 'Qui sono nata', now: 'Casa mia oggi', back: 'Torna a GitHub' },
  },
};
