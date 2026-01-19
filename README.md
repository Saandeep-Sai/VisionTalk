# VisionTalk — Frontend (React + Vite)

VisionTalk is a lightweight React frontend built with Vite. It provides a simple UI to interact with a backend that performs image analysis, conversational chat, music generation, storytelling and navigation guidance. This repository contains the frontend application that communicates with backend endpoints to deliver the VisionTalk experience.

## Quick summary

- Framework: React 19 (functional components)
- Build tool: Vite
- HTTP client: axios
- Dev proxy: configured in `vite.config.js` (maps `/api` to `http://localhost:8000`)

This README documents how to run the project locally, what the frontend expects from the backend, and other useful details.

## Features implemented in the UI

- Image upload and automatic description (POST /upload)
- Conversational chat (POST /chat)
- Music generation / playback (POST /generate-music)
- Story generation (POST /storytelling)
- Navigation guidance (POST /navigation)

The UI components live in `src/App.jsx` and call the above endpoints using `axios` with relative paths.

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm or pnpm

## Install

Open a terminal in the project root (`d:\VisionTalk\vision-talk-frontend`) and run:

```powershell
npm install
```

## Available scripts

The project `package.json` includes these scripts:

- `npm run dev` — Start Vite dev server (HMR)
- `npm run build` — Build production assets (output: `dist/`)
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the codebase

Examples (PowerShell):

```powershell
npm run dev
npm run build
npm run preview
```

## Development notes / backend integration

- The frontend's `src/App.jsx` uses axios to call endpoints like `/upload`, `/chat`, `/generate-music`, `/storytelling`, and `/navigation`.
- `vite.config.js` includes a dev proxy mapping for `/api` to `http://localhost:8000`. Two practical options to make the frontend work with your backend:
  1.  Prefix your backend routes with `/api` (e.g. POST `/api/upload`) and keep the proxy as-is.
  2.  Update the frontend axios base URL (or add an environment variable `VITE_API_BASE`) so calls are routed to the backend host/port.

Recommended simple change (optional): set VITE_API_BASE in `.env` and use it as axios base URL:

```
VITE_API_BASE=http://localhost:8000
```

and in code:

```js
axios.post(import.meta.env.VITE_API_BASE + "/upload", formData);
```

## File structure (important files)

- `index.html` — Vite entry HTML
- `vite.config.js` — Vite configuration (includes `/api` proxy)
- `package.json` — scripts & dependencies
- `src/main.jsx` — React app bootstrap
- `src/App.jsx` — Main UI and axios calls to backend
- `src/index.css`, `src/App.css` — Basic styling
- `public/` — static assets

## Dependencies (high level)

From `package.json`:

- react, react-dom
- axios
- dev: vite, @vitejs/plugin-react, eslint and friends

## How the UI behaves

- Image Upload: user selects a file, `App.jsx` sends FormData to `/upload` with `language=en` and expects a `description` in the response JSON.
- Chat: posts `{ message, language }` to `/chat` and expects `{ response }`.
- Music: posts `{ culture, language }` to `/generate-music` and expects `{ audio_url }` which is used as an `<audio>` source.
- Storytelling: posts `{ choice, language }` to `/storytelling` and expects `{ story_prompt }`.
- Navigation: posts `{ language }` to `/navigation` and expects `{ guidance }`.

If your backend returns different field names update `src/App.jsx` accordingly.

## Linting

ESLint is configured as a dev dependency. Run:

```powershell
npm run lint
```

Fix lint issues or extend configuration as needed.

## Suggestions & next steps

- Add a `.env` or `.env.local` and wire `VITE_API_BASE` for flexible backend targets.
- Add TypeScript for type-safety and better editor support (project already includes `@types/react` in dev deps).
- Add unit / integration tests (Jest, Vitest or React Testing Library).
- Add a CI workflow (GitHub Actions) to run lint and build on push/pull requests.
- Add a license and contributors section.

## What I checked to produce this README

- `package.json` — scripts and deps
- `vite.config.js` — dev proxy configuration (`/api -> http://localhost:8000`)
- `src/App.jsx` and `src/main.jsx` — UI components and axios usage; confirms expected backend endpoints and response fields

If you want, I can:

- Add a `.env.example` showing `VITE_API_BASE`
- Update `src/App.jsx` to read axios base URL from `import.meta.env.VITE_API_BASE` (non-breaking change)
- Add a minimal GitHub Actions workflow that lints and builds on push/pull requests

---

If you'd like any of the follow-ups above, tell me which and I'll implement them next.
