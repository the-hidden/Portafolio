import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Rutas relativas: el mismo build funciona en GitHub Pages (/NOMBRE-REPO/),
  // Vercel, Netlify o cualquier hosting estático.
  // Es válido porque el sitio es de una sola página y no usa un router.
  base: './',
})
