// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://starlight.astro.build/reference/configuration/
export default defineConfig({
  // User site: https://rjlabs.github.io
  // If you ever move this to a project repo (e.g. /chetree-docs), update `site`
  // and add `base: '/chetree-docs'` so asset URLs keep resolving.
  site: 'https://rjlabs.github.io',
  integrations: [
    starlight({
      title: 'Chetree',
      description:
        'Chetree — solusi IoT & telemetri terintegrasi: AWLR, data logger, gateway, dan dashboard IoT untuk monitoring sungai, sumur pantau, serta aset indoor dan outdoor.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        id: { label: 'Bahasa Indonesia', lang: 'id' },
      },
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/RJLABS/rjlabs.github.io',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/RJLABS/rjlabs.github.io/edit/main/',
      },
      customCss: [
        './src/styles/custom.css',
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
      ],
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
          label: 'End-user manual',
          translations: { id: 'Panduan pengguna' },
          items: [
            {
              label: 'Chetree-GW OS Manual',
              translations: { id: 'Manual Chetree-GW OS' },
              slug: 'manual',
            },
          ],
        },
      ],
    }),
  ],
});
