import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5050,
    allowedHosts: [
      '0954a0f5a6ba.ngrok-free.app' 
    ]
  }
})
