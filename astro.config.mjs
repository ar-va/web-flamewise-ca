// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Pages stay pre-rendered unless they say `export const prerender = false` (the quote form's endpoint does).
  adapter: cloudflare({ imageService: 'passthrough' }),
  // No logins or sessions on this site: no KV namespace needed.
  session: false,
  security: { checkOrigin: true },
  // Jost, the body font (user 2026-12-17). Downloaded from Google Fonts at build time and served from the site itself,
  // with a size-matched fallback so text doesn't jump while it loads. Its licence (OFL) allows this.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Jost',
      cssVariable: '--font-jost',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
