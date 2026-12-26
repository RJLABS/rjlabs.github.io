// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';

// https://starlight.astro.build/reference/configuration/
// Unified site:
//   - chetree.com marketing site content (default Indonesian at /, English at /en/)
//   - Chetree-GW OS end-user manual (Starlight docs: /manual/ Indonesian, /en/manual/ English)
export default defineConfig({
  site: 'https://rjlabs.github.io',
  output: 'static',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  redirects: {
    // Old docs locale URL (when Indonesian docs lived under /id/manual/)
    '/id': '/',
    '/id/manual': '/manual/',
  },
  integrations: [
    starlight({
      title: 'Chetree',
      description:
        'Chetree — solusi IoT & telemetri terintegrasi: AWLR, data logger, gateway, dan dashboard IoT untuk monitoring sungai, sumur pantau, serta aset indoor dan outdoor.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Bahasa Indonesia', lang: 'id' },
        en: { label: 'English', lang: 'en' },
      },
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      customCss: [
        './src/styles/custom.css',
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
      ],
      components: {
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'Chetree' },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#0b3d2e' },
        },
      ],
      sidebar: [
        {
          label: 'Panduan pengguna',
          translations: { en: 'End-user manual' },
          items: [
            {
              label: 'Manual Chetree-GW OS',
              translations: { en: 'Chetree-GW OS Manual' },
              slug: 'manual',
            },
          ],
        },
      ],
    }),
    mdx(),
  ],
});
