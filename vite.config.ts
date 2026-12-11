import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Префікс репозиторію на GitHub Pages: https://<user>.github.io/yalivets-demo/
export default defineConfig({
  plugins: [react()],
  base: '/yalivets-demo/',
})
