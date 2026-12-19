import type { Localized, Place } from './types';

const ENGLAND: Localized = { en: 'England', es: 'Inglaterra', ca: 'Anglaterra', de: 'England', it: 'Inghilterra' };
const GERMANY: Localized = { en: 'Germany', es: 'Alemania', ca: 'Alemanya', de: 'Deutschland', it: 'Germania' };
const ITALY: Localized = { en: 'Italy', es: 'Italia', ca: 'Itàlia', de: 'Italien', it: 'Italia' };
const SPAIN: Localized = { en: 'Spain', es: 'España', ca: 'Espanya', de: 'Spanien', it: 'Spagna' };

const ENGLAND_NOTE: Localized = {
  en: 'A summer learning English.',
  es: 'Un verano aprendiendo inglés.',
  ca: 'Un estiu aprenent anglès.',
  de: 'Ein Sommer zum Englischlernen.',
  it: "Un'estate a imparare l'inglese.",
};
const ITALY_NOTE: Localized = {
  en: 'A summer as an au pair, between Milan and the Costa Smeralda.',
  es: 'Un verano como au pair, entre Milán y la Costa Smeralda.',
  ca: 'Un estiu com a au pair, entre Milà i la Costa Smeralda.',
  de: 'Ein Sommer als Au-pair zwischen Mailand und der Costa Smeralda.',
  it: "Un'estate come au pair, tra Milano e la Costa Smeralda.",
};
const ERASMUS_NOTE: Localized = {
  en: 'An Erasmus semester.',
  es: 'Un semestre de Erasmus.',
  ca: "Un semestre d'Erasmus.",
  de: 'Ein Erasmus-Semester.',
  it: 'Un semestre in Erasmus.',
};

/** Add a place: copy an entry, set lat/lng (right-click any spot in Google Maps to copy them). */
export const places: Place[] = [
  {
    id: 'barcelona',
    city: { en: 'Barcelona', es: 'Barcelona', ca: 'Barcelona', de: 'Barcelona', it: 'Barcellona' },
    country: SPAIN,
    lat: 41.3874,
    lng: 2.1686,
    color: 'terracotta',
    note: {
      en: 'Born and raised. Studied applied languages at Universitat Pompeu Fabra.',
      es: 'Aquí nací y crecí. Estudié Lenguas Aplicadas en la Universitat Pompeu Fabra.',
      ca: 'Hi vaig néixer i créixer. Vaig estudiar Llengües Aplicades a la Universitat Pompeu Fabra.',
      de: 'Hier geboren und aufgewachsen. Studium der Angewandten Sprachen an der Universitat Pompeu Fabra.',
      it: "Nata e cresciuta qui. Ho studiato Lingue Applicate all'Universitat Pompeu Fabra.",
    },
  },
  {
    id: 'exeter',
    city: 'Exeter',
    country: ENGLAND,
    lat: 50.7184,
    lng: -3.5339,
    color: 'cobalt',
    note: ENGLAND_NOTE,
  },
  {
    id: 'scarborough',
    city: 'Scarborough',
    country: ENGLAND,
    lat: 54.2831,
    lng: -0.3998,
    color: 'cobalt',
    note: ENGLAND_NOTE,
  },
  {
    id: 'southaven',
    city: 'Southaven, Mississippi',
    country: { en: 'United States', es: 'Estados Unidos', ca: 'Estats Units', de: 'USA', it: 'Stati Uniti' },
    lat: 34.9889,
    lng: -90.0126,
    color: 'plum',
    note: {
      en: 'Junior year of high school.',
      es: 'Un curso de instituto (junior year).',
      ca: "Un curs d'institut (junior year).",
      de: 'Junior Year an der High School.',
      it: 'Un anno di liceo (junior year).',
    },
  },
  {
    id: 'milan',
    city: { en: 'Milan', es: 'Milán', ca: 'Milà', de: 'Mailand', it: 'Milano' },
    country: ITALY,
    lat: 45.4642,
    lng: 9.19,
    color: 'olive',
    note: ITALY_NOTE,
  },
  {
    id: 'costa-smeralda',
    city: 'Costa Smeralda',
    country: ITALY,
    lat: 41.1367,
    lng: 9.5341,
    color: 'olive',
    note: ITALY_NOTE,
  },
  {
    id: 'siegen',
    city: 'Siegen',
    country: GERMANY,
    lat: 50.8749,
    lng: 8.0243,
    color: 'saffron',
    note: ERASMUS_NOTE,
  },
  {
    id: 'antwerp',
    city: { en: 'Antwerp', es: 'Amberes', ca: 'Anvers', de: 'Antwerpen', it: 'Anversa' },
    country: { en: 'Belgium', es: 'Bélgica', ca: 'Bèlgica', de: 'Belgien', it: 'Belgio' },
    lat: 51.2194,
    lng: 4.4025,
    color: 'orange',
    note: ERASMUS_NOTE,
  },
  {
    id: 'vienna',
    city: { en: 'Vienna', es: 'Viena', ca: 'Viena', de: 'Wien', it: 'Vienna' },
    country: { en: 'Austria', es: 'Austria', ca: 'Àustria', de: 'Österreich', it: 'Austria' },
    lat: 48.2082,
    lng: 16.3738,
    color: 'sky',
    note: {
      en: 'A year as a Spanish language assistant in two high schools.',
      es: 'Un año como auxiliar de conversación de español en dos institutos.',
      ca: "Un any com a auxiliar de conversa d'espanyol a dos instituts.",
      de: 'Ein Jahr als Fremdsprachenassistentin für Spanisch an zwei Schulen.',
      it: 'Un anno come assistente di lingua spagnola in due scuole superiori.',
    },
  },
  {
    id: 'munich',
    city: { en: 'Munich', es: 'Múnich', ca: 'Munic', de: 'München', it: 'Monaco di Baviera' },
    country: GERMANY,
    lat: 48.1351,
    lng: 11.582,
    color: 'saffron',
    note: {
      en: 'A year working in marketing.',
      es: 'Un año trabajando en marketing.',
      ca: 'Un any treballant en màrqueting.',
      de: 'Ein Jahr im Marketing.',
      it: 'Un anno nel marketing.',
    },
  },
  {
    id: 'madrid',
    city: 'Madrid',
    country: SPAIN,
    lat: 40.4168,
    lng: -3.7038,
    color: 'turquoise',
    badge: 'now',
    note: {
      en: 'Home today, building software at EMPA.',
      es: 'Mi casa hoy, donde desarrollo software en EMPA.',
      ca: 'Casa meva avui, on desenvolupo programari a EMPA.',
      de: 'Mein Zuhause heute: Hier entwickle ich Software bei EMPA.',
      it: 'Casa mia oggi, dove sviluppo software in EMPA.',
    },
  },
];
