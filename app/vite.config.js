import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// StonkBell — Vite + React. No server-side secrets. The Worker proxy URL
// and the contract address are public config supplied via VITE_ env vars.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Local dev: forward /api to the Worker when VITE_WORKER_URL is set
      // in .env.local. In production the Worker URL is used directly.
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
