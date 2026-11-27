import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@schema': resolve(__dirname, 'schema'),
      '@data': resolve(__dirname, 'data'),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          decimal: ['decimal.js'],
        },
      },
    },
  },
  server: { port: 5173, open: true },
  preview: { port: 4173 },
});
