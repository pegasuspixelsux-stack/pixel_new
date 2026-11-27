# Merkado B2B promo (Remotion)

Vertical promo video for Merkado B2B: 1080x1920 (9:16), 30 fps, 24 s. Animated UI mockups written in React with
[Remotion](https://www.remotion.dev). This folder is its own package, separate from the Next.js site
(the site's tsconfig, ESLint and Vercel build ignore it).

## Commands (run inside `video/`)

```bash
npm install          # once
npm run preview      # Remotion Studio in the browser, with a timeline to scrub and edit live
npm run render       # renders out/merkado-b2b-promo.mp4 (H.264)
npm run still        # one frame (frame 60) to out/frame.png
npm run typecheck    # TypeScript
```

The first render downloads Remotion's headless Chrome once (~100 MB). Remotion ships its own FFmpeg.

## Structure

| File | What it is |
|---|---|
| `src/Root.tsx` | Registers the `MerkadoPromo` composition (size, fps, length) |
| `src/MerkadoPromo.tsx` | Scene order and length in frames (`SCENES`) |
| `src/theme.ts` | Colors (site green theme, cyan accent), Inter font, type scale, safe area |
| `src/components/` | Background, phone frame + app bar, scene layout, product row, text block, animation helpers |
| `src/scenes/` | `Hook` (0-4 s), `Reorder` (4-9 s), `Pricing` (9-14 s), `Orders` (14-19 s), `Cta` (19-24 s) |

Product photos come from `../scripts/mockups/merkado-b2b/photos` (set in `remotion.config.ts`), the same Unsplash
photos as the website mockups; credits are in that folder's `CREDITS.md`.

## Conventions

- Animate with `useCurrentFrame`, `spring` and `interpolate` only (no CSS transitions), so every frame renders the same.
- Keep text inside the safe area (`layout` in `theme.ts`): social apps cover the top and bottom of vertical video.
- Promo, not manual: one benefit and one short visual per scene; no form fields or internal workflow rules.

## License

Remotion is free for individuals and companies with up to 3 employees; larger companies need a company license
(https://www.remotion.dev/license).
