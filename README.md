# AI Interview Preparation Platform — Backend

Node.js + Express + PostgreSQL backend using Prisma ORM.

## Tech Stack
Node.js, Express, PostgreSQL, Prisma, JWT, Bcrypt, Multer, Express Validator, CORS, Helmet, Morgan, Dotenv.

## Getting Started

```bash
npm install
cp .env.example .env   # then edit DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run seed           # seed 10 coding challenges
npm run dev
```

Server runs on `http://localhost:5000`.

## API Modules
- Auth: `/api/auth` (register, login, me, change-password)
- Profile: `/api/profile` (get, update, avatar)
- Interviews: `/api/interviews` (CRUD)
- Results: `/api/results`
- Resume: `/api/resume` (PDF upload, mock analysis)
- Challenges: `/api/challenges`
- Dashboard: `/api/dashboard/stats`
