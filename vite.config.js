import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))

/* /admin no es un archivo: lo resuelve el router del navegador (src/App.jsx),
   y el build genera un único index.html. Entrar directo a /admin hace que
   cualquier host estático devuelva 404 antes de que el JS llegue a cargar.

   Emitir una copia del index en dist/admin/index.html lo resuelve sin
   depender de configuración del servidor (rewrites, fallbacks, redirects),
   que cambia según dónde se despliegue. Las rutas del HTML son absolutas
   (/assets/…), así que la copia funciona igual desde un subdirectorio. */
function emitAdminEntry() {
  return {
    name: 'emit-admin-entry',
    apply: 'build',
    closeBundle() {
      const index = path.join(ROOT, 'dist', 'index.html')
      if (!fs.existsSync(index)) return
      const adminDir = path.join(ROOT, 'dist', 'admin')
      fs.mkdirSync(adminDir, { recursive: true })
      fs.copyFileSync(index, path.join(adminDir, 'index.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), emitAdminEntry()],
  server: {
    proxy: {
      // The admin API and uploaded images live on the Express server.
      '/api': 'http://localhost:3001',
      '/uploads': 'http://localhost:3001',
    },
  },
})
