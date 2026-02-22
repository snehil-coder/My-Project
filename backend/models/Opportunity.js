import mongoose from "mongoose";

const opportunitySchema = new mongoose.Schema({
  title: String,
  description: String,
  company: String,
  type: { type: String, enum: ["internship", "scholarship", "tech", "design", "business", "research"] },
  field: String,
  skillsRequired: [String],
  eligibilityYear: String,
  location: String,
  stipend: Number,
  duration: String,
  deadline: Date,
  sourceLink: String,
  verified: { type: Boolean, default: false },
  credibility: {
    score: Number,
    status: { type: String, enum: ["verified", "review", "low"], default: "review" }
  }
});

export default mongoose.model("Opportunity", opportunitySchema);