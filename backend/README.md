Backend (Express + TypeScript)
- Dev: cd backend && npm install && npm run dev
- Build: npm run build && npm start
- Env: copy .env.example to .env and adjust DATABASE_URL & JWT_SECRET
- In docker-compose we mount ./backend/uploads for local file storage (replace with S3 in prod)
