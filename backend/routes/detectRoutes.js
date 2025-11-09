import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Larger keyword list
const fakeWords = [
  "shocking", "breaking", "viral", "free money", "giveaway", "click here",
  "leaked", "miracle", "unbelievable", "secret", "you won't believe",
  "earn lakhs", "instant cash", "share to", "forward this", "lottery",
  "guaranteed", "act now", "no evidence", "fake offer", "rumor", "hoax"
];

// POST /api/detect  (protected)
router.post("/", protect, (req, res) => {
  const { newsText = "" } = req.body;
  const text = String(newsText).toLowerCase();

  let result = "Real";
  for (const w of fakeWords) {
    if (text.includes(w)) {
      result = "Fake";
      break;
    }
  }
  return res.json({ result });
});

export default router;
