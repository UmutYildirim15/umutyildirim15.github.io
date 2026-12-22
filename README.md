# umutyildirim15.github.io

Personal website of Umut Yıldırım, Computer Engineer working on AI and full-stack systems.

## View modes

The site includes three view modes inspired by my MSc thesis on real-time pedestrian detection and monocular distance estimation for ADAS. You can switch between them using the top bar or keys `1`, `2`, and `3`:

- **Human (`1`)**: clean editorial layout.
- **Detect (`2`)**: bounding-box overlay labelling content blocks and hero road elements by class.
- **Depth (`3`)**: distance-as-time colour ramp recolouring sections from recent work (warm) to earlier work (cool), with a year legend.

A Day / Night toggle in the top bar switches between warm off-white and dark asphalt palettes, adding a pointer-guided headlight cone to the hero road scene at night.

## Tech stack

- [Astro](https://astro.build) (static output)
- TypeScript (strict)
- Plain CSS with custom properties
- Vanilla TypeScript and Canvas 2D for interactive visuals
- Self-hosted Overpass and IBM Plex Mono fonts (`@fontsource`)

## Local development

```bash
npm install
npm run dev
```

## Type check and build

```bash
npx astro check
npm run build
npm run preview
```

## License

MIT — see [LICENSE](LICENSE).
