import { PALETTE, type Lang, type Project } from '../../content/types';
import { motif, STAGE_H, STAGE_W } from './motifs';
import { CREAM, INK, MUTED, esc, shade, svgDoc, t, textWidth, tint, wrap } from './svg';

const W = 440;
const H = 470;

/** A hydraulic-tile card: patterned border, animated stage, and the project's name. */
export function projectTile(p: Project, lang: Lang, index: number): string {
  const c = PALETTE[p.color];
  const light = tint(c, 0.4);
  const m = motif(p, c);
  const title = t(p.title, lang);
  const titleLines = wrap(title, 360, 25, { bold: true }).slice(0, 2);
  const client = t(p.client, lang).toUpperCase();
  const role = t(p.role, lang);
  const titleY = 316;
  const roleY = titleY + titleLines.length * 30 + 2;

  const q = 46;
  const corners = [
    [0, 0],
    [W, 0],
    [0, H],
    [W, H],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${light}"/><circle cx="${x}" cy="${y}" r="${q - 16}" fill="${c}"/>`)
    .join('');

  // first stack items as small chips, as many as fit
  let cx = 38;
  const chips: string[] = [];
  for (const s of p.stack) {
    const w = textWidth(s, 12, { mono: true }) + 18;
    if (cx + w > 360) break;
    chips.push(`<rect x="${cx}" y="410" width="${w}" height="24" rx="7" fill="${tint(c, 0.85)}"/><text class="mono" x="${cx + w / 2}" y="426" font-size="12" text-anchor="middle" fill="${shade(c, 0.35)}">${esc(s)}</text>`);
    cx += w + 6;
  }

  const css = `
${m.css}
.go{animation:go 2.6s ease-in-out infinite;animation-delay:${(index * 0.3).toFixed(1)}s}
@keyframes go{0%,60%,100%{transform:translateX(0)}75%{transform:translateX(5px)}}
.enter{animation:enter .7s cubic-bezier(.2,.9,.3,1.1) both;animation-delay:${(index * 0.12).toFixed(2)}s}
@keyframes enter{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

  const body = `
<defs><clipPath id="tile"><rect width="${W}" height="${H}" rx="26"/></clipPath><clipPath id="stage"><rect width="${STAGE_W}" height="${STAGE_H}" rx="14"/></clipPath></defs>
<g class="enter">
<g clip-path="url(#tile)"><rect width="${W}" height="${H}" fill="${c}"/>${corners}</g>
<rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="18" fill="${CREAM}"/>
<g transform="translate(28 28)"><g clip-path="url(#stage)"><rect width="${STAGE_W}" height="${STAGE_H}" fill="${tint(c, 0.9)}"/>${m.body}</g></g>
<text class="mono" x="38" y="290" font-size="12" font-weight="700" letter-spacing="1.8" fill="${c}">${esc(client)}</text>
${titleLines.map((l, i) => `<text class="sans" x="38" y="${titleY + i * 30}" font-size="25" font-weight="800" letter-spacing="-.3" fill="${INK}">${esc(l)}</text>`).join('')}
<text class="sans" x="38" y="${roleY}" font-size="15" fill="${MUTED}">${esc(role)}</text>
${chips.join('')}
<g class="go"><circle cx="392" cy="422" r="20" fill="${c}"/><path d="M383 422h17m-6-6 6 6-6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>`;
  return svgDoc({ w: W, h: H, title: `${title} · ${t(p.client, lang)}`, desc: role, css, body });
}
