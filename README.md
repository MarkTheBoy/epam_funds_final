# Best Shop
<img width="1897" height="911" alt="image" src="https://github.com/user-attachments/assets/807423ae-841a-485c-bb67-e8b126d55529" />
<img width="777" height="878" alt="image" src="https://github.com/user-attachments/assets/c49835e3-8fc9-4dd4-a041-e28673201d18" />
<img width="750" height="908" alt="image" src="https://github.com/user-attachments/assets/7810513d-f600-40a7-9489-fc5849301e8a" />
<img width="805" height="902" alt="image" src="https://github.com/user-attachments/assets/08a0025b-36fc-49cd-88f4-7a75ca7ea677" />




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
