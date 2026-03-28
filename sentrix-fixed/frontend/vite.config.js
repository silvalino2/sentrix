import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/auth': {
        target: process.env.VITE_AUTH_URL || 'http://localhost:3001',
        changeOrigin: true,
      },
      '/api/transactions': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
      },
    }
  }
})
