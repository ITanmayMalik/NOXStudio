import Terms from './src/pages/Terms';
import Privacy from './src/pages/Privacy';
import AcceptableUse from './src/pages/AcceptableUse';
import CookieNotice from './src/pages/CookieNotice';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './src/App';

const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet"[^>]+href="(\/assets\/[^" ]+\.css)"[^>]*>/g,
  (_, file) => '<style>' + readFileSync('dist' + file, 'utf8') + '</style>',
);
const routes = Array.from(
  readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g),
  (match) => new URL(match[1]).pathname,
).filter((path) => !path.endsWith('.txt'));
for (const path of [...routes, '/404']) {
  const html = renderToString(
    <StaticRouter location={path}>
      <App policies={{ Terms, Privacy, AcceptableUse, CookieNotice }} />
    </StaticRouter>,
  );

  // React 19 places document metadata and resource hints before the first element.
  const start = html.indexOf('<header');
  if (html.includes('<!--$!-->') || start < 0 || (!html.includes('rel="canonical"') && path != '/404'))
    throw Error('Check route ' + path);
  const page = template
    .replace('</head>', () => html.slice(0, start) + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + html.slice(start) + '</div>');
  const dir = 'dist' + path;
  if (path === '/404') writeFileSync('dist/404.html', page);
  else {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + '/index.html', page);
  }
}
console.log('Rendered ' + routes.length + ' pages and 404.');
