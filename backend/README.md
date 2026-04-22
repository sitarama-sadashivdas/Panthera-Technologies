# Backend (Express API)

Prereqs: Node.js, MongoDB (local or Atlas)

1. Install dependencies

```bash
cd backend
npm install
```

2. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.

3. Seed sample data (creates departments and admin)

```bash
npm run seed
```

4. Run server

```bash
npm run dev
```

API base: `http://localhost:5000/api`
