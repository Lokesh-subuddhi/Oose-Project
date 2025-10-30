import mongoose from "mongoose";

const crimeSchema = new mongoose.Schema({
  type: { type: String, required: true },
  location: { type: String, required: true },
  status: { type: String, enum: ["Open", "Closed", "Investigating"], default: "Open" },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

const CrimeReport = mongoose.model("CrimeReport", crimeSchema);

export default CrimeReport;
