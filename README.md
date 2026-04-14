# mern-backend

Express + MongoDB backend API.

## Setup

1. Install deps:

   ```bash
   npm install
   ```

2. Create `.env`:

   ```bash
   cp .env.example .env
   ```

3. Run dev server:

   ```bash
   npm run dev
   ```

## Health check

- `GET /api/health` → `{ "ok": true }`

