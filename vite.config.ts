import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relativa: funciona igual en GitHub Pages (/nombre-del-repo/) y en local.
export default defineConfig({
  base: './',
  plugins: [react()],
})
