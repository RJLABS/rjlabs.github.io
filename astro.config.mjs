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
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'open-book',
          label: 'Docs',
          href: '/getting-started/introduction/',
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/RJLABS/c3coreThree',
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
          label: 'Start here',
          items: [
            { label: 'What is Chetree?', slug: 'getting-started/introduction' },
            { label: 'Quick start', slug: 'getting-started/quickstart' },
            { label: 'Flashing & OTA', slug: 'getting-started/flashing' },
            { label: 'Dashboard tour', slug: 'getting-started/dashboard' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Devices & channels', slug: 'guides/devices' },
            { label: 'Analog inputs', slug: 'guides/analog' },
            { label: 'Formulas', slug: 'guides/formulas' },
            { label: 'CSV storage', slug: 'guides/csv-storage' },
            { label: 'Sync & offline queue', slug: 'guides/sync' },
            { label: 'Telemetry formatting', slug: 'guides/telemetry' },
            { label: 'ThingsBoard integration', slug: 'guides/thingsboard' },
            { label: 'WireGuard VPN', slug: 'guides/wireguard' },
            { label: 'Firmware protection', slug: 'guides/firmware-protection' },
          ],
        },
        {
          label: 'Developer reference',
          items: [
            { label: 'Architecture', slug: 'development/architecture' },
            { label: 'Building firmware', slug: 'development/build' },
            { label: 'Gateway engine', slug: 'development/gateway-engine' },
            { label: 'Sync engine', slug: 'development/sync-engine' },
            { label: 'Testing & CI', slug: 'development/testing' },
            { label: 'Contributing', slug: 'development/contributing' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Console commands', slug: 'reference/commands' },
            { label: 'HTTP endpoints', slug: 'reference/endpoints' },
            { label: 'Glossary', slug: 'reference/glossary' },
          ],
        },
      ],
    }),
  ],
});
