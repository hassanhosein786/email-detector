import express from "express";
import multer from "multer";
import { body } from "express-validator";
import { analyzeEmail, getHistory, getHistoryById, getStats } from "../controllers/scanController.js";

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1024 * 1024 * 2 }
});

router.post(
  "/analyze",
  upload.single("file"),
  [
    body("subject").optional().isString().isLength({ max: 200 }),
    body("sender").optional().isString().isLength({ max: 200 }),
    body("emailText").optional().isString().isLength({ max: 20000 })
  ],
  analyzeEmail
);
router.get("/history", getHistory);
router.get("/history/:id", getHistoryById);
router.get("/stats", getStats);

export default router;
