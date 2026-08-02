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
})
