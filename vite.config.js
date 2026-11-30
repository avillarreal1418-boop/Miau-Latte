
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Define el entorno de producción para React.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },

  build: {
    outDir: 'Public',
    emptyOutDir: false,

    lib: {
      entry: 'src/MenuReact.jsx',
      name: 'MiauReactMenu',
      formats: ['iife'],
      fileName: () => 'js/react-menu.js',
    },
  },
});