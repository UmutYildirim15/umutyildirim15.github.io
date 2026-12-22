# umutyildirim15.github.io

Personal website of Umut Yıldırım, Computer Engineer working on AI and full-stack systems.

## Features

- **Three view modes (`1` / `2` / `3`)**:
  - **Human**: clean editorial layout.
  - **Detect**: bounding-box overlay labelling content blocks and hero road elements by class.
  - **Depth**: distance-as-time colour ramp recolouring sections from recent work (warm) to earlier work (cool), with a year legend.
- **Languages**: static routes in English (`/`), Turkish (`/tr/`), and Italian (`/it/`), including dedicated thesis pages (`/thesis`, `/tr/thesis`, `/it/thesis`).
- **Day / Night driving palette**: switches between warm off-white and dark asphalt palettes, adding a pointer-guided headlight cone to the hero road scene at night.
- **Thesis showcase**: interactive 6.72 vs. 45 FPS comparison, draggable camera/segmentation illustration, and SGDA-Net simulation demo video.
- **Contact**: direct phone/email/social links with copy buttons plus a progressive-enhancement Web3Forms contact form and print stylesheet.

## Tech stack

- [Astro](https://astro.build) (static output with built-in i18n)
- TypeScript (strict)
- Plain CSS with custom properties
- Vanilla TypeScript and Canvas 2D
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
