# Portfolio Server

Minimal Express + TypeScript + Mongoose backend for the portfolio project.

Quick start

1. Copy `.env.example` to `.env` and update values if needed.
2. Install dependencies:

```bash
cd server
pnpm install
```

3. Start dev server:

```bash
pnpm dev
```

The server will run on the port in `.env` (default 4000).

Endpoints
- POST /api/auth/register
- POST /api/auth/login
- CRUD under /api/skills, /api/tools, /api/experiences, /api/education (protected)

This is a minimal scaffold. You should rotate secrets and secure the database credentials for production.
