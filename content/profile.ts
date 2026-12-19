import type { Profile } from './types';

export const profile: Profile = {
  name: 'Maria Gimenez Bustos',
  github: 'mariagimenezbustos',
  branch: 'main',
  role: {
    en: 'Full-stack developer & technical consultant',
    es: 'Desarrolladora full-stack y consultora técnica',
    ca: 'Desenvolupadora full-stack i consultora tècnica',
    de: 'Full-Stack-Entwicklerin & technische Beraterin',
    it: 'Sviluppatrice full-stack e consulente tecnica',
  },
  tagline: {
    en: 'Turning business requirements into production-ready software across web, mobile and AI.',
    es: 'Convierto requisitos de negocio en software listo para producción: web, móvil e IA.',
    ca: 'Converteixo requisits de negoci en programari llest per a producció: web, mòbil i IA.',
    de: 'Ich mache aus Geschäftsanforderungen produktionsreife Software für Web, Mobile und KI.',
    it: 'Trasformo requisiti di business in software pronto per la produzione: web, mobile e IA.',
  },
  company: { name: 'EMPA', url: 'https://empa.co' },
  city: 'Madrid',
  links: {
    linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle/'
    website: '',
    email: '',
  },
  map: {
    provider: 'maplibre',
    maplibreStyle: 'https://tiles.openfreemap.org/styles/positron',
    mapboxStyle: 'mapbox://styles/mapbox/light-v11',
    mapboxToken: '', // public token, starts with pk.
  },
};
