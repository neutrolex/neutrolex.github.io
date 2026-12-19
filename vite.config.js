import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Sitio de usuario en GitHub Pages (neutrolex.github.io): se sirve desde la raíz.
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // El 3D va en su propio archivo para que el resto de la página cargue primero.
        manualChunks(id) {
          if (/node_modules[\\/](three|@react-three|postprocessing)/.test(id)) return 'three'
        },
      },
    },
  },
})
