import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://dr-thefar.github.io',
  base: '/castom-ily',
  integrations: [tailwind({ applyBaseStyles: false })],
  server: { host: true, port: 4400 },
});
