# Zi'ang Tian — Academic Website

Personal academic website for Zi'ang Tian, PhD student in the Dipartimento di
Ingegneria dell'Informazione at Università degli Studi di Padova.

**Live site:** [ziangtianunipd.github.io](https://ziangtianunipd.github.io/)

## Research focus

- Deep learning
- Optimal control
- Intelligent and electrified vehicles

## Technology

The website is implemented with React, TypeScript, Vite, and responsive CSS.
GitHub Actions builds the application and publishes it to GitHub Pages whenever
the `main` branch changes.

## Local development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

The generated website is written to `dist/`.

## Project structure

```text
src/App.tsx       Website content and structure
src/styles.css    Visual design and responsive layout
public/           Portrait, CV, and social preview assets
.github/workflows/deploy.yml
                  GitHub Pages deployment workflow
```
