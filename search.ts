import { servicePages } from './src/servicePages';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pages } from './src/components/Navigation';
import { policies } from './src/components/Footer';
import { questions } from './src/faq';
import { services } from './src/serviceCatalog';
import { PROJECTS } from './src/constants';

const base = 'https://www.noxstdio.com';
const projectPaths = PROJECTS.map(({ id }) => '/portfolio/' + id);
const routes = Array.from(new Set([...servicePages.map(p=>'/services/'+p.slug), ...pages.map(([, path]) => path), ...projectPaths, ...policies.map(([, path]) => path)]));
const resources = ['/llms.txt', '/llms-full.txt'];
// Preserve editorial dates across rebuilds. Omit lastmod on new entries until dated.
const dates = new Map(
  Array.from(
    readFileSync('public/sitemap.xml', 'utf8').matchAll(
      /<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g,
    ),
    ([, url, date]) => [url, date],
  ),
);
function entry(path: string) {
  const url = base + path;
  const project = PROJECTS.find((p) => path === '/portfolio/' + p.id);
  const images = project ? ['/work/' + project.id + '-1600.webp'] : [];
  if (project?.site) images.push('/work/' + project.id + '-phone.webp');
  const lines = ['  <url>', '    <loc>' + url + '</loc>'];
  if (dates.has(url)) lines.push('    <lastmod>' + dates.get(url) + '</lastmod>');
  for (const image of images) {
    if (!existsSync('public' + image)) throw Error('Missing project image: ' + image);
    lines.push(
      '    <image:image>',
      '      <image:loc>' + base + image + '</image:loc>',
      '    </image:image>',
    );
  }
  return lines.concat('  </url>').join('\n');
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...[...routes, ...resources].map(entry),
  '</urlset>',
].join('\n');

const summary = readFileSync('public/llms.txt', 'utf8').replaceAll('\r\n', '\n');
const intro = summary.split('\n## Studio')[0].trim();
const full = [
  intro,
  '## Services',
  '[Services and rates](' +
    base +
    '/services). All prices are negotiable. We’ll confirm the scope, price and timeline before we start. After launch, we hand over the files.',
  ...services.map((s) =>
    [
      '### [' + s.name + '](' + base + '/services#' + s.id + ')',
      s.summary,
      ...s.items.map((item) => '- ' + item),
      s.rate ? 'Average rate: ' + s.rate + '.' : 'Custom quote.',
      'Timing: ' + s.time + '.',
    ].join('\n'),
  ),
  '## Service questions',
  '[Common questions](' + base + '/services#questions)',
  ...questions.map(([q, a]) => '### ' + q + '\n\n' + a),
  '## Projects',
  'We present client work and our own ventures in [our portfolio](' +
    base +
    '/portfolio). The client homepages use changed names, logos and stock photography to protect client identities. The NOX Projects, NOX Archive and NOX Afterhours are our own work.',
  PROJECTS.map((p, i) => '- [' + p.title + '](' + base + projectPaths[i] + '). ' + p.work).join('\n'),
  '## Contact',
  '[Get a quote](' + base + '/contact) or email info@noxstdio.com. We reply within 72 hours.',
  '## Policies',
  policies.map(([name, path]) => '- [' + name + '](' + base + path + ')').join('\n'),
].join('\n\n');

for (const [file, content] of [
  ['sitemap.xml', sitemap],
  ['llms-full.txt', full],
]) {
  const target = 'public/' + file;
  if (readFileSync(target, 'utf8').replaceAll('\r\n', '\n').trim() === content) continue;
  if (process.argv.includes('--check')) throw Error('Run npm run search to refresh ' + target);
  writeFileSync(target, content + '\n');
}
