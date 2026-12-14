import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { styleHashes } from './hosting/styleHashes.ts';
import { quoteRoute } from './quotes.ts';
import path from 'path';
import fs from 'fs';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);
  const production = process.env.NODE_ENV === 'production' || process.argv.includes('--production');

  const proxy = process.env.TRUST_PROXY || 'loopback';
  app.set('trust proxy', proxy);
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: production ? ["'self'"] : ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", ...(production ? styleHashes() : ["'unsafe-inline'"])],
          fontSrc: ["'self'"],
          imgSrc: ["'self'", 'data:'],
          connectSrc: production ? ["'self'"] : ["'self'", 'ws:'],
          frameAncestors: ["'self'", 'https://thenoxprojects.com', 'https://www.thenoxprojects.com'],
          baseUri: ["'none'"],
          objectSrc: ["'none'"],
          formAction: ["'self'"],
          upgradeInsecureRequests: null,
        },
      },
      xFrameOptions: false,
      strictTransportSecurity: production ? { maxAge: 31536000, includeSubDomains: false } : false,
    }),
  );
  app.use((req, res, next) => {
    res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    if (req.path.endsWith('.xml')) {
      res.set(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; object-src 'none'",
      );
    }
    const local =
      ['localhost', '127.0.0.1', '[::1]'].includes(req.hostname) &&
      ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress || '') &&
      !req.get('x-forwarded-for');
    if (production && !local) {
      if (!['www.noxstdio.com', 'noxstdio.com'].includes(req.hostname)) {
        res.sendStatus(400);
        return;
      }
      if (!req.secure) {
        if (!['GET', 'HEAD'].includes(req.method)) {
          res.sendStatus(403);
          return;
        }
        res.redirect(308, 'https://www.noxstdio.com' + req.originalUrl);
        return;
      }
    }
    next();
  });

  // Scripted previews have opaque origins. Only expose their static assets.
  app.get('/scrollbars.css', (_req, res, next) => {
    res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    next();
  });
  app.use('/samples', (req, res, next) => {
    if (/^\/[a-z]+\/[a-z0-9-]+\.(woff2|webp|svg|css|js)$/.test(req.path)) {
      res.set('Cross-Origin-Resource-Policy', 'cross-origin');
      if (req.path.endsWith('.woff2')) res.set('Access-Control-Allow-Origin', '*');
    }
    next();
  });

  // 2. DOS / Rate Limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500,
    // A portfolio visit loads many pictures and embedded site files.
    // Static reads should not consume the page and API request budget.
    skip: (req) =>
      (req.method === 'GET' || req.method === 'HEAD') &&
      /^\/(?:assets\/|work\/|samples\/[a-z]+\/)?[\w.-]+\.(?:avif|webp|png|ico|svg|woff2|css|js)$/.test(
        req.path,
      ),
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many requests from this IP, please try again later',
  });
  app.use(limiter);
  app.use('/api/quote', quoteRoute());
  app.use('/api', (_req, res) => {
    res.sendStatus(404);
  });

  app.get(
    [
      '/portfolio/stats-tracker',
      '/portfolio/website-redesign',
      '/portfolio/website-redesign/preview',
      '/samples/nodal/index.html',
    ],
    (_req, res) => res.redirect(308, '/portfolio'),
  );

  // Keep sitemaps, robots and explicit LLM files independent of content negotiation.
  app.use((req, res, next) => {
    if (!['GET', 'HEAD'].includes(req.method)) return next();
    const route = req.path.toLowerCase().replace(/\/$/, '');
    const home = !route || route === '/index.html' || route === '/index.md';
    const page =
      /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(route) &&
      fs.existsSync(path.join('dist', route, 'index.html'));
    if (!home && !page) return next();
    res.vary('Accept');
    if (route !== '/index.md' && !/(^|,)\s*text\/markdown([,;]|$)/i.test(req.get('Accept') ?? ''))
      return next();
    const file = home ? 'llms.txt' : 'llms-full.txt';
    res.type('text/markdown; charset=utf-8');
    return res.sendFile(path.resolve(production ? 'dist' : 'public', file));
  });

  // Gzip compression for all responses
  app.use(compression());

  // Development mode: use Vite middleware
  if (!production) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: Serve static files with efficient cache headers
    const distPath = path.join(process.cwd(), 'dist');

    app.use(
      express.static(distPath, {
        redirect: false,
        index: false,
        setHeaders(res, file) {
          if (file.startsWith(path.join(distPath, 'assets') + path.sep)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      }),
    );

    app.get('*', (req, res) => {
      const route = req.path.toLowerCase().replace(/\/$/, '');
      const file = /^\/[a-z0-9/-]+$/.test(route) ? path.join(distPath, route, 'index.html') : '';
      const page = !route ? path.join(distPath, 'index.html') : file;
      if (page && fs.existsSync(page)) return res.sendFile(page);
      res.status(404).sendFile(path.join(distPath, '404.html'));
    });
  }

  app.listen(PORT, process.env.BIND_HOST || '127.0.0.1', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
