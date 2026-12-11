import { body } from "express-validator";

export const summarizeUrlValidation = [
  body("url")
    .trim()
    .notEmpty()
    .withMessage("URL is required")
    .isURL({
      protocols: ["http", "https"],
      require_protocol: true,
    })
    .withMessage("URL must be a valid http:// or https:// URL"),
];
