import axios from "axios";
import * as cheerio from "cheerio";
import AppError from "../utils/errors/AppError.js";

const MAX_CONTENT_CHARS = 12000;
const REQUEST_TIMEOUT_MS = 10000;
const MAX_RESPONSE_BYTES = 5 * 1024 * 1024;

/**
 * Checks whether a hostname is a local, loopback, or private IP literal.
 * @param {string} hostname
 * @returns {boolean}
 */
function isBlockedHost(hostname) {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "::1" ||
    host === "0.0.0.0"
  ) {
    return true;
  }

  // IPv4 private / loopback / link-local ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 127 ||
      a === 10 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 192 && b === 168) ||
      (a === 172 && b >= 16 && b <= 31)
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Fetches an HTML webpage and extracts its title and main readable text.
 * @param {string} url - The http/https URL to scrape.
 * @returns {Promise<{ url: string, title: string, content: string, extractedChars: number }>}
 */
export async function scrapeWebpage(url) {
  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new AppError("Invalid URL provided", 400);
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new AppError("Only http and https URLs are supported", 400);
  }

  if (isBlockedHost(parsedUrl.hostname)) {
    throw new AppError("Local or private network URLs are not allowed", 400);
  }

  let response;
  try {
    response = await axios.get(url, {
      timeout: REQUEST_TIMEOUT_MS,
      maxRedirects: 5,
      maxContentLength: MAX_RESPONSE_BYTES,
      responseType: "text",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; WebScraperBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
  } catch (err) {
    if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
      throw new AppError("Timed out while fetching the target webpage", 504);
    }
    if (err.response) {
      throw new AppError(
        `Target webpage responded with status ${err.response.status}`,
        502
      );
    }
    throw new AppError("Failed to fetch the target webpage", 502);
  }

  const contentType = String(response.headers?.["content-type"] || "").toLowerCase();
  if (
    !contentType.includes("text/html") &&
    !contentType.includes("application/xhtml+xml")
  ) {
    throw new AppError("Target URL did not return an HTML webpage", 422);
  }

  const html = typeof response.data === "string" ? response.data : "";
  const $ = cheerio.load(html);

  const title =
    $("title").first().text().replace(/\s+/g, " ").trim() ||
    $("h1").first().text().replace(/\s+/g, " ").trim() ||
    parsedUrl.hostname;

  $(
    "script, style, noscript, svg, iframe, canvas, nav, footer, header, aside, form"
  ).remove();

  const primaryText =
    $("article").text().trim() || $("main").text().trim() || "";
  const rawText =
    primaryText.length >= 200 ? primaryText : $("body").text() || "";

  const normalizedText = rawText.replace(/\s+/g, " ").trim();

  if (normalizedText.length < 30) {
    throw new AppError(
      "Could not extract readable text from this webpage",
      422
    );
  }

  const content = normalizedText.slice(0, MAX_CONTENT_CHARS);

  return {
    url,
    title,
    content,
    extractedChars: content.length,
  };
}
