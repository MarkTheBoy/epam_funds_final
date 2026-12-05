# Best Shop
<img width="1897" height="911" alt="image" src="https://github.com/user-attachments/assets/807423ae-841a-485c-bb67-e8b126d55529" />
<img width="1722" height="903" alt="image" src="https://github.com/user-attachments/assets/63f42719-85a1-4f19-8a99-c29c8574dfa8" />
<img width="1897" height="912" alt="image" src="https://github.com/user-attachments/assets/32357bdb-a5b5-4a6f-975b-b9a6ef56dfd7" />





Responsive, multi-page suitcase e-shop built with semantic HTML, Sass, and vanilla JavaScript. Product data lives in `src/assets/data.json`; cart contents persist in browser `localStorage`.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)
- Git
- GitHub CLI (`gh`) for creating the GitHub repository and pushing from the terminal

## Run locally

Open a terminal in the project root and run:

```bash
npm install
npm run dev
```

The dev command compiles Sass from `src/scss` into `src/dist` and starts a local server for `src`. Open the local address printed in the terminal (usually `http://localhost:3000`). Press `Ctrl+C` to stop the server.

Other project commands:

```bash
npm run build  # compile Sass into src/dist
npm run lint   # run ESLint and Stylelint
```

## Commit changes

Check the files before staging, then commit from the project root:

```bash
git status
git add -A
git commit -m "Describe your changes"
```
