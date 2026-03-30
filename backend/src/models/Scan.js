import mongoose from "mongoose";

const scanSchema = new mongoose.Schema(
  {
    subject: { type: String, trim: true, default: "" },
    sender: { type: String, trim: true, default: "" },
    emailText: { type: String, required: true, trim: true },
    prediction: { type: String, enum: ["Phishing", "Legitimate"], required: true },
    confidence: { type: Number, required: true },
    riskScore: { type: Number, required: true },
    suspiciousIndicators: [{ type: String }],
    explanation: { type: String, required: true },
    highlightPhrases: [{ type: String }],
    mlProbability: { type: Number, required: true },
    topTerms: [{ type: String }]
  },
  { timestamps: true }
);

const Scan = mongoose.model("Scan", scanSchema);

export default Scan;

