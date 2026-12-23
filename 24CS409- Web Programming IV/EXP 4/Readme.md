# Experiment 4 — User Authentication with JWT

**Aim:** Register users, verify passwords, issue a JSON Web Token at login, and protect a profile route.

**Run:** In `backend`, run `npm install`, set `MONGODB_URI` and a long random `JWT_SECRET`, then `npm start`. In `frontend`, run `npm install` and `npm run dev`. Register a user and sign in; the token is stored in session storage for this lab demonstration.

**Endpoints:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` (Bearer token required).

**Result:** Only a valid signed token can access the protected profile endpoint.
