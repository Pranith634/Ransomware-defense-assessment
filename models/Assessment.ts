import mongoose from "mongoose";

const AssessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // Allow anonymous assessments if needed
    },
    email: { type: String, required: false },
    overallScore: { type: Number, required: true },
    riskLevel: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    categoryScores: {
      type: Map,
      of: Number,
      required: true,
    },
    answers: {
      type: Map,
      of: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Assessment || mongoose.model("Assessment", AssessmentSchema);
