# THE IMPERIUM ARCHIVE

A cinematic, film-canon encyclopaedia of Denis Villeneuve's Dune universe.

## Development

- React + TypeScript + Vite
- Three.js / React Three Fiber
- Structured lore content with explicit evidence and spoiler classifications
- Static-first deployment on GitHub Pages

## Local setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The initial milestone is the visual foundation. Lore entries will be added only with film references and clear distinctions between explicit evidence, inference, and external context.

**Continuity scope:** Dune (2021) and Dune: Part Two (2024). Book-only material is not silently treated as film canon.

## Typography

The archive uses **Dune Rise** by Fontswan as a display typeface for selected titles and headings. The font is fetched from DaFont during the Pages build and included with its SIL Open Font License 1.1 notice in `public/fonts/OFL.txt`. The body interface uses a separate readable sans-serif font. Dune Rise is a fan-made display typeface inspired by the film title treatment; it is not the official Dune wordmark.

Font source: https://www.dafont.com/dune-rise.font
