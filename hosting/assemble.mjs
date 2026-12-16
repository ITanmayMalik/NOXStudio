// Lays out what the web host publishes: the release folder plus the root .htaccess.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

rmSync('dist-site', { recursive: true, force: true });
mkdirSync('dist-site');
for (const name of readdirSync('.hostinger').filter((name) => name.startsWith('studio-')))
  cpSync('.hostinger/' + name, 'dist-site/' + name, { recursive: true });
cpSync('.hostinger/active.htaccess', 'dist-site/.htaccess');
