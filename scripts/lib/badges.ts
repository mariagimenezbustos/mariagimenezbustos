import { skills } from '../../content/skills';
import { strings } from '../../content/i18n';
import { PALETTE, type Lang } from '../../content/types';
import { CREAM, INK, WHITE, esc, shade, svgDoc, textWidth, tint, wrap } from './svg';

export const LANG_COLORS: Record<Lang, string> = {
  en: PALETTE.cobalt,
  es: PALETTE.terracotta,
  ca: PALETTE.saffron,
  de: PALETTE.turquoise,
  it: PALETTE.olive,
};

/** A hydraulic floor tile with a language code. The active one gets an ink frame and a slow-turning ring. */
export function langTile(lang: Lang, active: boolean, index: number): string {
  const c = LANG_COLORS[lang];
  const light = tint(c, 0.45);
  const S = 120;
  const css = `
.sheen{animation:sheen 8s ease-in-out infinite;animation-delay:${(index * 0.35).toFixed(2)}s}
@keyframes sheen{0%{transform:translateX(-160px)}18%,100%{transform:translateX(160px)}}
.ring{transform-origin:60px 60px;animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sheen,.ring{animation:none}.sheen{opacity:0}}`;
  const q = 34;
  const body = `
<defs><clipPath id="c"><rect x="4" y="4" width="${S - 8}" height="${S - 8}" rx="14"/></clipPath>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
${active ? `<rect x="0" y="0" width="${S}" height="${S}" rx="18" fill="${INK}"/>` : ''}
<g clip-path="url(#c)">
<rect x="4" y="4" width="${S - 8}" height="${S - 8}" fill="${c}"/>
<circle cx="4" cy="4" r="${q}" fill="${light}"/><circle cx="${S - 4}" cy="4" r="${q}" fill="${light}"/>
<circle cx="4" cy="${S - 4}" r="${q}" fill="${light}"/><circle cx="${S - 4}" cy="${S - 4}" r="${q}" fill="${light}"/>
<circle cx="4" cy="4" r="${q - 12}" fill="${c}"/><circle cx="${S - 4}" cy="4" r="${q - 12}" fill="${c}"/>
<circle cx="4" cy="${S - 4}" r="${q - 12}" fill="${c}"/><circle cx="${S - 4}" cy="${S - 4}" r="${q - 12}" fill="${c}"/>
<rect class="sheen" x="-40" y="-20" width="50" height="${S + 40}" fill="url(#sh)" transform="rotate(20 60 60)"/>
</g>
${active ? `<circle class="ring" cx="60" cy="60" r="35" fill="none" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 6"/>` : ''}
<rect x="35" y="35" width="50" height="50" rx="8" fill="${CREAM}" transform="rotate(45 60 60)"/>
<text class="sans" x="60" y="69" font-size="25" font-weight="800" text-anchor="middle" fill="${INK}">${lang.toUpperCase()}</text>`;
  return svgDoc({ w: S, h: S, title: strings[lang].langName, css, body });
}

export type DoorKind = 'recruiter' | 'developer' | 'client';
export const DOOR_COLORS: Record<DoorKind, string> = {
  recruiter: PALETTE.cobalt,
  developer: PALETTE.plum,
  client: PALETTE.terracotta,
};

const ICONS: Record<DoorKind, string> = {
  // person + CV page
  recruiter: `<rect x="-17" y="-20" width="26" height="34" rx="3" fill="#fff" opacity=".9"/><rect x="-12" y="-12" width="16" height="3" rx="1.5" fill="currentColor"/><rect x="-12" y="-5" width="12" height="3" rx="1.5" fill="currentColor"/><rect x="-12" y="2" width="14" height="3" rx="1.5" fill="currentColor"/><circle cx="13" cy="4" r="7" fill="#fff"/><path d="M1 22a12 10 0 0 1 24 0z" fill="#fff"/>`,
  // code brackets
  developer: `<text x="0" y="9" font-size="28" font-weight="800" text-anchor="middle" fill="#fff" font-family="ui-monospace,Menlo,Consolas,monospace">&lt;/&gt;</text>`,
  // briefcase
  client: `<rect x="-20" y="-8" width="40" height="28" rx="5" fill="#fff"/><path d="M-8 -8v-6a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6" fill="none" stroke="#fff" stroke-width="4"/><rect x="-20" y="2" width="40" height="3" fill="currentColor" opacity=".35"/>`,
};

/** A door: arch with a mini mosaic and an icon, title and subtitle, and a nudging arrow. */
export function door(kind: DoorKind, lang: Lang, index: number): string {
  const c = DOOR_COLORS[kind];
  const W = 330;
  const H = 160;
  const { title, sub } = strings[lang].doors[kind];
  const subLines = wrap(sub, 150, 14);
  const titleSize = textWidth(title, 23, { bold: true }) > 160 ? 19 : 23;
  const css = `
.arrow{animation:nudge 2.4s ease-in-out infinite;animation-delay:${(index * 0.4).toFixed(1)}s}
@keyframes nudge{0%,60%,100%{transform:translateX(0)}75%{transform:translateX(6px)}}
.icon{animation:bob 3.2s ease-in-out infinite;animation-delay:${(index * 0.5).toFixed(1)}s}
@keyframes bob{0%,100%{transform:translate(70px,92px)}50%{transform:translate(70px,87px)}}
@media (prefers-reduced-motion:reduce){.arrow,.icon{animation:none}}`;
  // arch shape: x 24..116, y 18..140
  const arch = 'M24 146V66a46 46 0 0 1 92 0v80z';
  const shardColors = [tint(c, 0.25), shade(c, 0.25), tint(c, 0.5), shade(c, 0.12)];
  const shards: string[] = [];
  let k = 0;
  for (let y = 18; y < 146; y += 15) {
    for (let x = 26; x < 116; x += 15) {
      const jx = ((k * 37) % 7) - 3;
      const jy = ((k * 53) % 7) - 3;
      shards.push(`<rect x="${x + jx}" y="${y + jy}" width="12" height="12" rx="3" fill="${shardColors[k % 4]}" transform="rotate(${(k * 29) % 40 - 20} ${x + 6} ${y + 6})"/>`);
      k++;
    }
  }
  const subSvg = subLines
    .map((l, i) => `<text class="sans" x="134" y="${(subLines.length > 2 ? 82 : 90) + i * 18}" font-size="14" fill="#fff" opacity=".92">${esc(l)}</text>`)
    .join('');
  const body = `
<defs><clipPath id="a"><path d="${arch}"/></clipPath></defs>
<rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="${c}"/>
<rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="none" stroke="${shade(c, 0.2)}" stroke-width="2"/>
<path d="${arch}" fill="${shade(c, 0.35)}"/>
<g clip-path="url(#a)" opacity=".55">${shards.join('')}</g>
<path d="${arch}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.5"/>
<g class="icon" style="color:${c}" transform="translate(70 92)">${ICONS[kind]}</g>
<text class="sans" x="134" y="${subLines.length > 2 ? 56 : 62}" font-size="${titleSize}" font-weight="800" fill="#fff">${esc(title)}</text>
${subSvg}
<g class="arrow"><circle cx="302" cy="134" r="15" fill="#fff"/><path d="M295 134h13m-5-5 5 5-5 5" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return svgDoc({ w: W, h: H, title: `${title}: ${sub}`, css, body });
}

