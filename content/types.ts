export const LANGS = ['en', 'es', 'ca', 'de', 'it'] as const;
export type Lang = (typeof LANGS)[number];

/** Text in one or more languages. English is required; missing languages fall back to English. */
export type Localized = string | ({ en: string } & Partial<Record<Exclude<Lang, 'en'>, string>>);

/** The trencadís palette. Every colour on the page comes from here. */
export const PALETTE = {
  cobalt: '#1E4FA3',
  turquoise: '#1593A8',
  saffron: '#E9A82A',
  terracotta: '#D2502E',
  olive: '#4F8F45',
  sky: '#5FB2E0',
  orange: '#EE7F2D',
  plum: '#8A3E7D',
} as const;
export type PaletteColor = keyof typeof PALETTE;

/**
 * The little animation inside a project tile.
 * - approval: a chat card collects two approvals, a file locks and gets delivered
 * - scan:     a document is scanned and its numbers flow into a table
 * - delivery: data packets travel between two systems, one retries, all counted once
 * - sync:     an org chart syncs into a calendar
 * - mobile:   a phone app with a moving slider and an upload
 * - stack:    generic, the project's stack drops in like tiles (good default for new projects)
 * - custom:   your own SVG fragment, see `customMotif`
 */
export type MotifKind = 'approval' | 'scan' | 'delivery' | 'sync' | 'mobile' | 'stack' | 'custom';

export interface Project {
  /** URL slug, used for the project page: projects/<id>.md */
  id: string;
  title: Localized;
  /** Keep it generic on a public profile, e.g. 'Pharma corporation'. */
  client: Localized;
  role: Localized;
  /** Optional, shown on the project page, e.g. '2025' or '2024 – 2025'. */
  period?: string;
  color: PaletteColor;
  motif: MotifKind;
  /** Only for motif 'custom': path (from the repo root) to an SVG file whose content is drawn on a 384×230 stage. */
  customMotif?: string;
  /** The user story shown at the top of the project page. */
  story: Localized;
  /** What you built, one bullet each. */
  built: Localized[];
  stack: string[];
  /** Set to true to keep the project out of the profile while you work on it. */
  hidden?: boolean;
}

export interface Place {
  id: string;
  city: Localized;
  country: Localized;
  lat: number;
  lng: number;
  color: PaletteColor;
  note: Localized;
  badge?: 'born' | 'now';
}

export interface Profile {
  name: string;
  /** GitHub username. The profile repo is <github>/<github>. */
  github: string;
  branch: string;
  role: Localized;
  tagline: Localized;
  company: { name: string; url: string };
  city: string;
  /** Leave a link empty to hide it. */
  links: { linkedin: string; website: string; email: string };
  map: {
    /** 'maplibre' needs no account. 'mapbox' needs a public token (pk.…) from your Mapbox account. */
    provider: 'maplibre' | 'mapbox';
    maplibreStyle: string;
    mapboxStyle: string;
    mapboxToken: string;
  };
}
