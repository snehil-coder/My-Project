import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  opportunityId: String,
  adminId: String,
  status: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("VerificationLog", logSchema);