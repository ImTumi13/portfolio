# Product design by Oluwaseun (Lase)

**[View the live portfolio](https://lase-design-portfolio.tumi-ninu-0705.chatgpt.site)** · [Browse Flyers and More](https://lase-design-portfolio.tumi-ninu-0705.chatgpt.site/projects/flyers-and-more/)

A Next.js portfolio with a handwritten introduction, a scroll-driven fountain pen, a drawing surface, six product and brand design case studies, and a scrolling graphic design gallery. Built with the App Router, React, TypeScript, CSS and SVG.

## Local development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Fonts are bundled with the app through Fontsource. The site needs no API keys.

## Production

```sh
npm run build
npm start
```

The production build type-checks the application and generates the home, about and project pages. Use a Next.js host with image optimisation support.

## Editing the portfolio

- Change the introduction, journey, process, tools and contact links in `components/sections/`.
- Edit the longer biography in `app/about/page.tsx`.
- Update case studies in `data/projects.ts`. Keep each slug stable to preserve incoming links. Store artwork and screenshots in `public/images/`.
- The contact button opens a draft in the visitor’s email app. The copy button uses the Clipboard API on HTTPS or localhost.
- `components/Lettering.tsx` defines the ink shapes and pen paths. `components/InkTrail.tsx` animates the nib, measures chapter positions and honours reduced-motion preferences.
- The drawing surface in `components/Doodle.tsx` keeps marks in the current page only. No drawings are uploaded or saved.

## Checks

Run `npm run typecheck` for a standalone TypeScript check. Test the introduction, drawing and clearing, section links, project navigation, and contact links at mobile and desktop widths. With reduced motion enabled, the cover should appear signed immediately.

## License

This project is open source and available for personal and commercial use.
