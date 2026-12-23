# Experiment 6 — Connecting Frontend with Backend (Full-Stack Application)

**Aim:** Build a complete MediCare full-stack workflow in which React communicates with an Express and MongoDB API.

**Algorithm:** Create a Mongoose medicine model, expose CRUD routes, use `fetch` from React, and refresh the medicine list after create, update, and delete operations.

**Run:** In `backend`, run `npm install`, set `MONGODB_URI`, and run `npm start`. In `frontend`, run `npm install` and `npm run dev`. Open the Vite URL.

**Endpoints:**
- `GET /api/medicines`
- `POST /api/medicines`
- `PUT /api/medicines/:id`
- `DELETE /api/medicines/:id`
- `GET /api/health`

**Result:** React and Express exchange JSON successfully, and medicine records persist in MongoDB.