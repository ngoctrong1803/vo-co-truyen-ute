import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        activities: fileURLToPath(new URL('./hoat-dong.html', import.meta.url)),
        training: fileURLToPath(new URL('./lo-trinh-tap-luyen.html', import.meta.url)),
      },
    },
  },
})
