import catchAsync from "../utils/catchAsync.js";
import { scrapeWebpage } from "../service/scraper.service.js";
import { summarizeContent } from "../service/ai.service.js";

/**
 * @description Scrapes a webpage URL and returns an AI-generated summary.
 */
export const summarizeWebpageController = catchAsync(async (req, res) => {
  const { url } = req.body;

  const scraped = await scrapeWebpage(url);
  const aiResult = await summarizeContent(scraped);

  res.status(200).json({
    success: true,
    data: {
      url: scraped.url,
      title: scraped.title,
      summary: aiResult.summary,
      meta: {
        extractedChars: scraped.extractedChars,
        model: aiResult.model,
      },
    },
  });
});
