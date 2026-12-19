import { readFileSync } from 'node:fs';
import type { Project } from '../../content/types';
import { INK, MUTED, WHITE, esc, shade, textWidth, tint } from './svg';

/** Every motif draws on a 384×230 stage and loops forever. */
export const STAGE_W = 384;
export const STAGE_H = 230;

type Motif = { body: string; css: string };

const pop = (name: string, from: number, to = 92) =>
  `@keyframes ${name}{0%,${from}%{opacity:0;transform:scale(.4)}${from + 3}%{opacity:1;transform:scale(1.12)}${from + 5}%,${to}%{opacity:1;transform:scale(1)}${to + 4}%,100%{opacity:0;transform:scale(1)}}`;
const fadeIn = (name: string, from: number, to = 92) =>
  `@keyframes ${name}{0%,${from}%{opacity:0}${from + 3}%,${to}%{opacity:1}${to + 4}%,100%{opacity:0}}`;
const POP = `transform-box:fill-box;transform-origin:center;`;

/** Chat card collects two approvals, then a locked Excel file travels to three destinations. */
function approval(c: string): Motif {
  const T = '7s';
  const xl = '#1D6F42';
  const body = `
<rect x="14" y="16" width="206" height="198" rx="12" fill="${WHITE}" stroke="${tint(c, 0.7)}"/>
<rect x="14" y="16" width="206" height="28" rx="12" fill="${tint(c, 0.75)}"/><rect x="14" y="32" width="206" height="12" fill="${tint(c, 0.75)}"/>
<circle cx="30" cy="30" r="4" fill="${c}"/><circle cx="43" cy="30" r="4" fill="${tint(c, 0.4)}"/><rect x="58" y="26" width="60" height="8" rx="4" fill="${tint(c, 0.4)}"/>
<circle cx="34" cy="64" r="10" fill="${c}"/><rect x="50" y="56" width="120" height="16" rx="8" fill="${tint(c, 0.85)}"/>
<rect x="30" y="84" width="174" height="118" rx="10" fill="${WHITE}" stroke="${tint(c, 0.6)}" stroke-width="1.5"/>
<rect x="42" y="96" width="96" height="8" rx="4" fill="${INK}" opacity=".75"/>
<circle cx="52" cy="126" r="9" fill="${tint(c, 0.5)}"/><rect x="68" y="122" width="72" height="8" rx="4" fill="${tint(INK, 0.75)}"/>
<circle cx="52" cy="152" r="9" fill="${tint(c, 0.3)}"/><rect x="68" y="148" width="60" height="8" rx="4" fill="${tint(INK, 0.75)}"/>
<circle cx="184" cy="126" r="9" fill="none" stroke="${tint(INK, 0.7)}" stroke-width="2"/>
<circle cx="184" cy="152" r="9" fill="none" stroke="${tint(INK, 0.7)}" stroke-width="2"/>
<g class="m-c1"><circle cx="184" cy="126" r="9" fill="#2E9E5B"/><path d="M179.5 126l3 3 6-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
<g class="m-c2"><circle cx="184" cy="152" r="9" fill="#2E9E5B"/><path d="M179.5 152l3 3 6-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
<rect x="42" y="172" width="150" height="20" rx="6" fill="${tint(c, 0.8)}"/>
<rect class="m-btn" x="42" y="172" width="150" height="20" rx="6" fill="${c}"/>
<text class="sans m-btn" x="117" y="186" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">4 eyes ✓</text>
<g class="m-file">
<rect x="244" y="86" width="48" height="58" rx="6" fill="${xl}"/>
<path d="M252 100h32M252 112h32M252 124h32M264 94v42M276 94v42" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
</g>
<g class="m-lock"><rect x="262" y="128" width="26" height="20" rx="4" fill="${INK}"/><path d="M268 128v-6a7 7 0 0 1 14 0v6" stroke="${INK}" stroke-width="3.5" fill="none"/><circle cx="275" cy="138" r="2.6" fill="#fff"/></g>
${[44, 115, 186]
  .map(
    (y, i) => `<g><rect x="334" y="${y - 20}" width="40" height="40" rx="9" fill="${WHITE}" stroke="${tint(c, 0.6)}"/>
<rect class="m-hit${i}" x="334" y="${y - 20}" width="40" height="40" rx="9" fill="${tint(c, 0.75)}"/>
${['<path d="M343 ' + (y - 8) + 'h22v16h-22z M343 ' + (y - 8) + 'l11 9 11-9" stroke="' + c + '" stroke-width="2.2" fill="none" stroke-linejoin="round"/>',
  '<path d="M342 ' + (y - 6) + 'h9l3 4h12v12h-24z" fill="' + c + '"/>',
  '<text x="354" y="' + (y + 5) + '" font-size="11" font-weight="800" text-anchor="middle" fill="' + c + '" class="mono">SFTP</text>'][i]}
<circle class="m-p${i}" cx="292" cy="115" r="5" fill="${c}"/></g>`,
  )
  .join('')}`;
  const css = `
.m-c1{${POP}animation:c1 ${T} infinite}.m-c2{${POP}animation:c2 ${T} infinite}
${pop('c1', 12)}${pop('c2', 24)}
.m-btn{animation:btn ${T} infinite}${fadeIn('btn', 30)}
.m-file{animation:file ${T} infinite}
@keyframes file{0%,36%{opacity:0;transform:translateX(-70px)}44%,92%{opacity:1;transform:none}96%,100%{opacity:0}}
.m-lock{animation:lock ${T} infinite}
@keyframes lock{0%,46%{opacity:0;transform:translateY(-34px)}52%{opacity:1;transform:translateY(3px)}55%,92%{opacity:1;transform:none}96%,100%{opacity:0}}
${[-71, 0, 71]
  .map(
    (dy, i) => `.m-p${i}{animation:p${i} ${T} infinite}@keyframes p${i}{0%,${58 + i * 3}%{opacity:0;transform:none}${60 + i * 3}%{opacity:1}${70 + i * 3}%{opacity:1;transform:translate(62px,${dy}px)}${72 + i * 3}%,100%{opacity:0;transform:translate(62px,${dy}px)}}
.m-hit${i}{animation:h${i} ${T} infinite}${fadeIn(`h${i}`, 70 + i * 3)}`,
  )
  .join('')}`;
  return { body, css };
}