/** The skills drawer: one row of chips per group, popping in like tiles being laid. */
export function skillsSvg(lang: Lang): string {
  const W = 1000;
  const labelW = 150;
  const size = 15;
  const rows: string[] = [];
  let y = 24;
  let n = 0;
  for (const g of skills) {
    const c = PALETTE[g.color];
    const label = strings[lang].skillGroups[g.group];
    let x = labelW + 20;
    let lineY = y;
    const chips: string[] = [];
    for (const item of g.items) {
      const w = textWidth(item, size) + 30;
      if (x + w > W - 16) {
        x = labelW + 20;
        lineY += 44;
      }
      const delay = (0.15 + n * 0.045).toFixed(2);
      chips.push(`<g class="chip" style="animation-delay:${delay}s"><rect x="${x}" y="${lineY}" width="${w}" height="34" rx="9" fill="${tint(c, 0.85)}" stroke="${tint(c, 0.55)}"/><text class="sans" x="${x + w / 2}" y="${lineY + 22}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${shade(c, 0.25)}">${esc(item)}</text></g>`);
      x += w + 10;
      n++;
    }
    rows.push(`<g><rect x="16" y="${y}" width="${labelW - 10}" height="34" rx="9" fill="${c}"/><text class="sans" x="${16 + (labelW - 10) / 2}" y="${y + 22.5}" font-size="15" font-weight="800" text-anchor="middle" fill="#fff">${esc(label)}</text></g>${chips.join('')}`);
    y = lineY + 56;
  }
  const H = y - 8;
  const css = `
.chip{transform-box:fill-box;transform-origin:center;animation:pop .45s cubic-bezier(.2,.9,.3,1.3) both}
@keyframes pop{from{opacity:0;transform:scale(.5) rotate(-6deg)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.chip{animation:none}}`;
  const body = `<rect x="0" y="0" width="${W}" height="${H}" rx="20" fill="${CREAM}" stroke="#E2D7C1"/>${rows.join('\n')}`;
  return svgDoc({ w: W, h: H, title: 'Skills', css, body });
}
