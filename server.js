import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import adminRoutes from "./routes/adminRoutes.js";
import citizenRoutes from "./routes/citizenRoutes.js";
import officerRoutes from "./routes/officerRoutes.js";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// ----------------- DB CONNECTION -----------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ----------------- API ROUTES -----------------
app.use("/api/admin", adminRoutes);
app.use("/api/citizens", citizenRoutes);
app.use("/api/officers", officerRoutes);

// ----------------- FRONTEND -----------------
// ✅ Serve static assets (css, js, images)
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));
app.use("/assets", express.static(path.join(__dirname, "assets")));

// ✅ Serve HTML pages directly
app.use(express.static(path.join(__dirname, "pages")));

// ✅ Default homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "pages", "homepage_government_technology_platform.html"));
});

// ----------------- START SERVER -----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
