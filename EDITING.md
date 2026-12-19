# Editing this profile

Everything on the profile is generated from the files in `content/`. Don't edit `README*.md`, `assets/` or `projects/` by hand: the next build overwrites them.

## One-time setup

1. **Pages, for the interactive map:** Settings → Pages → *Deploy from a branch* → `main` and `/docs`.
   The map is then live at `https://mariagimenezbustos.github.io/mariagimenezbustos/map/`.
2. **Actions, for automatic rebuilds:** Settings → Actions → General → Workflow permissions → *Read and write permissions*.

## Add a project

1. Open `content/projects.ts` and copy an entry.
2. Give it a new `id` (lowercase, dashes), then pick a `color` and a `motif`. Your editor autocompletes both.
   No animation fits? Use `motif: 'stack'`: it animates the project's own stack.
3. Push. The **Build profile** action type-checks your content, rebuilds the tiles, the project page and all five READMEs, and commits them.

Translations are optional. Write `title: 'Text'` for English only, or `title: { en: '…', es: '…' }`. Missing languages fall back to English.
When a project's `story` exists in a language, it also gets its own project page in that language.

Set `hidden: true` to keep a project off the profile while you're writing it.

## Add a place to the map

Copy an entry in `content/places.ts` and set `lat`/`lng`. In Google Maps, right-click a spot and click the coordinates to copy them.
The country count, the README map, the GitHub map and the Pages map all update on their own.
Places outside Europe get their own inset on the README map.

## Your own animation for a project

Set `motif: 'custom'` and `customMotif: 'content/motifs/my-project.svg'`.
Draw on a 384 × 230 canvas and put your CSS animations in a `<style>` inside that file.

## Switch the map to Mapbox

In `content/profile.ts`, set `map.provider` to `'mapbox'` and paste a **public** token (it starts with `pk.`) into `mapboxToken`.
In your Mapbox account, restrict the token to `mariagimenezbustos.github.io`. You can also use one of your own Mapbox Studio styles in `mapboxStyle`.
Without a token, the map uses MapLibre with OpenFreeMap tiles, which needs no account.

## Build locally

```bash
npm install
npm run check   # type-checks content/
npm run build   # regenerates everything
```
