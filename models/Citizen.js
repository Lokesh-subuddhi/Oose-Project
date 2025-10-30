import mongoose from "mongoose";

const CitizenSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  address: String,
  createdAt: { type: Date, default: Date.now },
});

const Citizen = mongoose.model("Citizen", CitizenSchema, "citizens");
export default Citizen;
