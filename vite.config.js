import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [tailwindcss()],

  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ejercicio2: resolve(__dirname, 'html/ejercicio2.html'),
        ejercicio3: resolve(__dirname, 'html/ejercicio3.html'),
        ejercicio4: resolve(__dirname, 'html/ejercicio4.html'),
        ejercicio5: resolve(__dirname, 'html/ejercicio5.html'),
      },
    },
  },
})
