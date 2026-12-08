---
sidebar_position: 2
---

# Use the Docusaurus preset

The [preset repository](https://github.com/saulodias-sk/sk-docusaurus-preset) provides the SafeKick logos, favicon, light and dark palettes, local search, and Mermaid support. Each handbook supplies its own pages and navigation.

## Install from GitHub

Use Node.js 24, Docusaurus 3.10.2, and React 19.2.0. For a new handbook, create a folder and run `npm init -y`, then install the site dependencies from that folder:

```sh
npm install --save-exact @docusaurus/core@3.10.2 react@19.2.0 react-dom@19.2.0
```

From your Docusaurus site folder, install the same preset revision used in this demo:

```sh
npm install "@safekick/docusaurus-preset@https://github.com/saulodias-sk/sk-docusaurus-preset/archive/8007c64651df47fc10406892a11a1f8631fef9f9.tar.gz"
```

npm downloads the archive directly from GitHub and records its checksum in `package-lock.json`. Commit `package.json` and `package-lock.json` so other builds install the same revision.

## Configure your handbook

Create `docusaurus.config.mjs` in your site folder. In an existing site, replace its `classic` preset entry with the SafeKick preset while keeping the site's content and sidebar settings.

```js
import handbookPreset from '@safekick/docusaurus-preset'

export default handbookPreset.createConfig({
  title: 'Project handbook',
  url: 'https://docs.example.com',
  baseUrl: '/',
  presets: [
    ['@safekick/docusaurus-preset', { pages: false }],
  ],
  themeConfig: {
    navbar: { title: 'Project handbook' },
  },
})
```

Set `url` to your hosting origin and `baseUrl` to the site path, such as `/handbook/` if it lives under a subpath. Put your Markdown pages in `docs/`. To make one the homepage, add `slug: /` to its front matter.

## Preview and build

```sh
npx docusaurus start
npx docusaurus build
```

Stop the preview server before running the build. Publish the generated `build/` directory with your static site host.
