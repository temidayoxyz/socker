import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/socker/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        bars: resolve(__dirname, 'bars.html'),
        story: resolve(__dirname, 'story.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
