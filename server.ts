import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);
  const production = process.env.NODE_ENV === 'production' || process.argv.includes('--production');

  // Trust the reverse proxy (crucial for accurate IP rate limiting on cloud platforms)
  app.set('trust proxy', 1);

  // 1. Security Headers (Helmet)
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
          connectSrc: ["'self'", 'https:', 'wss:'],
          // Permit the parent company’s site preview.
          frameAncestors: [
            "'self'",
            'https://thenoxprojects.com',
            'https://www.thenoxprojects.com',
            'https://aistudio.google.com',
            'https://*.google.com',
          ],
        },
      },
      xFrameOptions: false,
      // Allow resource loading from different origins if needed
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      crossOriginEmbedderPolicy: false,
    }),
  );

  // 2. DOS / Rate Limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500, // Limit each IP to 500 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many requests from this IP, please try again later',
  });
  app.use(limiter);

  // 3. Content Negotiation and Markdown Routing for AI bots / LLMs
  app.use((req, res, next) => {
    const acceptHeader = req.headers.accept || '';
    const isMarkdownAccept = acceptHeader.toLowerCase().includes('text/markdown');
    const url = req.url.split('?')[0].toLowerCase();

    if (isMarkdownAccept || url.endsWith('.md')) {
      const getMarkdownPath = (filename: string) => {
        const distPath = path.join(process.cwd(), 'dist', filename);
        const publicPath = path.join(process.cwd(), 'public', filename);
        if (fs.existsSync(distPath)) {
          return distPath;
        }
        return publicPath;
      };

      if (
        url === '/' ||
        url === '/index.html' ||
        url.includes('/index.md') ||
        url.includes('/llms.txt')
      ) {
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        return res.sendFile(getMarkdownPath('llms.txt'));
      }

      if (url.startsWith('/portfolio') || url.includes('/llms-full.txt')) {
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        return res.sendFile(getMarkdownPath('llms-full.txt'));
      }

      // Default fallback markdown
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      return res.sendFile(getMarkdownPath('llms.txt'));
    }
    next();
  });

  // Gzip compression for all responses
  app.use(compression());

  // Development mode: use Vite middleware
  if (!production) {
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
