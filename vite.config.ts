import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Back to the standard plugin

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, 
  },
  build: {
    rolldownOptions: {
      input: 'index.html',
    },
    modulePreload: {
      polyfill: true
    },
    minify: 'oxc', // This tells Vite 8 to use ultra-fast Oxc to compress your project!
  }
})