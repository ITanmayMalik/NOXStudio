import ProjectDetail from './src/pages/ProjectDetail';
import Landing from './src/pages/Landing';
import { clientSites } from './src/components/ClientFrame';
import { PROJECTS } from './src/constants';
import Terms from './src/pages/Terms';
import Privacy from './src/pages/Privacy';
import AcceptableUse from './src/pages/AcceptableUse';
import CookieNotice from './src/pages/CookieNotice';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { Routes, StaticRouter } from 'react-router-dom';
import { studioRoutes } from './src/App';

const scrollbars = readFileSync('dist/scrollbars.css', 'utf8').replaceAll('\r\n', '\n');
const template = readFileSync('dist/index.html', 'utf8')
  .replace('<link rel="stylesheet" href="/scrollbars.css" />', '')
  .replace(
    /<link rel="stylesheet"[^>]+href="(\/assets\/[^" ]+\.css)"[^>]*>/g,
    (_, file) => '<style>' + scrollbars + readFileSync('dist' + file, 'utf8') + '</style>',
  );
// Give the frame its final layout on first paint, even with a slow CSS request.
for (const { folder } of Object.values(clientSites)) {
  const dir = 'dist/samples/' + folder + '/';
  const html = readFileSync(dir + 'index.html', 'utf8')
    .replace(/<html\b/, '<html data-portfolio-preview')
    .replace('<link rel="stylesheet" href="/scrollbars.css" />', '')
    .replace(
      /<link rel="stylesheet" href="([a-z-]+\.css)" \/>/,
      (_, file) =>
        '<style>' + readFileSync(dir + file, 'utf8').replaceAll('\r\n', '\n') + scrollbars + '</style>',
    );
  if (!html.includes('<style>')) throw Error('Missing sample stylesheet in ' + folder);
  const [id, site] = Object.entries(clientSites).find(([, s]) => s.folder === folder)!;
  const about = site.name + ' sample homepage by NOX Studio. An interactive portfolio piece with illustrative names, photography and business details.';
  const head =
    '<meta name="description" content="' + about.replaceAll('&', '&amp;') + '">' +
    '<meta name="keywords" content="' + site.name.replaceAll('&', '&amp;') + ', NOX Studio, web design sample, portfolio, Edmonton web design">' +
    '<link rel="canonical" href="https://www.noxstdio.com/portfolio/' + id + '">';
  writeFileSync(
    dir + 'index.html',
    html.replace(/<meta name="robots" content="noindex,nofollow"\s*\/?>/, '').replace('</head>', () => head + '</head>'),
  );
}

const routes = Array.from(
  readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g),
  (match) => new URL(match[1]).pathname,
).filter((path) => !path.endsWith('.txt'));
const previews = PROJECTS.filter((p) => !p.site).map((p) => '/portfolio/' + p.id + '/preview');
for (const path of [...routes, ...previews, '/404']) {
  const html = renderToString(
    <StaticRouter location={path}>
      <Routes>
        {studioRoutes({ Terms, Privacy, AcceptableUse, CookieNotice, Landing, ProjectDetail })}
      </Routes>
    </StaticRouter>,
  );

  // React 19 places document metadata and resource hints before the first element.
  const preview = previews.includes(path);
  const start = html.indexOf(preview ? '<main' : '<header');
  if (
    html.includes('<!--$!-->') ||
    start < 0 ||
    (!html.includes('rel="canonical"') && path != '/404' && !preview)
  )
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
console.log('Rendered ' + routes.length + ' pages, ' + previews.length + ' redesigns and 404.');
