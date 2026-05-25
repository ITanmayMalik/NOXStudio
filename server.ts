import express from "express";
import compression from "compression";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust the reverse proxy (crucial for accurate IP rate limiting on cloud platforms)
  app.set('trust proxy', 1);

  // 1. Security Headers (Helmet)
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
        connectSrc: ["'self'", "https:", "wss:"],
        // Allow AI Studio framing if needed, plus local
        frameAncestors: ["'self'", "https://aistudio.google.com", "https://*.google.com"], 
      },
    },
    // Allow resource loading from different origins if needed
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
  }));

  // 2. DOS / Rate Limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500, // Limit each IP to 500 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: "Too many requests from this IP, please try again later"
  });
  app.use(limiter);

  // 3. Content Negotiation and Markdown Routing for AI bots / LLMs
  app.use((req, res, next) => {
    const acceptHeader = req.headers.accept || "";
    const isMarkdownAccept = acceptHeader.toLowerCase().includes("text/markdown");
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

      if (url === '/' || url === '/index.html' || url.includes('/index.md') || url.includes('/llms.txt')) {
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

  // 3. Set custom headers before static files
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
    
    // Set caching rules for production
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
        }
      });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
