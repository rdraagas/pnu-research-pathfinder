import { Router } from "express";
import { analyzeResearchTopic } from "../services/gemini.service.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || typeof topic !== "string") {
      return res.status(400).json({
        message: "Research topic is required",
      });
    }

    const result = await analyzeResearchTopic(topic);

    return res.json(result);
  } catch (error) {
    console.error("Research analysis failed:", error);

    return res.status(500).json({
        message: "Failed to analyze research topic",
        error: error instanceof Error ? error.message : String(error),
    });
}
});

export default router;