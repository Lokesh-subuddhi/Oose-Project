import express from "express";
import CrimeReport from "../models/CrimeReport.js";

const router = express.Router();

// GET all crimes
router.get("/", async (req, res) => {
  const crimes = await CrimeReport.find().populate("reportedBy", "name role email");
  res.json(crimes);
});

// GET crime by ID
router.get("/:id", async (req, res) => {
  const crime = await CrimeReport.findById(req.params.id).populate("reportedBy", "name role email");
  if (!crime) return res.status(404).json({ message: "Crime not found" });
  res.json(crime);
});

// POST new crime
router.post("/", async (req, res) => {
  const { type, location, status, reportedBy } = req.body;
  const crime = new CrimeReport({ type, location, status, reportedBy });
  await crime.save();
  res.status(201).json(crime);
});

// PUT update crime
router.put("/:id", async (req, res) => {
  const crime = await CrimeReport.findById(req.params.id);
  if (!crime) return res.status(404).json({ message: "Crime not found" });
  Object.assign(crime, req.body);
  await crime.save();
  res.json(crime);
});

// DELETE crime
router.delete("/:id", async (req, res) => {
  await CrimeReport.findByIdAndDelete(req.params.id);
  res.json({ message: "Crime deleted" });
});

export default router;
