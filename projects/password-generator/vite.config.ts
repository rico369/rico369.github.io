import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // Stable file names so the hand-written index.html (SEO tags + schema) can reference them.
    rollupOptions: {
      input: 'app.html',
      output: { entryFileNames: 'assets/app.js', assetFileNames: 'assets/app[extname]' },
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
