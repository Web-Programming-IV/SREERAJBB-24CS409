require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  dosage: { type: String, required: true, trim: true },
  frequency: { type: String, default: "Once a day" },
  active: { type: Boolean, default: true }
}, { timestamps: true });
const Medicine = mongoose.model("FullStackMedicine", medicineSchema);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/medicines", async (_req, res, next) => {
  try { res.json(await Medicine.find().sort({ createdAt: -1 })); } catch (error) { next(error); }
});
app.post("/api/medicines", async (req, res, next) => {
  try { res.status(201).json(await Medicine.create(req.body)); } catch (error) { next(error); }
});
app.put("/api/medicines/:id", async (req, res, next) => {
  try {
    const item = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: "Medicine not found" });
    res.json(item);
  } catch (error) { next(error); }
});
app.delete("/api/medicines/:id", async (req, res, next) => {
  try {
    const item = await Medicine.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine deleted" });
  } catch (error) { next(error); }
});
app.use((error, _req, res, _next) => {
  if (error.name === "ValidationError" || error.name === "CastError") return res.status(400).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare")
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Full-stack API listening on port 5000")))
  .catch(error => { console.error("MongoDB connection failed:", error.message); process.exit(1); });
