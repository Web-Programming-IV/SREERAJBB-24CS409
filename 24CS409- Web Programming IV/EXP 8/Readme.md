# Experiment 8 — Integrating MongoDB with React for Data Display

**Aim:** Display medicine inventory records stored in MongoDB in a React interface, with a form to add records.

**Backend:** Express and Mongoose expose `GET /api/medicines` and `POST /api/medicines`. Records include name, category, dosage, price, and stock.

**Run:** Start MongoDB locally or use MongoDB Atlas. In `backend`, copy `.env.example` to `.env`, set `MONGODB_URI`, then run `npm install` and `npm start`. In `frontend`, run `npm install` and `npm run dev`. The API defaults to `http://localhost:5000`; set `VITE_API_URL` to use another API origin.

**Result:** React loads and displays MongoDB inventory records and submits new medicines through the Express API.
