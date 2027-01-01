import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import generouted from '@generouted/react-router/plugin'
import { cloudflare } from '@cloudflare/vite-plugin'
import { deepspaceBuild } from 'deepspace/build'

export default defineConfig({
  // deepspaceBuild() carries the SDK-owned build wiring: the app-id define, the
  // client dedupe list, and removal of the preview `.dev.vars` the Cloudflare
  // plugin drops beside the built worker.
  plugins: [
    react(),
    generouted(),
    // Applies the app's static headers and redirects in local runs too.
    cloudflare({ experimental: { headersAndRedirectsDevModeSupport: true } }),
    deepspaceBuild({ appDir: fileURLToPath(new URL('.', import.meta.url)) }),
  ],
  resolve: {
    dedupe: ['react', 'react-dom', 'better-auth'],
  },
  optimizeDeps: {
    // Client components only, so worker modules (actions, cron) stay out.
    // Dev-only; `vite build` ignores optimizeDeps.
    entries: ['./index.html', './src/**/*.tsx'],
  },
})
