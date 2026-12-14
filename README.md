# NOX Studio

An Alberta design studio, part of [The NOX Projects](https://thenoxprojects.com). [NOX Afterhours](https://www.noxafterhours.com) is a luxury streetwear label. [NOX Archive](https://noxarchive.ca) is at noxarchive.ca.

Install with `npm ci`. Run `npm run dev` for local development, `npm run lint` for TypeScript and `npm run build` to build the site. Preview the production build with `npm run preview` on Node 22.18+.

Vite builds the React app. The render step reads public/sitemap.xml and generates HTML for each page, including metadata and social previews. When adding projects, keep src/constants.ts, public/work, the sitemap and the two llms files in sync. Express serves the generated pages and handles Markdown requests.
