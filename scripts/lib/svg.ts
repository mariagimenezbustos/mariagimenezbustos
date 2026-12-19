import type { Lang, Localized } from '../../content/types';

export const INK = '#1D2433';
export const MUTED = '#5B6274';
export const CREAM = '#FBF7EE';
export const GROUT = '#EDE4D2';
export const WHITE = '#FFFFFF';

export const SANS = `system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;
export const MONO = `ui-monospace,SFMono-Regular,Menlo,Consolas,'DejaVu Sans Mono',monospace`;

export const BASE_CSS = `.sans{font-family:${SANS}}.mono{font-family:${MONO}}`;

/** Pick the text for a language, falling back to English. */
export function t(text: Localized, lang: Lang): string {
  if (typeof text === 'string') return text;
  return text[lang] ?? text.en;
}

/** Small deterministic random generator, so every build produces the same SVGs. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function mix(hex: string, target: number, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (target - c) * amount));
  return '#' + ch.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase();
}
export const tint = (hex: string, amount: number) => mix(hex, 255, amount);
export const shade = (hex: string, amount: number) => mix(hex, 0, amount);

/** Rough text width for layout. Good enough for wrapping and centring with system fonts. */
export function textWidth(s: string, size: number, opts: { bold?: boolean; mono?: boolean } = {}): number {
  if (opts.mono) return s.length * size * 0.6;
  let w = 0;
  for (const ch of s) {
    if ('il.,:;|!\''.includes(ch)) w += 0.28;
    else if ('fjrt()[] '.includes(ch)) w += 0.34;
    else if ('mwMW@'.includes(ch)) w += 0.86;
    else if (ch >= 'A' && ch <= 'Z') w += 0.66;
    else w += 0.54;
  }
  return w * size * (opts.bold ? 1.06 : 1);
}

export function wrap(text: string, maxWidth: number, size: number, opts: { bold?: boolean; mono?: boolean } = {}): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (textWidth(next, size, opts) > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export function svgDoc(o: { w: number; h: number; title: string; desc?: string; css?: string; body: string }): string {
  const desc = o.desc ? `<desc id="d">${esc(o.desc)}</desc>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.w}" height="${o.h}" viewBox="0 0 ${o.w} ${o.h}" role="img" aria-labelledby="t${o.desc ? ' d' : ''}">
<title id="t">${esc(o.title)}</title>${desc}
<style>${BASE_CSS}${o.css ?? ''}</style>
${o.body}
</svg>
`;
}

export const r1 = (n: number) => Math.round(n * 10) / 10;
