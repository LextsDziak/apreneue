# Apreneue website

Marketing site for Apreneue, a fashion and product-design label built on topology optimization and additive manufacturing. Live at https://apreneue.vercel.app.

## Stack

- Next.js 14.0.4, **Pages Router** (`src/pages`), React 18, TypeScript (strict)
- Tailwind CSS 3 plus hand-written component classes in `src/styles/globals.css`
- No backend, no CMS, no env vars. Every page is statically prerendered.
- Node >= 20

## Commands

```bash
npm ci           # install
npm run dev      # local dev at http://localhost:3000
npm run build    # production build; must pass before pushing
npm run lint     # next lint
```

## Deploying

Vercel's Git integration is connected to this repo. There is no CI config or `vercel.json` in the repo.

- Push to `main` -> production deploy at apreneue.vercel.app
- Push to any other branch -> preview deploy

Always run `npm run build` before pushing to `main`.

## Layout

```
src/pages/          one file per route
src/components/     Layout, Navigation, Footer, LoadingScreen (+ unused gallery stubs)
src/styles/         globals.css: CSS variables and shared classes
public/images/      images served by the site
public/videos/      videos served by the site
assets/             original brand source files (not served; copies live in public/)
inspiration/        mood-board screenshots: style reference only, never use on the site
STYLE_REFERENCE.md  original design brief
```

`@/*` is aliased to `src/*`, though existing code uses relative imports.

## Pages

| Route | File | State |
|---|---|---|
| `/` | `index.tsx` | Loading screen, hero video, four product video tiles, newsletter box (not wired) |
| `/shop` | `shop.tsx` | Placeholder: six hard-coded products sharing one image |
| `/about` | `about.tsx` | Placeholder copy; the nav's "Methodology" link points here |
| `/methodology` | `methodology.tsx` | Real brand copy; has its own inline nav and footer instead of `Layout`; not linked from the main nav |
| `/contact` | `contact.tsx` | Form shows an `alert()`; nothing is sent |
| `/photos`, `/videos` | | Empty stubs |

## Conventions in the current code

- Pages wrap content in `<Layout>`; only the home page passes `showLoading` to play the loading screen.
- Per-page `<Head>` sets title as `Page — APRENEUE`.
- Look: near-black `#0A0A0A` background, hairline `#1A1A1A` borders, very small uppercase type (8-9px labels, wide tracking), 1px-gap grids. Grays are defined as CSS variables in `globals.css`.
- Reuse the shared classes before adding new ones: `.nav-link`, `.btn`, `.product-tile`, `.product-info`, `.product-title`, `.product-price`, `.category-header`, `.grid-2/3/4`, `.footer-link`.
- Cobalt blue `#0047AB` currently appears only in the loading screen.
- Several asset filenames contain spaces. Reference them exactly, or rename the file and every reference together.

## Known issues and open decisions

- **Design direction is undecided.** `STYLE_REFERENCE.md` asks for 64-96px headlines, pure black and cobalt accents; the built site is the small-type look described above. Match the existing code unless told otherwise.
- **Media weight.** The hero video is ~79 MB, `public/images/apreneue-favicon.png` is ~46 MB and is used as the home favicon, and several JPGs are 4-8 MB. Videos are committed twice (`assets/` and `public/videos/`).
- **Next.js 14.0.4 is outdated** and flagged by `npm audit`.
- `next.config.ts` and `postcss.config.mjs` are unused duplicates of the `.js` versions (Next 14 does not read `next.config.ts`).
- Tailwind theme tokens in `tailwind.config.ts` (`accent`, `text-secondary`, ...) are mostly unused; the code uses raw hex values.
- Footer social links are `#`. The hero label still reads "Spring 2025". The methodology page footer hard-codes "© 2024".
