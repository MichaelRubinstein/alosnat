import { defineConfig } from 'astro/config';
import proportional from './scripts/postcss-proportional.mjs';
export default defineConfig({
  site: 'https://alosnat.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  vite: { server: { host: '0.0.0.0' }, css: { postcss: { plugins: [proportional()] } } }
});
