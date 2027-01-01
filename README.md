# The Engineering World

An interactive 3D portfolio for Juan Navarrete. Explore a minimal futuristic city, meet the abstract player character, and discover career, infrastructure, and AI engineering stations.

## Stack

- React + TypeScript + Vite
- Three.js through React Three Fiber
- Drei, Zustand, and Lucide
- GitHub Pages deployment through GitHub Actions

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The Vite base path is configured for the GitHub Pages project site at `/homepage/`. Pushes to `main` build the app and deploy the `dist/` directory.
