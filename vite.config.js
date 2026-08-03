import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Bind to the LAN too, so the page can be opened on a real phone.
    host: true,
    allowedHosts: ['.trycloudflare.com', '.loca.lt'],
  },
  build: {
    // Terms and Privacy are separate static pages, not client-side routes -
    // no router dependency needed for two pages that never need SPA
    // navigation between them and the landing page.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        terms: resolve(import.meta.dirname, 'terms/index.html'),
        privacy: resolve(import.meta.dirname, 'privacy/index.html'),
      },
    },
  },
})