/** A PDF timesheet is scanned; hours fly into an invoice; a corrected v2 supersedes v1. */
function scan(c: string): Motif {
  const T = '7s';
  const rows = [52, 80, 108, 136, 164];
  const hours = ['8h', '7.5h', '8h', '6h', '8h'];
  const page = (x: number, y: number) => `
<path d="M${x} ${y}h104l22 22v164h-126z" fill="${WHITE}" stroke="${tint(INK, 0.8)}"/>
<path d="M${x + 104} ${y}v22h22" fill="${tint(INK, 0.9)}" stroke="${tint(INK, 0.8)}"/>`;
  const body = `
${page(22, 14)}
<rect x="32" y="24" width="30" height="14" rx="3" fill="#D93B30"/><text class="mono" x="47" y="35" font-size="9" font-weight="800" text-anchor="middle" fill="#fff">PDF</text>
${rows.map((y, i) => `<rect x="34" y="${y}" width="${54 - (i % 2) * 14}" height="7" rx="3.5" fill="${tint(INK, 0.78)}"/><text class="mono" x="136" y="${y + 7}" font-size="11" font-weight="700" text-anchor="end" fill="${MUTED}">${hours[i]}</text>`).join('')}
<rect class="m-beam" x="26" y="44" width="122" height="20" rx="4" fill="${c}" opacity=".28"/>
<rect class="m-beamline" x="26" y="53" width="122" height="2.5" fill="${c}"/>
<g class="m-v2">${page(34, 26)}
<rect x="44" y="36" width="24" height="14" rx="3" fill="${c}"/><text class="mono" x="56" y="47" font-size="9" font-weight="800" text-anchor="middle" fill="#fff">v2</text>
${rows.map((y, i) => `<rect x="46" y="${y + 12}" width="${54 - (i % 2) * 14}" height="7" rx="3.5" fill="${tint(INK, 0.78)}"/><text class="mono" x="148" y="${y + 19}" font-size="11" font-weight="700" text-anchor="end" fill="${MUTED}">${i === 3 ? '7h' : hours[i]}</text>`).join('')}
</g>
<rect x="212" y="14" width="158" height="202" rx="10" fill="${WHITE}" stroke="${tint(c, 0.5)}"/>
<rect x="212" y="14" width="158" height="30" rx="10" fill="${c}"/><rect x="212" y="34" width="158" height="10" fill="${c}"/>
<text class="sans" x="226" y="34" font-size="13" font-weight="800" fill="#fff">INVOICE</text>
${rows.map((y, i) => `<rect x="226" y="${y + 4}" width="62" height="7" rx="3.5" fill="${tint(INK, 0.85)}"/><g class="m-h${i}"><rect x="306" y="${y - 3}" width="50" height="20" rx="6" fill="${tint(c, 0.75)}"/><text class="mono" x="331" y="${y + 11}" font-size="11" font-weight="800" text-anchor="middle" fill="${shade(c, 0.45)}">${hours[i]}</text></g>`).join('')}
<g class="m-fix"><rect x="306" y="133" width="50" height="20" rx="6" fill="${c}"/><text class="mono" x="331" y="147" font-size="11" font-weight="800" text-anchor="middle" fill="#fff">7h</text></g>
<line x1="226" y1="186" x2="356" y2="186" stroke="${tint(INK, 0.8)}"/>
<g class="m-total"><text class="sans" x="226" y="205" font-size="12" font-weight="800" fill="${INK}">Σ</text><text class="mono" x="356" y="205" font-size="12" font-weight="800" text-anchor="end" fill="${INK}">37.5h</text></g>
<g class="m-total2"><rect x="292" y="192" width="66" height="18" fill="${WHITE}"/><text class="mono" x="356" y="205" font-size="12" font-weight="800" text-anchor="end" fill="${c}">36.5h</text></g>`;
  const css = `
.m-beam,.m-beamline{animation:beam ${T} infinite}
@keyframes beam{0%,4%{opacity:0;transform:translateY(0)}6%{opacity:1}44%{opacity:1;transform:translateY(124px)}48%,100%{opacity:0;transform:translateY(124px)}}
${rows.map((_, i) => `.m-h${i}{animation:h${i} ${T} infinite}@keyframes h${i}{0%,${8 + i * 8}%{opacity:0;transform:translateX(-180px)}${14 + i * 8}%,92%{opacity:1;transform:none}96%,100%{opacity:0}}`).join('')}
.m-total{animation:tot ${T} infinite}${fadeIn('tot', 52)}
.m-v2{animation:v2 ${T} infinite}
@keyframes v2{0%,60%{opacity:0;transform:translate(30px,-20px)}66%,92%{opacity:1;transform:none}96%,100%{opacity:0}}
.m-fix{${POP}animation:fix ${T} infinite}${pop('fix', 70)}
.m-total2{animation:tot2 ${T} infinite}${fadeIn('tot2', 76)}`;
  return { body, css };
}

