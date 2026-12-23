require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

if (!process.env.JWT_SECRET) throw new Error("Set JWT_SECRET in the environment");
const app = express(); app.use(cors()); app.use(express.json());
const userSchema = new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, passwordHash: { type: String, required: true } });
const User = mongoose.model("User", userSchema);
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization.slice(7) : "";
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ message: "A valid login token is required" }); }
}
app.post("/api/auth/register", async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim(); const email = String(req.body.email || "").trim().toLowerCase(); const password = String(req.body.password || "");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return res.status(400).json({ message: "Enter a name, valid email, and password of at least 8 characters" });
    if (await User.exists({ email })) return res.status(409).json({ message: "Email is already registered" });
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (e) { next(e); }
});
app.post("/api/auth/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase(); const password = String(req.body.password || "");
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ message: "Email or password is incorrect" });
    const token = jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) { next(e); }
});
app.get("/api/auth/me", requireAuth, async (req, res, next) => {
  try { const user = await User.findById(req.user.sub).select("name email"); return user ? res.json(user) : res.status(404).json({ message: "User not found" }); }
  catch (e) { next(e); }
});
app.use((e, _req, res, _next) => { if (e.code === 11000) return res.status(409).json({ message: "Email is already registered" }); console.error(e); res.status(500).json({ message: "Server error" }); });
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare")
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Auth API listening on port 5000")))
  .catch(e => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
