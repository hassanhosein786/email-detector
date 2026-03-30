import { jsPDF } from "jspdf";

export function formatDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function exportResultPdf(result) {
  const doc = new jsPDF();
  const lines = [
    "AI-Powered Phishing Email Detector",
    "",
    `Prediction: ${result.prediction}`,
    `Confidence: ${result.confidence}%`,
    `Risk Score: ${result.riskScore}%`,
    `Indicators: ${result.suspiciousIndicators.join(", ") || "None"}`,
    "",
    "Explanation:",
    result.explanation,
    "",
    "Highlighted Phrases:",
    result.highlightPhrases.join(", ") || "None"
  ];

  doc.setFontSize(14);
  doc.text(lines, 12, 18, { maxWidth: 180 });
  doc.save("phishing-analysis-report.pdf");
}

