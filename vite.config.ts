import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El código fuente vive en app/. El build se escribe en la raíz del repo
// (index.html + assets/) para que GitHub Pages lo sirva directamente desde la rama.
export default defineConfig({
  root: 'app',
  plugins: [react()],
  base: './',
  build: {
    outDir: '..',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  }
});
