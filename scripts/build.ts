/**
 * Builds the whole profile from content/:
 *   README.md + README.<lang>.md, projects/*.md, assets/**.svg, docs/map/data.json
 * Run: npm run build
 */
import { mkdirSync, rmSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { projects as allProjects } from '../content/projects';
import { LANGS, type Lang, type Project } from '../content/types';
import { banner } from './lib/banner';
import { door, langTile, skillsSvg, type DoorKind } from './lib/badges';
import { mapPageData, mapPreview } from './lib/map';
import { projectFile, projectPage, readme, readmeFile, hasProjectPage } from './lib/markdown';
import { projectTile } from './lib/projectTile';

const ROOT = join(import.meta.dirname, '..');
const out = (rel: string, content: string) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

// sanity checks that make adding projects safe
const projects = allProjects.filter((p) => !p.hidden);
const ids = new Set<string>();
for (const p of allProjects) {
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`Project id "${p.id}" may only use a-z, 0-9 and dashes`);
  if (ids.has(p.id)) throw new Error(`Duplicate project id "${p.id}"`);
  ids.add(p.id);
}

// start clean so removed projects disappear
for (const dir of ['assets', 'projects']) rmSync(join(ROOT, dir), { recursive: true, force: true });
for (const f of readdirSync(ROOT)) if (/^README(\.[a-z]{2})?\.md$/.test(f)) rmSync(join(ROOT, f));

/** Write an SVG once per distinct content, so languages share files when nothing differs. */
const written = new Map<string, string>();
const files = new Set<string>();
function asset(base: string, lang: Lang, svg: string): string {
  const en = written.get(`${base}.en`);
  if (lang !== 'en' && en && written.get(en) === svg) return en;
  const rel = lang === 'en' ? `${base}.svg` : `${base}.${lang}.svg`;
  out(rel, svg);
  files.add(rel);
  written.set(`${base}.${lang}`, rel);
  written.set(rel, svg);
  return rel;
}

for (const lang of LANGS) {
  const tiles = new Map<Project, string>();
  projects.forEach((p, i) => tiles.set(p, asset(`assets/tiles/${p.id}`, lang, projectTile(p, lang, i))));
  const doors = Object.fromEntries(
    (['recruiter', 'developer', 'client'] as DoorKind[]).map((k, i) => [k, asset(`assets/doors/${k}`, lang, door(k, lang, i))]),
  );
  const langTiles = Object.fromEntries(LANGS.map((l, i) => [l, asset(`assets/lang/${l}${l === lang ? '-active' : ''}`, 'en', langTile(l, l === lang, i))]));
  const assets = {
    banner: asset('assets/banner', lang, banner(lang)),
    map: asset('assets/map', lang, mapPreview(lang)),
    skills: asset('assets/skills', lang, skillsSvg(lang)),
    tile: (p: Project) => tiles.get(p)!,
    door: (k: string) => doors[k],
    langTile: (l: Lang) => langTiles[l],
  };
  out(readmeFile(lang), readme(lang, assets, projects));

  for (const p of projects) {
    if (!hasProjectPage(p, lang)) continue;
    out(projectFile(p, lang), projectPage(p, lang, `../${tiles.get(p)}`));
  }
}

out('docs/map/data.json', JSON.stringify(mapPageData(), null, 2));
if (!existsSync(join(ROOT, 'docs/.nojekyll'))) out('docs/.nojekyll', '');

console.log(`Built ${projects.length} projects × ${LANGS.length} languages, ${files.size} SVG files.`);
