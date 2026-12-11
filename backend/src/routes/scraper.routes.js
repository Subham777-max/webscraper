import { Router } from "express";
import { summarizeWebpageController } from "../controllers/scraper.controller.js";
import validate from "../middleware/validate.middleware.js";
import { summarizeUrlValidation } from "../validation/scraper.validation.js";

const router = Router();

/**
 * @route POST /api/scraper/summarize
 * @desc Scrape a webpage URL and generate an AI summary
 * @access Public
 */
router.post(
  "/summarize",
  summarizeUrlValidation,
  validate,
  summarizeWebpageController
);

export default router;
