import { defineConfig } from 'vite';
import { cloudflare } from '@cloudflare/vite-plugin';
import { whop } from '@whop/cli/vite';

// The media files live in ./site and are copied as-is into dist/client.
// server/index.js serves them (zimansites.com fetches them from here).
export default defineConfig({
  publicDir: 'site',
  environments: {
    client: { build: { outDir: 'dist/client' } },
    ssr: { build: { outDir: 'dist/server' } }
  },
  plugins: [cloudflare({ viteEnvironment: { name: 'ssr' } }), whop()]
});
