import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Necessário para publicar em GitHub Pages num repositório (ex: usuario.github.io/lumma)
  // Troque '/lumma/' pelo nome real do seu repositório, ou use '/' se for um domínio próprio.
  base: '/lumma.TIAW/',
  plugins: [react(), tailwindcss()],
})
