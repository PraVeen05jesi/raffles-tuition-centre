import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function preloadFonts(): Plugin {
  return {
    name: 'preload-primary-fonts',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const targets = ['fraunces-latin-wght-normal', 'inter-latin-wght-normal'];
      const links: string[] = [];

      for (const fileName of Object.keys(ctx.bundle)) {
        if (fileName.endsWith('.woff2') && targets.some((t) => fileName.includes(t))) {
          links.push(
            `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/${fileName}" />`,
          );
        }
      }

      if (links.length === 0) return html;
      return html.replace('</head>', `${links.join('\n')}\n  </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadFonts()],
  build: {
    assetsInlineLimit: 0,
  },
});
