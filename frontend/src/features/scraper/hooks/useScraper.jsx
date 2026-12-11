import { useCallback, useState } from "react";
import { summarizeUrl } from "../service/scraper.service";

const HISTORY_STORAGE_KEY = "webscraper_history";
const MAX_HISTORY_ITEMS = 6;

function loadInitialHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-browsing failures
  }
}

export function useScraper() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(loadInitialHistory);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const handleSummarize = useCallback(
    async (inputUrl) => {
      const targetUrl = (typeof inputUrl === "string" ? inputUrl : url).trim();

      if (!targetUrl) {
        setError("Please paste a webpage URL to summarize.");
        return;
      }

      if (!/^https?:\/\//i.test(targetUrl)) {
        setError("URL must start with http:// or https://");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await summarizeUrl(targetUrl);
        const data = response?.data || null;
        setResult(data);

        if (data) {
          setHistory((prev) => {
            const next = [
              data,
              ...prev.filter((item) => item.url !== data.url),
            ].slice(0, MAX_HISTORY_ITEMS);
            saveHistory(next);
            return next;
          });
        }
      } catch (err) {
        const message =
          err?.response?.data?.errors?.[0]?.msg ||
          err?.response?.data?.message ||
          "Unable to summarize this URL. Please check the URL and make sure the backend server is running.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [url]
  );

  const selectHistoryItem = useCallback((item) => {
    setUrl(item.url);
    setResult(item);
    setError(null);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    url,
    setUrl,
    result,
    loading,
    error,
    history,
    handleSummarize,
    selectHistoryItem,
    clearHistory,
    clearError,
  };
}
