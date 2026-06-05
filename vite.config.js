import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { authPlugin } from './auth-plugin.js'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    authPlugin()
  ]
})
