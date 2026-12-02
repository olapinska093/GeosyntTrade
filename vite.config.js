import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// W trybie dev API działa na porcie 3001 (node server/index.js), Vite przekazuje do niego /api i /uploads.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
      '/uploads': 'http://localhost:3001',
    },
  },
})