/** Packets travel from a robot cell to a platform; one fails and retries; a duplicate is ignored. */
function delivery(c: string): Motif {
  const T = '8s';
  const y = 112;
  const body = `
<rect x="10" y="52" width="104" height="124" rx="14" fill="${WHITE}" stroke="${tint(c, 0.55)}"/>
<rect x="40" y="148" width="44" height="12" rx="3" fill="${INK}"/>
<g class="m-arm" style="transform-origin:62px 146px"><rect x="57" y="96" width="10" height="52" rx="5" fill="${c}"/>
<g class="m-fore" style="transform-origin:62px 100px"><rect x="58" y="96" width="44" height="9" rx="4.5" fill="${shade(c, 0.2)}"/><path d="M100 92v6M100 104v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
<circle cx="62" cy="100" r="6" fill="${INK}"/></g>
<circle cx="62" cy="146" r="7" fill="${INK}"/>
<path d="M118 ${y}H266" stroke="${tint(INK, 0.75)}" stroke-width="2" stroke-dasharray="4 5"/>
<rect x="270" y="40" width="104" height="150" rx="14" fill="${WHITE}" stroke="${tint(c, 0.55)}"/>
<rect x="282" y="52" width="50" height="7" rx="3.5" fill="${tint(INK, 0.75)}"/>
<text class="mono" x="282" y="80" font-size="9" font-weight="700" fill="${MUTED}">SESSIONS</text>
${['12', '13', '14'].map((n, i) => `<text class="sans m-n${i}" x="282" y="112" font-size="28" font-weight="800" fill="${INK}">${n}</text>`).join('')}
${[0, 1, 2, 3, 4].map((i) => `<rect x="${284 + i * 16}" y="${176 - [26, 40, 32, 50, 44][i]}" width="11" height="${[26, 40, 32, 50, 44][i]}" rx="3" fill="${i === 4 ? c : tint(c, 0.55)}"/>`).join('')}
<rect class="m-pa" x="112" y="${y - 7}" width="14" height="14" rx="3" fill="${c}"/>
<g class="m-pb"><rect x="112" y="${y - 7}" width="14" height="14" rx="3" fill="${c}"/><rect class="m-pbred" x="112" y="${y - 7}" width="14" height="14" rx="3" fill="#D93B30"/></g>
<g class="m-retry"><path d="M156 84a11 11 0 1 1-3.2-7.8" fill="none" stroke="${shade(c, 0.1)}" stroke-width="2.6" stroke-linecap="round"/><path d="M147.5 74.5l6 1.8-1.4 6" fill="none" stroke="${shade(c, 0.1)}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text class="mono" x="162" y="88" font-size="10" font-weight="700" fill="${shade(c, 0.2)}">retry</text></g>
<rect class="m-pc" x="112" y="${y - 7}" width="14" height="14" rx="3" fill="${c}"/>
<rect class="m-pd" x="112" y="${y - 7}" width="14" height="14" rx="3" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 2"/>
<g class="m-dup"><rect x="168" y="128" width="96" height="22" rx="11" fill="${tint(c, 0.8)}"/><text class="mono" x="216" y="143" font-size="9.5" font-weight="700" text-anchor="middle" fill="${shade(c, 0.4)}">counted once ✓</text></g>`;
  const travel = (name: string, a: number, b: number) =>
    `@keyframes ${name}{0%,${a}%{opacity:0;transform:none}${a + 1}%{opacity:1}${b}%{opacity:1;transform:translateX(150px)}${b + 2}%,100%{opacity:0;transform:translateX(150px)}}`;
  const css = `
.m-arm{animation:arm ${T} ease-in-out infinite}@keyframes arm{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}
.m-fore{animation:fore 4s ease-in-out infinite}@keyframes fore{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(16deg)}}
.m-pa{animation:pa ${T} infinite}${travel('pa', 4, 20)}
.m-n0{animation:n0 ${T} infinite}@keyframes n0{0%,20%{opacity:1}21%,99%{opacity:0}100%{opacity:1}}
.m-n1{animation:n1 ${T} infinite}@keyframes n1{0%,20%{opacity:0}21%,62%{opacity:1}63%,100%{opacity:0}}
.m-n2{animation:n2 ${T} infinite}@keyframes n2{0%,62%{opacity:0}63%,97%{opacity:1}99%,100%{opacity:0}}
.m-pb{animation:pb ${T} infinite}@keyframes pb{0%,26%{opacity:0;transform:none}27%{opacity:1}36%{opacity:1;transform:translateX(70px)}42%,100%{opacity:0;transform:translateX(70px) translateY(14px)}}
.m-pbred{animation:pbred ${T} infinite}@keyframes pbred{0%,35%{opacity:0}36%,100%{opacity:1}}
.m-retry{animation:retry ${T} infinite}${fadeIn('retry', 40, 52)}
.m-pc{animation:pc ${T} infinite}${travel('pc', 48, 62)}
.m-pd{animation:pd ${T} infinite}${travel('pd', 68, 80)}
.m-dup{${POP}animation:dup ${T} infinite}${pop('dup', 80)}`;
  return { body, css };
}

