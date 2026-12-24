# Calera landing page

Static marketing page for Calera. React 19, TypeScript and Vite, with plain CSS and `framer-motion`. It makes no API calls.

## Commands

```bash
npm install
npm run dev      # local server
npm run lint     # oxlint
npm run build    # type check + production build in dist/
npm run preview  # serve the production build
```

## Where things are

| Path | What |
|---|---|
| `src/content.ts` | All copy, and the one `CTA` object used by every button |
| `src/index.css` | Design tokens (same values as the mobile app), base and shared styles |
| `src/sections/` | One component and one CSS file per page section |
| `src/components/` | `PhoneFrame` / `PhoneScreen`, `Reveal`, `CaleraMark` |
| `src/screens.ts`, `src/assets/screens/` | App screens exported from Figma, 428 and 856 px wide |

## Good to know

- To replace a screen, export it at 856x1852 with square corners and no bezel, then make both WebP sizes with `cwebp -q 80`.
- The hero image is preloaded in `index.html`. Its `imagesizes` must match `HERO_SIZES` in `src/sections/Hero.tsx`.
- Product claims (scan limits, Premium, coming soon) follow approved product decisions. Check them before editing the copy.
