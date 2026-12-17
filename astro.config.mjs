// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Pages stay pre-rendered unless they say `export const prerender = false` (the quote form's endpoint does).
  adapter: cloudflare({ imageService: 'passthrough' }),
  // No logins or sessions on this site: no KV namespace needed.
  session: false,
  security: { checkOrigin: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
