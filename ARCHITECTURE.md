# Architecture (MVP)

Components:
- Frontend: Next.js (React) — form + map (Leaflet). Public pages: list reports, submit report.
- Backend: Node.js + Express (TypeScript) — REST API with JWT auth, file upload, Postgres/PostGIS DB access.
- Database: PostgreSQL + PostGIS — store reports with geometry (Point) for spatial queries.
- Storage: Local uploads for dev; planned S3 for production (LocalStack provided for dev).
- Dev infra: docker-compose to run DB, backend, frontend, localstack, adminer.

Notes & next steps:
- Replace local file storage with S3 (aws-sdk v3) and set S3 credentials in env.
- Add migrations tool (e.g., node-pg-migrate or Flyway).
- Harden auth, add role-based access & password reset.
- Add tests, CI/CD, and monitoring (Prometheus/Grafana).
