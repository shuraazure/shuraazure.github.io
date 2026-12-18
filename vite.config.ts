import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Duplicates dist/index.html to 404.html and SPA sub-route directories so
 * direct deep links (/creative, /minimal, /resume, /arcade) serve HTTP 200 on GitHub Pages.
 */
function githubPagesSpaRoutes(): Plugin {
  return {
    name: 'github-pages-spa-routes',
    closeBundle() {
      const distDir = resolve(process.cwd(), 'dist');
      const indexHtml = resolve(distDir, 'index.html');
      if (!existsSync(indexHtml)) return;

      copyFileSync(indexHtml, resolve(distDir, '404.html'));

      for (const route of ['creative', 'minimal', 'resume', 'arcade']) {
        const routeDir = resolve(distDir, route);
        mkdirSync(routeDir, { recursive: true });
        copyFileSync(indexHtml, resolve(routeDir, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), githubPagesSpaRoutes()],
});
