# Best Shop

Responsive multi-page suitcase e-shop built with semantic HTML, Sass, and vanilla JavaScript. Product data is loaded from `src/assets/data.json`; cart contents persist in browser `localStorage`.

## Prerequisites

- Node.js 18 or newer
- npm (included with Node.js)

## Install and run

From the project root, run:

```bash
npm install
npm run dev
```

`npm run dev` compiles the Sass entry points in `src/scss` into the matching files under `src/dist`, then starts a local static server for `src`. Open the address printed by the server (usually `http://localhost:3000`).

## Quality checks

Run `npm run lint` to check JavaScript with ESLint and Sass plus compiled CSS with Stylelint.
