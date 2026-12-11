import { api } from "../../../api/api";

export const summarizeUrl = async (url) => {
  const response = await api.post("/scraper/summarize", { url });
  return response.data;
};
