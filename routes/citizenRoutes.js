import express from "express";
import Citizen from "../models/Citizen.js";

const router = express.Router();

// GET all citizens
router.get("/", async (req, res) => {
  const citizens = await Citizen.find();
  res.json(citizens);
});

// GET citizen by ID
router.get("/:id", async (req, res) => {
  try {
    const citizen = await Citizen.findById(req.params.id);
    if (!citizen) return res.status(404).json({ success: false, message: "Citizen not found" });
    res.json({ success: true, data: citizen });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ADD citizen
router.post("/", async (req, res) => {
  try {
    const citizen = new Citizen(req.body);
    await citizen.save();
    res.json({ success: true, message: "Citizen stored successfully", data: citizen });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not add citizen" });
  }
});

// UPDATE citizen
router.put("/:id", async (req, res) => {
  try {
    const citizen = await Citizen.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!citizen) return res.status(404).json({ success: false, message: "Citizen not found" });
    res.json({ success: true, message: "Citizen updated successfully", data: citizen });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not update citizen" });
  }
});

// DELETE citizen
router.delete("/:id", async (req, res) => {
  try {
    const citizen = await Citizen.findByIdAndDelete(req.params.id);
    if (!citizen) return res.status(404).json({ success: false, message: "Citizen not found" });
    res.json({ success: true, message: "Citizen deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not delete citizen" });
  }
});

export default router;
