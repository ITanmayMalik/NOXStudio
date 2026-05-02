import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-ui': ['framer-motion', 'lucide-react', 'motion'],
          'vendor-react': ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  server: {

    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
