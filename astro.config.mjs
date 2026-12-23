// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Cambia esta URL si el portafolio pasa a otro dominio
  site: 'https://manueljauregui.vercel.app',
  // Las propuestas no van al mapa del sitio: tampoco deben salir en buscadores
  integrations: [sitemap({ filter: (page) => !page.includes('/proyectos/') })],
  // Prepara la página siguiente al acercar el cursor o tocar
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
});