/** Org chart lights up from Entra ID, syncs, and a vacation (with a half day) lands in the calendar. */
function sync(c: string): Motif {
  const T = '6.5s';
  const nodes: [number, number][] = [[80, 46], [44, 106], [116, 106], [24, 166], [66, 166], [116, 166]];
  const links: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
  const calX = 236;
  const body = `
<rect x="8" y="14" width="144" height="200" rx="14" fill="${WHITE}" stroke="${tint(c, 0.55)}"/>
${links.map(([a, b]) => `<path d="M${nodes[a][0]} ${nodes[a][1]}V${(nodes[a][1] + nodes[b][1]) / 2}H${nodes[b][0]}V${nodes[b][1]}" fill="none" stroke="${tint(INK, 0.75)}" stroke-width="2"/>`).join('')}
${nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${tint(c, 0.8)}"/><circle class="m-n${i}" cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x}" cy="${y - 3}" r="4" fill="#fff"/><path d="M${x - 7} ${y + 8}a7 6 0 0 1 14 0" fill="#fff"/>`).join('')}
<g class="m-spin" style="transform-origin:192px 112px"><path d="M178 106a15 15 0 0 1 27-4" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M206 94v9h-9" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M206 118a15 15 0 0 1-27 4" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M178 130v-9h9" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
<rect x="${calX}" y="22" width="140" height="186" rx="12" fill="${WHITE}" stroke="${tint(c, 0.55)}"/>
<rect x="${calX}" y="22" width="140" height="30" rx="12" fill="${c}"/><rect x="${calX}" y="42" width="140" height="10" fill="${c}"/>
<rect x="${calX + 14}" y="33" width="50" height="8" rx="4" fill="#fff" opacity=".85"/>
${Array.from({ length: 20 }, (_, i) => `<rect x="${calX + 12 + (i % 5) * 24}" y="${62 + Math.floor(i / 5) * 28}" width="20" height="22" rx="4" fill="${tint(INK, 0.92)}"/>`).join('')}
<g class="m-vac"><rect x="${calX + 36}" y="90" width="44" height="22" rx="4" fill="${c}"/><rect x="${calX + 84}" y="90" width="10" height="22" rx="3" fill="${c}"/><rect x="${calX + 94}" y="90" width="10" height="22" rx="3" fill="${tint(c, 0.6)}"/></g>
<g class="m-ooo"><rect x="${calX + 18}" y="152" width="104" height="44" rx="10" fill="${tint(c, 0.85)}" stroke="${tint(c, 0.4)}"/><path d="M${calX + 28} 164h22v16h-22zM${calX + 28} 164l11 9 11-9" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"/><text class="mono" x="${calX + 58}" y="171" font-size="9" font-weight="800" fill="${shade(c, 0.35)}">OUT OF</text><text class="mono" x="${calX + 58}" y="183" font-size="9" font-weight="800" fill="${shade(c, 0.35)}">OFFICE ½</text></g>
<circle class="m-dot" cx="152" cy="112" r="5" fill="${c}"/>`;
  const css = `
