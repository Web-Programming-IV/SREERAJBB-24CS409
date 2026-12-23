require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  dosage: { type: String, required: true, trim: true, maxlength: 100 },
  frequency: { type: String, default: "Once a day", trim: true },
  instructions: { type: String, default: "", trim: true }
}, { timestamps: true });
const Medicine = mongoose.model("Exp3Medicine", medicineSchema);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/medicines", async (_req, res, next) => {
  try { res.json(await Medicine.find().sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});
app.post("/api/medicines", async (req, res, next) => {
  try { res.status(201).json(await Medicine.create(req.body)); }
  catch (error) { next(error); }
});
app.delete("/api/medicines/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid medicine id" });
    const item = await Medicine.findByIdAndDelete(req.params.id);
    return item ? res.status(204).end() : res.status(404).json({ message: "Medicine not found" });
  } catch (error) { next(error); }
});
app.use((error, _req, res, _next) => {
  if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare_exp3")
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Experiment 3 API listening on port 5000")))
  .catch(error => { console.error("MongoDB connection failed:", error.message); process.exit(1); });
