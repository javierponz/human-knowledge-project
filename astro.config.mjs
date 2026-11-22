import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://human-knowledge-project.technoir.cloud',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
