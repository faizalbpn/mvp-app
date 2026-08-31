# MVP Scaffold

Overview
- Next.js frontend (3000)
- Express backend (4000)
- Postgres + PostGIS (5432)
- Adminer (8080)

Quickstart (with Docker)
1. Copy env files:
   - cp backend/.env.example backend/.env
2. Start services:
   - docker-compose up --build
3. Wait for DB to initialize (migrations run from docker-entrypoint-initdb.d).
4. Open:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000/api
   - Adminer: http://localhost:8080 (connect to postgres/postgres/appdb)

Local dev (without Docker)
- Backend:
  - cd backend && npm install
  - copy .env.example to .env and point DATABASE_URL to local Postgres
  - npm run dev
- Frontend:
  - cd frontend && npm install
  - npm run dev

Notes
- Current file storage is local (backend/uploads). Replace with S3 in production.
- Use strong JWT_SECRET in production.
