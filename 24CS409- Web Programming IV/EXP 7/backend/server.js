require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.get("/api/health", (_req, res) => res.json({ status: "ok", realtime: true }));

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const messages = [];

io.on("connection", socket => {
  socket.emit("chat:history", messages);
  socket.on("chat:message", payload => {
    const text = String(payload?.text || "").trim();
    const sender = String(payload?.sender || "Anonymous").trim().slice(0, 40);
    if (!text) return;
    const message = { id: Date.now(), sender: sender || "Anonymous", text: text.slice(0, 300), time: new Date().toISOString() };
    messages.push(message);
    if (messages.length > 50) messages.shift();
    io.emit("chat:broadcast", message);
  });
});

server.listen(process.env.PORT || 5000, () => console.log("Socket.IO server listening on port 5000"));
