import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    watch: {
      // Bind-mounted volumes (e.g. Docker on macOS/Windows) don't always
      // propagate native fs events, so fall back to polling.
      usePolling: true,
    },
  },
})
