// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';

/**
 * Open external links and PDFs from Markdown content in a new tab.
 */
function rehypeNewTab() {
  /** @param {any} tree */
  return (tree) => {
    /** @param {any} node */
    const visit = (node) => {
      if (node.type === 'element' && node.tagName === 'a') {
        const href = String(node.properties?.href ?? '');
        if (/^https?:\/\//.test(href) || /\.pdf(#|$)/.test(href)) {
          node.properties.target = '_blank';
          node.properties.rel = ['noopener', 'noreferrer'];
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

export default defineConfig({
  site: 'https://felixfabricius.github.io',

  // Stable short links (e.g. for the CV). Change the target here if pages move.
  redirects: {
    '/msc-thesis': '/projects/#msc-thesis',
  },

  markdown: {
    processor: unified({ rehypePlugins: [rehypeNewTab] }),
  },

  // Leave the redirect page and the Google verification file out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/msc-thesis') && !page.includes('google') })]
});