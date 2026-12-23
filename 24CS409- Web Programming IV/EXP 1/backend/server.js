require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dosage: { type: String, required: true },
  frequency: { type: String, default: "Once a day" }
});
const Medicine = mongoose.model("Medicine", medicineSchema);

app.get("/api/medicines", async (_req, res, next) => {
  try {
    const medicines = await Medicine.find().limit(20);
    res.json(medicines);
  } catch (error) { next(error); }
});

app.get("/api/health", (_req, res) => res.json({ message: "MediCare API is running" }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medicare")
  .then(() => app.listen(port, () => console.log(`API listening on ${port}`)))
  .catch(error => { console.error("MongoDB connection failed:", error.message); process.exit(1); });
