import express from "express";
import Officer from "../models/Officer.js";

const router = express.Router();

// GET all officers
router.get("/", async (req, res) => {
  const officers = await Officer.find();
  res.json({ success: true, data: officers });
});

// GET officer by ID
router.get("/:id", async (req, res) => {
  try {
    const officer = await Officer.findById(req.params.id);
    if (!officer) return res.status(404).json({ success: false, message: "Officer not found" });
    res.json({ success: true, data: officer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ADD officer
router.post("/", async (req, res) => {
  try {
    const officer = new Officer(req.body);
    await officer.save();
    res.json({ success: true, message: "Officer stored successfully", data: officer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not add officer" });
  }
});

// UPDATE officer
router.put("/:id", async (req, res) => {
  try {
    const officer = await Officer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!officer) return res.status(404).json({ success: false, message: "Officer not found" });
    res.json({ success: true, message: "Officer updated successfully", data: officer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not update officer" });
  }
});

// DELETE officer
router.delete("/:id", async (req, res) => {
  try {
    const officer = await Officer.findByIdAndDelete(req.params.id);
    if (!officer) return res.status(404).json({ success: false, message: "Officer not found" });
    res.json({ success: true, message: "Officer deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not delete officer" });
  }
});

export default router;
