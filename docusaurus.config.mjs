import handbookPreset from '@safekick/docusaurus-preset'

export default handbookPreset.createConfig({
  title: 'SafeKick preset demo',
  url: 'https://saulodias-sk.github.io',
  baseUrl: '/',
  presets: [
    ['@safekick/docusaurus-preset', { pages: false }],
  ],
  themeConfig: {
    navbar: {
      title: 'Preset demo',
      items: [
        { position: 'left', label: 'Get started', to: '/get-started/' },
        { position: 'right', label: 'GitHub repository', href: 'https://github.com/saulodias-sk/sk-docusaurus-preset' },
      ],
    },
  },
})
