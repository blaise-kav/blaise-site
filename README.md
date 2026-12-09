# Blaise: personal site

Personal website for Blaise, Head of Care & VP of Products. Built with [Astro](https://astro.build).

Pages: Home, About, Projects and Contact.

## Edit
- `src/data/site.ts`: bio, links, products and projects.
- `src/content/log/*.md`: experience timeline, one file per role.
- `public/blaise.webp` and `public/logos/`: photo and product logos.

## Run
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # static site in dist/

## Deploy
Import the repo into Netlify or Vercel (build command `npm run build`, output `dist`), or use GitHub Pages with the official `withastro/action` workflow.
