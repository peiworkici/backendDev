import globals from 'globals';
import pluginJs from '@eslint/js';


/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    languageOptions: { 
      globals: globals.node,
      sourceType: 'module'
    },
    rules: {
      'no-undef': 'error',
      'semi': ['error', 'always'],
      'quotes': ['error', 'single', { 'avoidEscape': true }],
      'no-unused-vars': ['warn', { 'args': 'none' }],
      'no-var': 'error'
    }
  },
  pluginJs.configs.recommended,
];