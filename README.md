# yashwanth941v.com

Portfolio of Yashwanth V, rebuilt from Framer as a code-first Astro site.

**Live:** https://yashwanth941vcom.vercel.app

## Stack

- [Astro](https://astro.build) — static-first pages, zero JS by default
- React islands for interactive pieces
- Tailwind CSS v4
- Motion for animation work
- Deployed on Vercel

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the static site to `dist/`            |
| `npm run preview` | Preview the production build locally        |

## Structure

```
src/
  assets/raw/       Mirrored image assets from Framer
  components/       Footer, clock island, experiments grid, testimonial card
  data/             Experiments and testimonials content
  layouts/          Base document shell and metadata
  pages/            Home, testimonials, playground pages
  styles/           Design tokens and base styles
```

## Migration status

- [x] Assets mirrored and optimized
- [x] Layout, tokens, typography
- [x] Home page
- [x] Testimonials page
- [ ] Dynamic Island demo
- [ ] Animated Digits demo
- [ ] Mobbin Rebuild embed

The three playground pages currently render their copy and a placeholder stage;
the interactive components are rebuilt in the next pass.
