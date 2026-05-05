import express from "express";
import compression from "compression";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Set headers before static files
  app.use((req, res, next) => {
    const url = req.url.split('?')[0];
    if (url.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/i)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Expires', new Date(Date.now() + 31536000000).toUTCString());
    }
    next();
  });

  // Gzip compression for all responses
  app.use(compression());

  // Development mode: use Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: Serve static files with efficient cache headers
    const distPath = path.join(process.cwd(), 'dist');
    
    // Set headers for all requests
    app.use((req, res, next) => {
      const url = req.url.split('?')[0];
      const isStatic = url.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/i);
      
      if (isStatic) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('Expires', new Date(Date.now() + 31536000000).toUTCString());
      } else if (url.endsWith('.html') || url === '/' || !url.includes('.')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
      }
      
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'SAMEORIGIN');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
      next();
    });

    // Cache static assets
    app.use(express.static(distPath, {
      maxAge: '1y', 
      immutable: true,
      index: false
    }));

    // Fallback for SPA routes
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'), {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'X-Content-Type-Options': 'nosniff'
        }
      });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
