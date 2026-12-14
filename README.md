# NOX Studio

An Alberta design studio, part of [The NOX Projects](https://thenoxprojects.com). [NOX Afterhours](https://www.noxafterhours.com) is a luxury streetwear label. [NOX Archive](https://noxarchive.ca) is at noxarchive.ca.

Install with `npm ci`. Run `npm run dev` for local development, `npm run lint` for TypeScript and `npm run build` to build the site. Preview the production build with `npm run preview` on Node 22.18+.

Vite builds the React app. The build runs npm run search before rendering. It uses the navigation, policies, projects, services, FAQs and the introduction in public/llms.txt to generate public/sitemap.xml and public/llms-full.txt. Keep public/llms.txt current and only update lastmod dates in the sitemap for pages with substantial changes. The generator preserves those dates. Run npm run search -- --check to detect stale files. The render step uses the sitemap to generate HTML, metadata and social previews. Express serves the generated pages and handles Markdown requests.

## Production configuration

Run npm start behind a TLS reverse proxy. Express listens on 127.0.0.1 by default. Configure PORT and BIND_HOST for the host. Set TRUST_PROXY to the actual proxy IP or CIDR if it isn't on loopback. Only expose Express through that proxy. Have the proxy replace incoming forwarded headers, preserve Host and set X-Forwarded-Proto and X-Forwarded-For. Keep the parent domain allowed in any CDN framing policy. Restart after rebuilding to refresh the CSS hash.

Supply SMTP_HOST, SMTP_USER, SMTP_PASSWORD and SMTP_PORT (465 for TLS or 587 for STARTTLS) through the server's secret settings. Never use a VITE_ prefix or commit credentials. The sender must be authorised to send from info@noxstdio.com. Test a quote and verify delivery there. Unconfigured delivery returns 503 and the page offers direct email. No automated reply goes to the visitor.

Run npm test for the offline form checks. Rate limits are in memory per process. Use shared limits at the edge for multiple replicas. Check the hosting and mail providers' storage locations and retention practices against the privacy notice before publishing.

## Hostinger Web Hosting

The existing noxstdio.com domain runs PHP 8.3. On Node 22.18+ run npm run build and then node hosting/prepare.mjs. Upload the generated .hostinger/studio-* directory to public_html with its name intact. Check the release before replacing the root .htaccess with .hostinger/active.htaccess. Keep a copy of the previous rules for rollback. Change the active rules last. The PHP endpoint uses the local mail service with a fixed sender and recipient. Confirm receipt in the studio inbox before relying on delivery. The Express deployment above still uses SMTP.
