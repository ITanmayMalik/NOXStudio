import fluidUnits from './fluid-units.mjs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [fluidUnits()] } },
  server: { hmr: process.env.DISABLE_HMR !== 'true' },
});
