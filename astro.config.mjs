import { copyFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import rehypeExternalLinks from 'rehype-external-links';
import { remarkGatsbyCodeMeta } from './src/utils/remark-gatsby-code-meta.js';
import { remarkMermaid } from './src/utils/remark-mermaid.js';

/** Copy dir/index.html to dir.html so Gatsby-style links without a trailing slash resolve. */
function htmlWithoutTrailingSlash() {
  return {
    name: 'html-without-trailing-slash',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);

        async function walk(folder) {
          for (const entry of await readdir(folder, { withFileTypes: true })) {
            if (!entry.isDirectory() || entry.name.startsWith('_')) {
              continue;
            }

            const full = join(folder, entry.name);
            await walk(full);
            await copyFile(join(full, 'index.html'), `${full}.html`).catch(() => {});
          }
        }

        await walk(root);
      },
    },
  };
}

export default defineConfig({
  site: 'https://andrewstevens.dev',
  trailingSlash: 'ignore',
  integrations: [react(), htmlWithoutTrailingSlash()],
  markdown: {
    shikiConfig: {
      theme: 'solarized-light',
    },
    remarkPlugins: [remarkGatsbyCodeMeta, remarkMermaid],
    rehypePlugins: [[rehypeExternalLinks, { target: '_blank' }]],
  },
});
