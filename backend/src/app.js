import express from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config/config.js";
import scraperRoutes from "./routes/scraper.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: config.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "AI Web Scraper Backend",
    timestamp: new Date(),
  });
});

app.use("/api/scraper", scraperRoutes);

app.use((req, _res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(errorMiddleware);

export default app;
