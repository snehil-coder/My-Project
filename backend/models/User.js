import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["student", "admin"], default: "student" },

  onboarding: {
    opportunityType: String,
    field: String,
    subField: String,
    year: String,
    cgpa: Number,
    skills: [String],
    careerGoal: String,
    locationPrefs: Object,
    profileCompletion: Number,
  }
});

export default mongoose.model("User", userSchema);