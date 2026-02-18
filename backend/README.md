# Backend

Simple Express API. Uses `DATABASE_URL` env var to connect to PostgreSQL.

Install and run:

```bash
cd backend
npm install
npm run start
```

Endpoints:
- `GET /api/courses`
- `GET /api/recommendations/:studentId`
