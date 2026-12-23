# Experiment 9 — Advanced Data Operations with MongoDB

The API demonstrates query filters, case-insensitive search, sorting, pagination, atomic stock updates, delete, and aggregation grouped by category.

## Run
1. Install Node.js and start MongoDB locally, or provide an Atlas connection string.
2. In `backend`, run `npm install`, copy `.env.example` to `.env`, set `MONGODB_URI`, and run `npm start`.
3. In `frontend`, run `npm install` and `npm run dev`. The API listens on port 5000 by default; configure `VITE_API_URL` if it is hosted elsewhere.

The React interface demonstrates search, category and minimum-stock filters, sorting, pagination, atomic stock changes, deletion, and category aggregation totals.

## Routes
- `GET /api/medicines?q=para&category=Pain&page=1&limit=10&sort=price`
- `POST /api/medicines` with JSON `{ "name":"Paracetamol", "dosage":"500 mg", "category":"Pain", "price":20, "stock":50 }`
- `PATCH /api/medicines/:id/stock` with `{ "delta": 5 }` (use a negative delta to reduce stock)
- `DELETE /api/medicines/:id`
- `GET /api/medicines/summary` returns category totals and inventory value using aggregation.

## Result
MongoDB query and aggregation features are exposed through REST endpoints with JSON responses.
