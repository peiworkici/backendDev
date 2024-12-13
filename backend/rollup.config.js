import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';

export default {
  input: 'src/server.js',
  output: {
    file: 'build/server.js', // Fichier de sortie
    format: 'es', 
  },
  plugins: [
    resolve(), // Résout les imports de modules Node.js
    commonjs(), // Support pour les modules CommonJS
    json(), // Support pour les fichiers JSON
  ],
};
