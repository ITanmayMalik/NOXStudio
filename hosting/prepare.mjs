import { analyticsOrigins } from '../src/seoConfig.ts';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, mkdirSync, writeFileSync, cpSync } from 'node:fs';
import { styleHashes } from './styleHashes.ts';
import { categories } from '../src/quote.ts';

// Keep this separate from the Express build. The web host runs PHP, not Node.
const read = (path) => readFileSync(path, 'utf8');
// A new sitemap, photo or LLM document must also create a distinct release.
const build = createHash('sha256');
for (const file of readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => (entry.parentPath + '/' + entry.name).replaceAll('\\', '/'))
  .sort()) {
  build.update(file).update(createHash('sha256').update(readFileSync(file)).digest());
}
const release =
  'studio-' +
  build
    .update(read('hosting/htaccess.in'))
    .update(read('hosting/quote.php.in'))
    .update(JSON.stringify(categories))
    .digest('hex')
    .slice(0, 12);
const target = '.hostinger/' + release;
const hashes = styleHashes();
mkdirSync(target, { recursive: true });
cpSync('dist', target, { recursive: true });
writeFileSync(
  target + '/quote.php',
  read('hosting/quote.php.in').replace('__CATEGORIES__', () =>
    JSON.stringify(categories).replaceAll('$', '\\$'),
  ),
);
writeFileSync(
  '.hostinger/active.htaccess',
  read('hosting/htaccess.in')
    .replaceAll('__RELEASE__', release)
    .replaceAll('__ANALYTICS_ORIGINS__', analyticsOrigins.join(' '))
    .replace('__CSS_HASHES__', hashes.join(' ')),
);
console.log(release);
