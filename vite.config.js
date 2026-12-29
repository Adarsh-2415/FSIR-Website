/* global process, Buffer */
import { statSync } from 'node:fs';
import path from 'node:path';
import tls from 'node:tls';
import { pathToFileURL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const localContactApiPlugin = (mode) => ({
  name: 'local-contact-api',
  configureServer(server) {
    // Include Windows/OS Root CAs (e.g., Norton Web/Mail Shield) in Node's TLS trust store during local dev
    if (typeof tls.getCACertificates === 'function' && typeof tls.setDefaultCACertificates === 'function') {
      tls.setDefaultCACertificates([
        ...tls.getCACertificates('default'),
        ...tls.getCACertificates('system'),
      ]);
    }

    server.middlewares.use('/api/contact', async (req, res, next) => {
      const urlPath = (req.url || '').split('?')[0];
      if (urlPath && urlPath !== '/') {
        return next();
      }

      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      const rawBody = Buffer.concat(chunks).toString('utf8');

      try {
        req.body = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        req.body = {};
      }

      const env = loadEnv(mode, process.cwd(), '');
      for (const key of ['GMAIL_USER', 'GMAIL_APP_PASSWORD', 'MAIL_TO']) {
        if (Object.prototype.hasOwnProperty.call(env, key)) {
          process.env[key] = env[key];
        }
      }

      const wrappedRes = {
        status(code) {
          res.statusCode = code;
          return wrappedRes;
        },
        json(payload) {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
          return wrappedRes;
        },
      };

      try {
        const contactPath = path.resolve(process.cwd(), 'api/contact.js');
        const mtime = statSync(contactPath).mtimeMs;
        const contactModuleUrl = `${pathToFileURL(contactPath).href}?t=${mtime}`;
        const mod = await import(contactModuleUrl);
        await mod.default(req, wrappedRes);
      } catch (err) {
        console.error('Local /api/contact error:', err);
        wrappedRes.status(500).json({ error: 'Failed to handle local contact API request.' });
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), localContactApiPlugin(mode)],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return undefined;
              if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) {
                return 'vendor-motion';
              }
              if (id.includes('gsap')) {
                return 'vendor-gsap';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (
                id.includes('react-router') ||
                id.includes('react-dom') ||
                /[\\/]react[\\/]/.test(id) ||
                /[\\/]scheduler[\\/]/.test(id)
              ) {
                return 'vendor-react';
              }
              return undefined;
            },
          },
        },
      },
}));
