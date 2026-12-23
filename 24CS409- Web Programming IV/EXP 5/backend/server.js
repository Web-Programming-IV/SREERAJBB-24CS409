require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express(); app.use(cors()); app.use(express.json({ limit: "20kb" }));
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  dosage: { type: String, required: true, trim: true, maxlength: 50 },
  type: { type: String, required: true, enum: ["Tablet", "Capsule", "Syrup", "Injection", "Other"] },
  startDate: { type: Date, required: true }, endDate: { type: Date, required: true },
  reminderTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  instructions: { type: String, trim: true, maxlength: 300, default: "" }
}, { timestamps: true });
schema.pre("validate", function(next) {
  if (this.startDate && this.endDate && this.endDate < this.startDate) this.invalidate("endDate", "End date must be on or after start date");
  next();
});
const Medicine = mongoose.model("ValidatedMedicine", schema);
app.get("/api/medicines", async (_req, res, next) => { try { res.json(await Medicine.find().sort({ createdAt: -1 })); } catch (e) { next(e); } });
app.post("/api/medicines", async (req, res, next) => {
  try {
    const item = await Medicine.create(req.body);
    res.status(201).json({ message: "Medicine saved", medicine: item });
  } catch (e) { next(e); }
});
app.use((err, _req, res, _next) => {
  if (err.name === "ValidationError") {
    const fields = Object.fromEntries(Object.entries(err.errors).map(([key, value]) => [key, value.message]));
    return res.status(400).json({ message: "Please correct the highlighted fields", fields });
  }
  if (err instanceof SyntaxError && "body" in err) return res.status(400).json({ message: "Request body must be valid JSON" });
  console.error(err); res.status(500).json({ message: "Unexpected server error" });
});
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare")
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("Validation API listening on port 5000")))
  .catch(e => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
