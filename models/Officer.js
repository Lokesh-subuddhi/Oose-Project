import mongoose from "mongoose";

const OfficerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  badgeId: { type: String, required: true },
  rank: String,
  assignedCases: [String],
  createdAt: { type: Date, default: Date.now },
});

const Officer = mongoose.model("Officer", OfficerSchema, "officers");
export default Officer;
