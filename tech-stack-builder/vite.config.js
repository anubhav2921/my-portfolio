import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'js/tech-stack.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'css/tech-stack.css';
          }
          return 'assets/tech-stack-[name]-[hash][extname]';
        },
        chunkFileNames: 'js/tech-stack-[name]-[hash].js',
      },
    },
  },
});
