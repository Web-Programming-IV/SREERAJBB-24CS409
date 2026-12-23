# Experiment 2 — REST APIs with Express and MongoDB

**Aim:** Implement medicine CRUD endpoints using Express, Mongoose, and MongoDB.

**Run:** Start MongoDB locally or use Atlas. In `backend`, run `npm install`, set `MONGODB_URI` (or use local MongoDB), then `npm start`. In `frontend`, run `npm install` and `npm run dev`; the React interface uses `http://localhost:5000` by default. Set `VITE_API_URL` to change the API origin.

**Endpoints:** `GET /api/medicines`, `GET /api/medicines/:id`, `POST /api/medicines`, `PUT /api/medicines/:id`, `DELETE /api/medicines/:id`.

**Example POST body:** `{"name":"Vitamin C","dosage":"500 mg","frequency":"Once a day"}`.

**Result:** Medicine records can be created, read, updated, and deleted through both the REST API and its React interface.
