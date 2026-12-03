// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tayfaldiafa.com',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always', format: 'directory' },
  compressHTML: true,
  // round 9: «الأزياء» became a section of /diyafa/ (no hidden page)
  redirects: { '/diyafa/azya': '/diyafa/#azya' },
  integrations: [sitemap({ filter: (u) => !/\/(links|404|diyafa\/azya)\/?$/.test(u) })],
  image: { responsiveStyles: false },
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  },
  server: { host: '0.0.0.0', port: 4321 },
});
