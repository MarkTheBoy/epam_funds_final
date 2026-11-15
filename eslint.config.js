const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: ['src/dist/**']
  },
  js.configs.recommended,
  {
    files: ['src/js/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: {
        ...globals.browser,
        products: 'writable',
        addToCart: 'readonly',
        card: 'readonly',
        getCart: 'readonly',
        loadProducts: 'readonly',
        productImage: 'readonly',
        productUrl: 'readonly',
        saveCart: 'readonly',
        showToast: 'readonly',
        stars: 'readonly',
        updateCartCount: 'readonly'
      }
    },
    rules: {
      // These scripts share globals because the site is intentionally framework-free.
      'no-redeclare': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }]
    }
  },
  {
    files: ['src/js/main.js'],
    rules: {
      // Shared helpers in main.js are consumed by the page scripts as globals.
      'no-unused-vars': 'off'
    }
  }
];
