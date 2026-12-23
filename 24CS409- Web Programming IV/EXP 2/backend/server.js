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
  startDate: Date,
  endDate: Date,
  instructions: { type: String, default: "" }
}, { timestamps: true });
const Medicine = mongoose.model("Medicine", medicineSchema);

app.get("/api/medicines", async (_req, res, next) => {
  try { res.json(await Medicine.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
});
app.get("/api/medicines/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid medicine id" });
    const item = await Medicine.findById(req.params.id);
    return item ? res.json(item) : res.status(404).json({ message: "Medicine not found" });
  } catch (e) { next(e); }
});
app.post("/api/medicines", async (req, res, next) => {
  try { const item = await Medicine.create(req.body); res.status(201).json(item); } catch (e) { next(e); }
});
app.put("/api/medicines/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid medicine id" });
    const item = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return item ? res.json(item) : res.status(404).json({ message: "Medicine not found" });
  } catch (e) { next(e); }
});
app.delete("/api/medicines/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid medicine id" });
    const item = await Medicine.findByIdAndDelete(req.params.id);
    return item ? res.status(204).end() : res.status(404).json({ message: "Medicine not found" });
  } catch (e) { next(e); }
});
app.use((err, _req, res, _next) => {
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});
const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare")
  .then(() => app.listen(port, () => console.log(`REST API listening on ${port}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
