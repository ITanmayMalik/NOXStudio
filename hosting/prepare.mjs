import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync, cpSync } from 'node:fs';
import { categories } from '../src/quote.ts';

// Keep this separate from the Express build. The web host runs PHP, not Node.
const read = (path) => readFileSync(path, 'utf8');
const release = 'studio-' + createHash('sha256')
  .update(read('dist/index.html'))
  .update(read('hosting/quote.php.in'))
  .update(JSON.stringify(categories))
  .digest('hex').slice(0, 12);
const target = '.hostinger/' + release;
const css = read('dist/index.html').match(/<style>([\s\S]*?)<\/style>/)?.[1];
if (!css) throw Error('Build with npm run build first');
const hash = createHash('sha256').update(css).digest('base64');
mkdirSync(target, { recursive: true });
cpSync('dist', target, { recursive: true });
writeFileSync(target + '/quote.php', read('hosting/quote.php.in').replace('__CATEGORIES__', () =>
  JSON.stringify(categories).replaceAll('$', '\\$')
));
writeFileSync('.hostinger/active.htaccess', read('hosting/htaccess.in')
  .replaceAll('__RELEASE__', release).replace('__CSS_HASH__', hash));
console.log(release);
