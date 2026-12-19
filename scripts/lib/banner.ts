import { Delaunay } from 'd3-delaunay';
import { profile } from '../../content/profile';
import { PALETTE, type Lang } from '../../content/types';
import { CREAM, GROUT, INK, MUTED, WHITE, esc, r1, rng, svgDoc, t, tint, wrap } from './svg';

const W = 1000;
const H = 340;

/** Trencadís mosaic banner: shards land around a name plaque, a few keep glinting. */
export function banner(lang: Lang): string {
  const rand = rng(20260619);
  const role = t(profile.role, lang);
  const tagline = t(profile.tagline, lang);

  // plaque geometry
  const pw = 620;
  const taglineLines = wrap(tagline, pw - 80, 17);
  const ph = 150 + taglineLines.length * 24;
  const px = (W - pw) / 2;
  const py = (H - ph) / 2;
  const cx = W / 2;
  const cy = H / 2;

  // jittered grid → voronoi shards
  const step = 34;
  const pts: [number, number][] = [];
  for (let y = -step / 2; y < H + step; y += step * 0.86) {
    for (let x = -step / 2; x < W + step; x += step) {
      pts.push([x + (rand() - 0.5) * step * 0.9, y + (rand() - 0.5) * step * 0.9]);
    }
  }
  const vor = Delaunay.from(pts).voronoi([4, 4, W - 4, H - 4]);

  const whites = [WHITE, '#F6F1E6', '#EEF3F7'];
  const colors = Object.values(PALETTE);
  const pick = () => {
    const r = rand();
    if (r < 0.2) return whites[Math.floor(rand() * whites.length)];
    const c = colors[Math.floor(rand() * colors.length)];
    return r < 0.35 ? tint(c, 0.35) : c;
  };

  const margin = 14;
  const shards: string[] = [];
  const glints: string[] = [];
  for (let i = 0; i < pts.length; i++) {
    const poly = vor.cellPolygon(i);
    if (!poly) continue;
    const ring = poly.slice(0, -1);
    const gx = ring.reduce((s, p) => s + p[0], 0) / ring.length;
    const gy = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    if (gx > px - margin && gx < px + pw + margin && gy > py - margin && gy < py + ph + margin) continue;
    const k = 0.8 + rand() * 0.08;
    const d = ring.map(([x, y]) => `${r1(gx + (x - gx) * k)},${r1(gy + (y - gy) * k)}`).join(' ');
    const dist = Math.hypot(gx - cx, (gy - cy) * 2.2);
    const delay = (0.25 + dist / 900 + rand() * 0.18).toFixed(2);
    const dir = Math.floor(((Math.atan2(gy - cy, gx - cx) + Math.PI) / (2 * Math.PI)) * 8) % 8;
    shards.push(`<polygon class="s d${dir}" style="animation-delay:${delay}s" points="${d}" fill="${pick()}"/>`);
    if (rand() < 0.11) {
      const gd = (2.5 + rand() * 7).toFixed(2);
      glints.push(`<polygon class="g" style="animation-delay:${gd}s" points="${d}"/>`);
    }
  }

  const dirs = Array.from({ length: 8 }, (_, i) => {
    const a = (i + 0.5) * (Math.PI / 4) - Math.PI;
    const dx = Math.round(Math.cos(a) * 70);
    const dy = Math.round(Math.sin(a) * 40);
    const rot = (i % 2 ? 1 : -1) * 35;
    return `@keyframes in${i}{0%{opacity:0;transform:translate(${dx}px,${dy}px) rotate(${rot}deg) scale(.6)}70%{opacity:1}100%{opacity:1;transform:none}}.d${i}{animation-name:in${i}}`;
  }).join('');

  const css = `
.s{transform-box:fill-box;transform-origin:center;animation-duration:.8s;animation-timing-function:cubic-bezier(.2,.9,.3,1.15);animation-fill-mode:both}
${dirs}
.g{fill:#fff;opacity:0;animation:glint 9s ease-in-out infinite}
@keyframes glint{0%,92%,100%{opacity:0}95%{opacity:.6}}
.plaque{animation:plaque .6s ease-out .05s both}
@keyframes plaque{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.dot{animation:dot 4s ease-in-out infinite}
@keyframes dot{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){.s,.g,.plaque,.dot{animation:none}}
`;

  const tl = taglineLines
    .map((line, i) => `<tspan x="${cx}" dy="${i === 0 ? 0 : 24}">${esc(line)}</tspan>`)
    .join('');
  const dotColors = [PALETTE.terracotta, PALETTE.saffron, PALETTE.cobalt, PALETTE.turquoise, PALETTE.olive];
  const dots = dotColors
    .map((c, i) => `<g class="dot" style="animation-delay:${i * 0.25}s"><rect x="${cx - 52 + i * 22}" y="${py + ph - 36}" width="12" height="12" rx="3" fill="${c}" transform="rotate(45 ${cx - 46 + i * 22} ${py + ph - 30})"/></g>`)
    .join('');

  const body = `
<defs><clipPath id="card"><rect x="0" y="0" width="${W}" height="${H}" rx="22"/></clipPath></defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${GROUT}"/>
${shards.join('\n')}
${glints.join('\n')}
</g>
<g class="plaque">
<rect x="${px + 4}" y="${py + 6}" width="${pw}" height="${ph}" rx="18" fill="${INK}" opacity=".12"/>
<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="18" fill="${CREAM}" stroke="#E2D7C1"/>
<text class="mono" x="${cx}" y="${py + 40}" font-size="12.5" font-weight="700" letter-spacing="2.2" text-anchor="middle" fill="${PALETTE.terracotta}">${esc(role.toUpperCase())}</text>
<text class="sans" x="${cx}" y="${py + 90}" font-size="44" font-weight="800" letter-spacing="-1" text-anchor="middle" fill="${INK}">${esc(profile.name)}</text>
<text class="sans" x="${cx}" y="${py + 124}" font-size="17" text-anchor="middle" fill="${MUTED}">${tl}</text>
${dots}
</g>`;

  return svgDoc({
    w: W,
    h: H,
    title: `${profile.name}: ${role}`,
    desc: tagline,
    css,
    body,
  });
}
