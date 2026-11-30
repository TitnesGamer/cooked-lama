import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    root: path.resolve(import.meta.dirname, 'website'),
    publicDir: path.resolve(import.meta.dirname, 'public'),
    build: {
      outDir: path.resolve(import.meta.dirname, 'dist'),
      emptyOutDir: true,
    },
    plugins: [
      {
        name: 'rewrite-open-route-dev',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url && /^\/open\/?(\?|$)/.test(req.url)) {
              req.url = req.url.replace(/^\/open\/?/, '/open.html');
            }
            next();
          });
        },
      },
      {
        name: 'copy-website-static-files',
        apply: 'build',
        closeBundle(error) {
          if (error) return;
          const srcDir = path.resolve(import.meta.dirname, 'website');
          const distDir = path.resolve(import.meta.dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          for (const file of ['open.html', 'open.js']) {
            const from = path.join(srcDir, file);
            const to = path.join(distDir, file);
            if (fs.existsSync(from)) {
              fs.copyFileSync(from, to);
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
