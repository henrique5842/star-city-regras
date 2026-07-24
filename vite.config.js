import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' faz o site funcionar em qualquer pasta da hospedagem
// (raiz do domínio OU em /regras), sem precisar ajustar caminhos.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist' },
})
