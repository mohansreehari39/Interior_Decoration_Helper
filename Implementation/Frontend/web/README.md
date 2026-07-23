# web

The main web app.

Responsibilities:

- Floor-plan upload UI (image/PDF + optional north-direction input) —
  currently a stub; every new project opens a placeholder room until the
  parsing backend exists
- 3D walkthrough viewer: loads the scene and supports both first-person
  walk (pointer-lock + WASD) and orbit/dollhouse camera
- Screenshot and video (walkthrough) capture, downloadable from the browser
- Dimension list per project (item name + width/height/depth in cm) to hand
  off to an interior designer
- Local persistence: projects are saved to `localStorage` and can be
  exported/imported as `.json`
- Object library browser and drag-and-drop placement editor (Milestone 3 —
  currently a placeholder panel)

Stack: Vite, React, TypeScript, react-three-fiber, `@react-three/drei`,
zustand, react-router-dom.

## Getting started

Requires Node.js (LTS). If you don't have it, install via
[nvm](https://github.com/nvm-sh/nvm):

```
nvm install --lts
```

Then, from this directory:

```
npm install
npm run dev
```

This starts the Vite dev server (default [http://localhost:5173](http://localhost:5173))
with hot reload. Open that URL in a browser.

Other scripts:

```
npm run build     # type-check and produce a production build in dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```
