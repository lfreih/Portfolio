// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://lucie-freihaut.fr',

  vite: {
    plugins: [tailwindcss()],
  },

  redirects: {
    '/cv': '/pdf/CV_Lucie_Freihaut.pdf',
  },
});