import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Define el entorno de producción para React.
  define: {
    'process.env.NODE_ENV': '"production"',
    'process.env': '{"NODE_ENV":"production"}',
  },

  build: {
    // Guarda el archivo generado dentro de Public.
    outDir: 'Public',

    // Evita borrar las páginas e imágenes existentes.
    emptyOutDir: false,

    // Prepara MenuReact.jsx para usarlo en menu.html.
    lib: {
      entry: 'src/MenuReact.jsx',
      name: 'MiauReactMenu',
      formats: ['iife'],
      fileName: () => 'js/react-menu.js',
    },
  },
});