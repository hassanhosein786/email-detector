import { validationResult } from "express-validator";
import Scan from "../models/Scan.js";
import { classifyWithML } from "../services/mlClient.js";
import { blendRiskScore, buildExplanation, detectIndicators } from "../utils/detectIndicators.js";

function parseUploadedEmail(file) {
  if (!file) {
    return "";
  }

  return file.buffer.toString("utf-8").slice(0, 20000);
}

export async function analyzeEmail(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg
      });
    }

    const subject = String(req.body.subject || "").trim();
    const sender = String(req.body.sender || "").trim();
    const uploadedText = parseUploadedEmail(req.file);
    const emailText = String(req.body.emailText || uploadedText).trim();

    if (!emailText) {
      return res.status(400).json({ message: "Email text is required or upload a .txt / .eml file." });
    }

    const mlResult = await classifyWithML({ subject, sender, text: emailText });
    const heuristicResult = detectIndicators({ subject, sender, emailText });
    const riskScore = blendRiskScore({
      mlProbability: mlResult.probability,
      heuristicScore: heuristicResult.heuristicScore
    });

    const prediction =
      riskScore >= 55 || (mlResult.prediction === "Phishing" && riskScore >= 45) ? "Phishing" : "Legitimate";

    const explanation = buildExplanation({
      prediction,
      riskScore,
      mlProbability: mlResult.probability,
      suspiciousIndicators: heuristicResult.indicators,
      topTerms: mlResult.top_terms || []
    });

    const scan = await Scan.create({
      subject,
      sender,
      emailText,
      prediction,
      confidence: Math.round(mlResult.probability * 100),
      riskScore,
      suspiciousIndicators: heuristicResult.indicators,
      explanation,
      highlightPhrases: [...new Set([...(mlResult.highlight_phrases || []), ...heuristicResult.highlightPhrases])],
      mlProbability: mlResult.probability,
      topTerms: mlResult.top_terms || []
    });

    return res.status(201).json({
      message: "Email analyzed successfully",
      data: scan
    });
  } catch (error) {
    return next(error);
  }
}

export async function getHistory(req, res, next) {
  try {
    const { search = "", prediction = "" } = req.query;
    const query = {};

    if (prediction) {
      query.prediction = prediction;
    }

    if (search) {
      query.$or = [
        { subject: { $regex: search, $options: "i" } },
        { sender: { $regex: search, $options: "i" } },
        { emailText: { $regex: search, $options: "i" } }
      ];
    }

    const data = await Scan.find(query).sort({ createdAt: -1 }).limit(100);
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

export async function getHistoryById(req, res, next) {
  try {
    const scan = await Scan.findById(req.params.id);

    if (!scan) {
      return res.status(404).json({ message: "Scan not found" });
    }

    return res.json({ data: scan });
  } catch (error) {
    return next(error);
  }
}

export async function getStats(_req, res, next) {
  try {
    const [totals, topIndicators] = await Promise.all([
      Scan.aggregate([
        {
          $group: {
            _id: null,
            totalScans: { $sum: 1 },
            phishingCount: {
              $sum: { $cond: [{ $eq: ["$prediction", "Phishing"] }, 1, 0] }
            },
            legitimateCount: {
              $sum: { $cond: [{ $eq: ["$prediction", "Legitimate"] }, 1, 0] }
            }
          }
        }
      ]),
      Scan.aggregate([
        { $unwind: "$suspiciousIndicators" },
        {
          $group: {
            _id: "$suspiciousIndicators",
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.json({
      totals: totals[0] || { totalScans: 0, phishingCount: 0, legitimateCount: 0 },
      topIndicators
    });
  } catch (error) {
    next(error);
  }
}

