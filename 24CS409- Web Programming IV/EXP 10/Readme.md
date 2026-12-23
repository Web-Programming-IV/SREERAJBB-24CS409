# Experiment 10 — Deployment of MERN Application on Cloud

This folder contains a cloud-ready React + Express + MongoDB inventory app.

## Deploy
1. Create a MongoDB Atlas database, allow network access from the chosen API host, and create a database user.
2. Deploy `backend` as a Node web service (install: `npm install`, start: `npm start`). Set `MONGODB_URI`, `CLIENT_ORIGIN` to the deployed frontend origin, and optionally `PORT` in the host environment. The service binds to `0.0.0.0` and exposes `/api/health`.
3. Deploy `frontend` as a static site (build: `npm install && npm run build`, publish directory: `dist`). Set build variable `VITE_API_URL` to the backend's public base URL, such as `https://your-api.example.com`.
4. Add the deployed frontend origin to `CLIENT_ORIGIN` (comma-separated origins are accepted), then redeploy the API.

Do not commit `.env` files or database credentials. Keep Atlas credentials in the host's secret environment variables. Locally, copy `backend/.env.example` to `.env` and set a real connection string. For local frontend development, create `frontend/.env` with `VITE_API_URL=http://localhost:5000`.

## Local run
Run `npm install` and `npm start` in `backend`; run `npm install` and `npm run dev` in `frontend`. The frontend defaults to `http://localhost:5000` for its API.
