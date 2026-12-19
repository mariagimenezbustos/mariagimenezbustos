import { createRequire } from 'node:module';
import { geoAlbersUsa, geoBounds, geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { places } from '../../content/places';
import { profile } from '../../content/profile';
import { strings } from '../../content/i18n';
import { PALETTE, type Lang, type Place } from '../../content/types';
import { CREAM, INK, WHITE, esc, shade, svgDoc, t, textWidth, tint } from './svg';

const require = createRequire(import.meta.url);
const world50 = require('world-atlas/countries-50m.json');
const world110 = require('world-atlas/countries-110m.json');

/** Country names in the atlas, when they differ from content/places.ts. */
const ATLAS_NAMES: Record<string, string> = {
  England: 'United Kingdom',
  Scotland: 'United Kingdom',
  Wales: 'United Kingdom',
  'United States': 'United States of America',
  USA: 'United States of America',
};
const atlasName = (p: Place) => {
  const en = t(p.country, 'en');
  return ATLAS_NAMES[en] ?? en;
};

export function countryCount(): number {
  return new Set(places.map(atlasName)).size;
}

export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

const W = 1000;
const H = 560;
const SEA = '#D9ECF5';
const LAND = '#F3EDE1';

/** Animated preview of the map for the README. Places outside Europe go into small insets. */
export function mapPreview(lang: Lang): string {
  const s = strings[lang];
  const countries = feature(world50, world50.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
  const lived = new Map<string, string>();
  for (const p of places) if (!lived.has(atlasName(p))) lived.set(atlasName(p), PALETTE[p.color]);

  // Europe frame: every place inside this box is drawn on the main map, the rest get insets.
  const inEurope = (p: Place) => p.lng > -25 && p.lng < 45 && p.lat > 30 && p.lat < 72;
  const eu = places.filter(inEurope);
  const away = places.filter((p) => !inEurope(p));

  const lngs = eu.map((p) => p.lng);
  const lats = eu.map((p) => p.lat);
  const box: Feature = {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'MultiPoint',
      coordinates: [
        [Math.min(...lngs) - 9, Math.min(...lats) - 2.5],
        [Math.max(...lngs) + 4, Math.max(...lats) + 2.5],
      ],
    },
  };
  const proj = geoMercator().fitExtent(
    [
      [30, 30],
      [W - 30, H - 30],
    ],
    box,
  );
  proj.clipExtent([
    [0, 0],
    [W, H],
  ]);
  const path = geoPath(proj).digits(1);

  const land = countries.features
    .map((f) => {
      const d = path(f);
      if (!d) return '';
      const c = lived.get(f.properties.name);
      return c
        ? `<path class="lv" d="${d}" fill="${tint(c, 0.55)}" stroke="${WHITE}" stroke-width="1.2"/>`
        : `<path d="${d}" fill="${LAND}" stroke="${WHITE}" stroke-width="1"/>`;
    })
    .join('');

  // insets for places far away (one per country)
  const insets: string[] = [];
  const awayByCountry = new Map<string, Place[]>();
  for (const p of away) awayByCountry.set(atlasName(p), [...(awayByCountry.get(atlasName(p)) ?? []), p]);
  let iy = 34;
  const insetPins: { p: Place; x: number; y: number }[] = [];
  const countries110 = feature(world110, world110.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
  for (const [name, ps] of awayByCountry) {
    const f = countries110.features.find((x) => x.properties.name === name);
    const iw = 230;
    const ih = 150;
    const ix = 34;
    let shape = '';
    let project: (ll: [number, number]) => [number, number] | null;
    if (name === 'United States of America') {
      const pr = geoAlbersUsa().fitExtent([[ix + 14, iy + 30], [ix + iw - 14, iy + ih - 12]], f as Feature);
      shape = `<path d="${geoPath(pr).digits(1)(f as Feature)}" fill="${tint(lived.get(name) ?? INK, 0.55)}" stroke="${WHITE}"/>`;
      project = (ll) => pr(ll);
    } else {
      const b = geoBounds(f as Feature);
      const pr = geoMercator().fitExtent([[ix + 14, iy + 30], [ix + iw - 14, iy + ih - 12]], { type: 'Feature', properties: {}, geometry: { type: 'MultiPoint', coordinates: b } } as Feature);
      shape = f ? `<path d="${geoPath(pr).digits(1)(f as Feature)}" fill="${tint(lived.get(name) ?? INK, 0.55)}" stroke="${WHITE}"/>` : '';
      project = (ll) => pr(ll);
    }
    const label = t(ps[0].country, lang);
    insets.push(`<g class="inset"><rect x="${ix + 3}" y="${iy + 4}" width="${iw}" height="${ih}" rx="14" fill="${INK}" opacity=".12"/><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="14" fill="${SEA}" stroke="${WHITE}" stroke-width="3"/>${shape}<text class="mono" x="${ix + 14}" y="${iy + 22}" font-size="11" font-weight="700" letter-spacing="1.5" fill="${shade(lived.get(name) ?? INK, 0.3)}">${esc(label.toUpperCase())}</text></g>`);
    for (const p of ps) {
      const xy = project([p.lng, p.lat]);
      if (xy) insetPins.push({ p, x: xy[0], y: xy[1] });
    }
    iy += ih + 16;
  }

  const allPins = [
    ...eu.map((p) => {
      const [x, y] = proj([p.lng, p.lat])!;
      return { p, x, y };
    }),
    ...insetPins,
  ];
  // keep the original order of content/places.ts for the animation
  allPins.sort((a, b) => places.indexOf(a.p) - places.indexOf(b.p));

  const pins = allPins
    .map(({ p, x, y }, i) => {
      const c = PALETTE[p.color];
      const name = t(p.city, lang).split(',')[0];
      const lw = textWidth(name, 14, { bold: true });
      const blocked = allPins.some((o) => o.p !== p && o.x > x + 8 && o.x < x + 24 + lw && Math.abs(o.y - y) < 16);
      const left = x + 16 + lw > W - 20 || blocked;
      const lx = left ? x - 16 : x + 16;
      const delay = (0.5 + i * 0.16).toFixed(2);
      const special = p.badge
        ? `<circle class="pulse" cx="${x}" cy="${y}" r="12" fill="none" stroke="${c}" stroke-width="2.5"/>`
        : '';
      return `<g class="pin" style="animation-delay:${delay}s">${special}<rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4" fill="${c}" stroke="${WHITE}" stroke-width="3" transform="rotate(45 ${x} ${y})"/><text class="sans halo" x="${lx}" y="${y + 5}" font-size="14" font-weight="800" text-anchor="${left ? 'end' : 'start'}" fill="${INK}">${esc(name)}</text></g>`;
    })
    .join('');

  const sub = fill(s.map.subtitle, { countries: countryCount(), places: places.length });
  const subW = textWidth(sub, 13, { mono: true }) + 28;
  const cta = `${s.mapCta}  →`;
  const ctaW = textWidth(cta, 16, { bold: true }) + 40;

  const css = `
.halo{paint-order:stroke;stroke:${WHITE};stroke-width:4px;stroke-linejoin:round}
.lv{animation:lv 1s ease-out both}@keyframes lv{from{opacity:0}to{opacity:1}}
.pin{transform-box:fill-box;transform-origin:center;animation:pin .55s cubic-bezier(.2,.9,.3,1.4) both}
@keyframes pin{from{opacity:0;transform:translateY(-18px) scale(.4)}to{opacity:1;transform:none}}
.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 2.4s ease-out infinite}
@keyframes pulse{from{opacity:.9;transform:scale(.6)}to{opacity:0;transform:scale(2.4)}}
.cta{animation:cta 2.6s ease-in-out infinite}@keyframes cta{0%,60%,100%{transform:none}75%{transform:translateX(5px)}}
.inset{animation:lv 1s ease-out .3s both}
@media (prefers-reduced-motion:reduce){.lv,.pin,.pulse,.cta,.inset{animation:none}}`;

  const body = `
<defs><clipPath id="card"><rect width="${W}" height="${H}" rx="22"/></clipPath></defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${SEA}"/>
${land}
${insets.join('')}
${pins}
</g>
<rect x="${W - subW - 24}" y="24" width="${subW}" height="30" rx="15" fill="${CREAM}" stroke="#E2D7C1"/>
<text class="mono" x="${W - 24 - subW / 2}" y="44" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">${esc(sub)}</text>
<g class="cta"><rect x="${W - ctaW - 24}" y="${H - 66}" width="${ctaW}" height="42" rx="21" fill="${INK}"/><text class="sans" x="${W - 24 - ctaW / 2}" y="${H - 39}" font-size="16" font-weight="800" text-anchor="middle" fill="${WHITE}">${esc(cta)}</text></g>`;

  return svgDoc({ w: W, h: H, title: s.mapTitle, desc: places.map((p) => `${t(p.city, lang)} (${t(p.country, lang)})`).join(', '), css, body });
}

/** GeoJSON for GitHub's built-in map viewer (rendered from a ```geojson block). */
export function placesGeoJson(lang: Lang): string {
  const fc = {
    type: 'FeatureCollection',
    features: places.map((p) => ({
      type: 'Feature',
      properties: {
        title: `${t(p.city, lang)} · ${t(p.country, lang)}`,
        description: t(p.note, lang),
        'marker-color': PALETTE[p.color],
        'marker-size': p.badge ? 'large' : 'medium',
        ...(p.badge === 'born' ? { 'marker-symbol': 'star' } : p.badge === 'now' ? { 'marker-symbol': 'building' } : {}),
      },
      geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
    })),
  };
  return JSON.stringify(fc, null, 1);
}

/** Data for the interactive map page on GitHub Pages. */
export function mapPageData() {
  const langs = Object.keys(strings) as Lang[];
  return {
    profileUrl: `https://github.com/${profile.github}`,
    name: profile.name,
    map: profile.map,
    palette: PALETTE,
    countries: countryCount(),
    places: places.map((p) => ({
      id: p.id,
      lat: p.lat,
      lng: p.lng,
      color: PALETTE[p.color],
      badge: p.badge ?? null,
      city: Object.fromEntries(langs.map((l) => [l, t(p.city, l)])),
      country: Object.fromEntries(langs.map((l) => [l, t(p.country, l)])),
      note: Object.fromEntries(langs.map((l) => [l, t(p.note, l)])),
    })),
    i18n: Object.fromEntries(langs.map((l) => [l, { ...strings[l].map, langName: strings[l].langName }])),
  };
}