${nodes.map((_, i) => `.m-n${i}{animation:n${i} ${T} infinite}${fadeIn(`n${i}`, 4 + i * 4)}`).join('')}
.m-spin{animation:spin 2.2s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.m-dot{animation:dot ${T} infinite}@keyframes dot{0%,32%{opacity:0;transform:none}34%{opacity:1}44%{opacity:1;transform:translateX(84px)}46%,100%{opacity:0;transform:translateX(84px)}}
.m-vac{transform-box:fill-box;transform-origin:left center;animation:vac ${T} infinite}
@keyframes vac{0%,44%{opacity:0;transform:scaleX(0)}52%,92%{opacity:1;transform:scaleX(1)}96%,100%{opacity:0}}
.m-ooo{${POP}animation:ooo ${T} infinite}${pop('ooo', 58)}`;
  return { body, css };
}

/** A phone: a mood slider moves and the face smiles; documents upload and merge into one shareable PDF. */
function mobile(c: string): Motif {
  const T = '7s';
  const docs = [232, 274, 316];
  const body = `
<rect x="40" y="6" width="128" height="218" rx="22" fill="${INK}"/>
<rect x="47" y="13" width="114" height="204" rx="16" fill="${tint(c, 0.92)}"/>
<rect x="86" y="18" width="36" height="6" rx="3" fill="${INK}"/>
<text class="sans" x="58" y="46" font-size="13" font-weight="800" fill="${INK}">Hi!</text>
<rect x="56" y="56" width="96" height="44" rx="9" fill="${WHITE}"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${64 + i * 13}" y="${92 - [14, 22, 18, 28, 20, 30][i]}" width="8" height="${[14, 22, 18, 28, 20, 30][i]}" rx="2" fill="${i === 5 ? c : tint(c, 0.5)}"/>`).join('')}
<rect x="56" y="106" width="96" height="30" rx="9" fill="${WHITE}"/><rect x="62" y="112" width="18" height="18" rx="4" fill="${c}"/><rect x="86" y="115" width="52" height="5" rx="2.5" fill="${tint(INK, 0.7)}"/><rect x="86" y="124" width="36" height="5" rx="2.5" fill="${tint(INK, 0.82)}"/>
<rect x="56" y="142" width="96" height="66" rx="9" fill="${WHITE}"/>
<g class="m-sad"><circle cx="104" cy="164" r="13" fill="${tint('#E9A82A', 0.3)}"/><circle cx="99" cy="161" r="1.8" fill="${INK}"/><circle cx="109" cy="161" r="1.8" fill="${INK}"/><path d="M98 171q6-5 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<g class="m-happy"><circle cx="104" cy="164" r="13" fill="#E9A82A"/><circle cx="99" cy="161" r="1.8" fill="${INK}"/><circle cx="109" cy="161" r="1.8" fill="${INK}"/><path d="M98 167q6 6 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<rect x="66" y="192" width="76" height="5" rx="2.5" fill="${tint(c, 0.6)}"/>
<circle class="m-knob" cx="70" cy="194.5" r="7" fill="${c}" stroke="#fff" stroke-width="2"/>
<g class="m-up"><path d="M214 110v-30m-10 10 10-10 10 10" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
${docs.map((x, i) => `<g class="m-d${i}"><path d="M${x} 120h30l8 8v42h-38z" fill="${WHITE}" stroke="${tint(INK, 0.75)}"/><rect x="${x + 5}" y="126" width="18" height="10" rx="2" fill="#D93B30"/><rect x="${x + 6}" y="144" width="26" height="4" rx="2" fill="${tint(INK, 0.8)}"/><rect x="${x + 6}" y="152" width="20" height="4" rx="2" fill="${tint(INK, 0.8)}"/></g>`).join('')}
<rect x="232" y="184" width="122" height="8" rx="4" fill="${tint(c, 0.75)}"/>
<rect class="m-bar" x="232" y="184" width="122" height="8" rx="4" fill="${c}"/>
<g class="m-share"><circle cx="340" cy="60" r="18" fill="${c}"/><circle cx="333" cy="60" r="3.5" fill="#fff"/><circle cx="347" cy="53" r="3.5" fill="#fff"/><circle cx="347" cy="67" r="3.5" fill="#fff"/><path d="M333 60l14-7M333 60l14 7" stroke="#fff" stroke-width="2"/></g>`;
  const css = `
.m-knob{animation:knob ${T} ease-in-out infinite}@keyframes knob{0%,6%{transform:none}34%,92%{transform:translateX(68px)}100%{transform:none}}
.m-sad{animation:sad ${T} infinite}@keyframes sad{0%,22%{opacity:1}28%,94%{opacity:0}100%{opacity:1}}
.m-happy{${POP}animation:happy ${T} infinite}${pop('happy', 24)}
.m-up{animation:up ${T} infinite}@keyframes up{0%,36%{opacity:0;transform:translateY(10px)}42%,56%{opacity:1;transform:none}62%,100%{opacity:0;transform:translateY(-10px)}}
.m-bar{transform-box:fill-box;transform-origin:left center;animation:bar ${T} infinite}@keyframes bar{0%,38%{transform:scaleX(0)}58%,92%{transform:scaleX(1)}96%,100%{transform:scaleX(0)}}
.m-d0{animation:d0 ${T} infinite}@keyframes d0{0%,64%{transform:none}74%,92%{transform:translateX(42px)}100%{transform:none}}
.m-d2{animation:d2 ${T} infinite}@keyframes d2{0%,64%{transform:none}74%,92%{transform:translateX(-42px)}100%{transform:none}}
.m-share{${POP}animation:share ${T} infinite}${pop('share', 76)}`;
  return { body, css };
}

/** Generic motif: the project's stack drops in like tiles being laid, then a "shipped" stamp. */
function stack(c: string, p: Project): Motif {
  const T = '6s';
  const items = p.stack.slice(0, 6);
  const rows: { x: number; w: number; s: string }[][] = [[]];
  let x = 0;
  for (const s of items) {
    const w = textWidth(s, 14) + 28;
    if (x + w > 300 && rows[rows.length - 1].length) {
      rows.push([]);
      x = 0;
    }
    rows[rows.length - 1].push({ x, w, s });
    x += w + 8;
  }
  const colors = [c, tint(c, 0.3), shade(c, 0.2), tint(c, 0.5)];
  let n = 0;
  const chips = rows
    .slice(0, 4)
    .reverse()
    .map((row, ri) => {
      const rowW = row.reduce((s, r) => Math.max(s, r.x + r.w), 0);
      const ox = (STAGE_W - rowW) / 2;
      const y = 196 - ri * 42;
      return row
        .map((r) => {
          const i = n++;
          const fill = colors[i % colors.length];
          const dark = fill === tint(c, 0.5);
          return `<g class="m-k" style="animation-delay:${(i * 0.18).toFixed(2)}s"><rect x="${ox + r.x}" y="${y - 30}" width="${r.w}" height="34" rx="8" fill="${fill}"/><text class="sans" x="${ox + r.x + r.w / 2}" y="${y - 8}" font-size="14" font-weight="700" text-anchor="middle" fill="${dark ? shade(c, 0.5) : '#fff'}">${esc(r.s)}</text></g>`;
        })
        .join('');
    })
    .join('');
  const body = `${chips}<g class="m-stamp"><rect x="262" y="12" width="108" height="34" rx="8" fill="none" stroke="${c}" stroke-width="3"/><text class="mono" x="316" y="35" font-size="14" font-weight="800" text-anchor="middle" fill="${c}">SHIPPED ✓</text></g>`;
  const css = `
.m-k{animation:k ${T} cubic-bezier(.3,1.4,.5,1) infinite both}
@keyframes k{0%{opacity:0;transform:translateY(-220px)}14%{opacity:1;transform:none}88%{opacity:1;transform:none}94%,100%{opacity:0;transform:none}}
.m-stamp{${POP}animation:stamp ${T} infinite}
@keyframes stamp{0%,40%{opacity:0;transform:scale(1.8) rotate(-12deg)}46%,88%{opacity:1;transform:rotate(-6deg)}94%,100%{opacity:0}}`;
  return { body, css };
}

export function motif(p: Project, c: string): Motif {
  switch (p.motif) {
    case 'approval':
      return approval(c);
    case 'scan':
      return scan(c);
    case 'delivery':
      return delivery(c);
    case 'sync':
      return sync(c);
    case 'mobile':
      return mobile(c);
    case 'stack':
      return stack(c, p);
    case 'custom': {
      if (!p.customMotif) throw new Error(`Project ${p.id}: motif 'custom' needs customMotif`);
      const raw = readFileSync(p.customMotif, 'utf8');
      const css = (raw.match(/<style>([\s\S]*?)<\/style>/) ?? [])[1] ?? '';
      const inner = raw.replace(/<\?xml[^>]*>/, '').replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<style>[\s\S]*?<\/style>/, '');
      return { body: inner, css };
    }
  }
}
