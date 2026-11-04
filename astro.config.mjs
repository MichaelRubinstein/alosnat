import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://alosnat.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  vite: { server: { host: '0.0.0.0' } }
});
