# Experiment 7 — Real-Time Web Application using WebSockets

**Aim:** Create a real-time MediCare announcement board using Socket.IO WebSockets.

**Algorithm:** Start an HTTP server with Express and attach Socket.IO. The server accepts named announcements from connected clients, broadcasts them to every client, and returns the current list to new clients.

**Run:** In `backend`, run `npm install` and `npm start`. In `frontend`, run `npm install` and `npm run dev`, then open the Vite URL in two browser windows.

**Events:**
- `chat:history` — sends existing announcements to a client
- `chat:message` — sends a new announcement to the server
- `chat:broadcast` — broadcasts a new announcement to all clients

**Result:** Messages appear in every open browser window immediately without page refresh.