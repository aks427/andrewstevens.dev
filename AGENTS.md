# andrewstevens.dev

Personal website for Andrew Stevens, built with Gatsby v2 (React). Content lives in `src/pages` (Markdown posts + JS pages). Deployed to GitHub Pages via CI (`.github/workflows/main.yml`).

## Cursor Cloud specific instructions

### Services
Single service: the Gatsby static site. Standard scripts are in `package.json`.

- Dev server: `npm run develop` (serves at `http://localhost:8000/`, GraphiQL at `http://localhost:8000/___graphql`).
- Lint: `npm run lint` (ESLint).
- Prod build: `npm run build` (outputs to `public/`). `npm run serve` serves the built site.

### Non-obvious notes
- On `npm run develop`, an early `Error: Cannot find module '@mdx-js/util'` (require stack `remark-mdxjs` / `gatsby-recipes/.../graphql-server/server.js`) is printed. This comes from the optional `gatsby-recipes` background process and is HARMLESS — the dev server still boots and serves the site normally. Do not treat it as a failure.
- Runs on Node 22 despite Gatsby v2 being old; no version pinning needed. Numerous `npm audit` vulnerabilities and Sass/Babel deprecation warnings are expected and non-blocking.
