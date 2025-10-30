import express from "express";
import Admin from "../models/Admin.js";

const router = express.Router();

// Admin login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username, password });
    if (admin) res.json({ success: true, message: "Login successful" });
    else res.status(401).json({ success: false, message: "Invalid credentials" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Add new admin
router.post("/", async (req, res) => {
  try {
    const admin = new Admin(req.body);
    await admin.save();
    res.json({ success: true, message: "Admin stored successfully", data: admin });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not add admin" });
  }
});

export default router;
