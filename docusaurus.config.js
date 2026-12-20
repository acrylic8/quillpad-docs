// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Quillpad Help',
  tagline: 'A practice docs site with invented content',
  url: 'https://acrylic8.github.io',
  baseUrl: '/quillpad-docs/',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', { docs: { routeBasePath: '/', sidebarPath: './sidebars.js' }, blog: false, theme: {} }],
  ],
  themeConfig: { navbar: { title: 'Quillpad Help' } },
};
module.exports = config;
