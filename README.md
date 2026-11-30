# eliotcarlsen.xyz

Personal site. TypeScript, no dependencies: Node 23.6+ runs the `.ts` files directly.

    node src/dev.ts      # http://localhost:4322, rebuilds on save
    node src/build.ts    # build into dist/

- Content (text, projects, links): `src/content/site.ts`. Replace every `TODO`.
- Markup: `src/build.ts`
- Styles and animation: `public/styles.css`, `public/site.js`

`dist/` is a static site for S3 + CloudFront, deployed the same way as ezracarlsen.com.
