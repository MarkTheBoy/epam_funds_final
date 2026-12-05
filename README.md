# Best Shop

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

## Create the GitHub repository and push

1. Install GitHub CLI, then sign in once:

   ```bash
   gh auth login
   ```

2. Create a private repository named `epam_funds_final` from this project and push the current branch and its commits:

   ```bash
   gh repo create epam_funds_final --private --source=. --remote=github --push
   ```

3. Push later commits with:

   ```bash
   git push github main
   ```

The repository includes the project source, assets, Sass, compiled CSS, package files, and documentation. Local editor workspace files are excluded from Git.
