// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  output: 'server', // or 'hybrid;
  adapter: netlify({ edgeMiddleware: false, }),
  vite: {
    plugins: [tailwindcss()]
  }
});