import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

// The studio and each sandboxed preview have one build-time stylesheet.
// Hash only those styles so script and inline-style restrictions stay in place.
export function styleHashes() {
  const pages = [
    'dist/index.html',
    ...readdirSync('dist/samples', { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => 'dist/samples/' + entry.name + '/index.html'),
  ];
  return pages.map((file) => {
    const css = readFileSync(file, 'utf8').match(/<style>([\s\S]*?)<\/style>/)?.[1];
    if (!css) throw Error('Missing built CSS in ' + file + '. Run npm run build.');
    const hash = createHash('sha256').update(css.replace(/\r\n?/g, '\n')).digest('base64');
    return "'sha256-" + hash + "'";
  });
}
