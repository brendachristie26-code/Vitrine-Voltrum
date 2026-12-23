import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativo: o site é servido na raiz do GitHub Pages (brendachristie26-code.github.io/Vitrine-Voltrum/)
// e o build (dist/) é publicado como raiz do deploy — './' garante que os assets resolvem
// corretamente tanto na raiz quanto se o repo for movido de path no futuro.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
  },
})
