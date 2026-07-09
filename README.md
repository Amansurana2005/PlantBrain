# PlantBrain

PlantBrain is a Vite + React + TypeScript app with a Node/Express backend exposed through Vercel serverless functions.

## Tech Stack

- Frontend: React 18, TypeScript, Vite, Tailwind
- Backend: Express API (`/api/*`) with in-memory seeded data
- Deploy: Vercel (GitHub auto-deploy on `main`)

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start frontend:

```bash
npm run dev
```

3. (Optional) Start backend locally:

```bash
npm run dev:server
```

## Production Build

```bash
npm run build
npm run build:server
```

## Environment Variables

Create `.env.local` from `.env.example`.

- `VITE_API_BASE_URL`:
  - Default: `/api` (recommended for Vercel)
  - For local backend on port 3001: `http://localhost:3001/api`

## API

Important endpoints:

- `GET /api/health`
- `GET /api/summary`
- `GET /api/equipment`
- `GET /api/batches`
- `GET /api/safety/observations`
- `POST /api/safety/observations`
- `GET /api/work-orders`
- `PATCH /api/work-orders/:id`
- `GET /api/investigations`
- `POST /api/investigations`

## Deployment

Push to `main` and Vercel will deploy automatically from GitHub.

Current production alias:

- `https://plant-brain-zeta.vercel.app`
