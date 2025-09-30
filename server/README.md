# Server (Express + MongoDB) - Enhanced

## Setup
1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
2. npm install
3. npm run seed   # creates a test user test@example.com / password123
4. npm run dev

API base: http://localhost:5000/api

Endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/auth/logout
- POST /api/notes
- GET /api/notes
- GET /api/notes/:id
- PUT /api/notes/:id
- DELETE /api/notes/:id
- POST /api/notes/:id/share
- POST /api/upload  (multipart/form-data, field name: file)
