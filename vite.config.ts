import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/arc/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: true,
  },
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src/sw',
      filename: 'sw.ts',
      registerType: 'prompt',
      injectRegister: null,
      manifest: false,
      injectManifest: {
        // Emblems are part of the reading experience, so they are precached
        // with everything else. The full plates are not: they are ~860 KB of
        // artefact a reader opens deliberately, and an offline promise worth
        // keeping is one that does not cost a megabyte to make.
        globPatterns: ['**/*.{js,css,html,woff2,svg,png,webp,webmanifest}'],
        globIgnores: ['plates/**'],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
});
