# WebScraper — AI Webpage Summarizer

A full-stack AI web scraper that takes a public webpage URL, extracts its main HTML text content, and generates a clean Markdown summary using Google Gemini via LangChain.

> **Note on Live Deployment:** The backend is deployed on **Render's free tier**, which spins down after periods of inactivity. Because of this cold start, **the first request may take 30–60 seconds** while the server wakes up; subsequent requests are much faster.

---

## Features

- **URL Validation & SSRF Protection:** Validates `http://` and `https://` URLs with `express-validator` and blocks local, loopback, and private network hosts.
- **Clean HTML Content Extraction:** Uses Axios and Cheerio to fetch HTML, strip boilerplate tags (`<script>`, `<style>`, `<nav>`, `<footer>`, `<header>`, `<aside>`, `<form>`, etc.), prioritize `<article>` / `<main>` content (falling back to `<body>`), normalize whitespace, and cap extracted text at `12,000` characters.
- **AI Summarization (Free Tier):** Summarizes extracted content with Google Gemini (`gemini-3.5-flash-lite`) through `@langchain/google-genai` and `@langchain/core`.
- **Minimal Monochrome React UI:** Clean black-and-white interface built with React 19, Vite, Tailwind CSS v4, and `lucide-react`.
- **Rich Markdown Rendering:** Parses AI summaries into formatted headings, lists, links, blockquotes, code blocks, and GitHub Flavored Markdown tables via `react-markdown` and `remark-gfm`.
- **UX Extras:** Loading skeleton state, clear error banners, one-click **Copy** button, and session history persisted in `localStorage` (up to 6 recent summaries).

---

## Tech Stack

### Backend (`backend/`)
- **Runtime & Framework:** Node.js (ES Modules), Express 5
- **Validation & Middleware:** `express-validator`, `cors`, `morgan`, `dotenv`
- **Scraping:** `axios`, `cheerio`
- **AI Integration:** `@langchain/google-genai`, `@langchain/core` (`gemini-3.5-flash-lite`)

### Frontend (`frontend/`)
- **Framework & Tooling:** React 19, Vite, Tailwind CSS v4 (`@tailwindcss/vite`)
- **HTTP & Icons:** `axios`, `lucide-react`
- **Markdown:** `react-markdown`, `remark-gfm`

---

## Project Structure

```text
WebScraper/
├── README.md
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── app.js
│       ├── config/
│       │   └── config.js
│       ├── controllers/
│       │   └── scraper.controller.js
│       ├── llm/
│       │   └── prompts/
│       │       └── summarize.prompt.js
│       ├── middleware/
│       │   ├── error.middleware.js
│       │   └── validate.middleware.js
│       ├── routes/
│       │   └── scraper.routes.js
│       ├── service/
│       │   ├── ai.service.js
│       │   └── scraper.service.js
│       ├── utils/
│       │   ├── catchAsync.js
│       │   └── errors/
│       │       ├── AppError.js
│       │       └── ValidationError.js
│       └── validation/
│           └── scraper.validation.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── eslint.config.js
    ├── vercel.json
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── api/
        │   └── api.js
        ├── app/
        │   ├── App.jsx
        │   └── index.css
        ├── global/
        │   └── components/
        │       └── Navbar.jsx
        └── features/
            └── scraper/
                ├── components/
                │   ├── LoadingState.jsx
                │   ├── MarkdownRenderer.jsx
                │   ├── RecentHistory.jsx
                │   ├── SummaryCard.jsx
                │   └── UrlInputForm.jsx
                ├── hooks/
                │   └── useScraper.jsx
                ├── pages/
                │   └── HomePage.jsx
                └── service/
                    └── scraper.service.js
```

---

## API Reference

### `GET /health`
Returns server health status:
```json
{
  "status": "ok",
  "service": "AI Web Scraper Backend",
  "timestamp": "2026-12-11T15:11:05.064Z"
}
```

### `POST /api/scraper/summarize`
Scrapes a webpage URL and returns an AI-generated Markdown summary.

**Request Body:**
```json
{
  "url": "https://en.wikipedia.org/wiki/Node.js"
}
```

**Success Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "url": "https://en.wikipedia.org/wiki/Node.js",
    "title": "Node.js - Wikipedia",
    "summary": "...",
    "meta": {
      "extractedChars": 12000,
      "model": "gemini-3.5-flash-lite"
    }
  }
}
```

**Error Response (`4xx` / `5xx`):**
```json
{
  "success": false,
  "status": "fail",
  "message": "Validation Failed",
  "errors": [
    {
      "msg": "URL must be a valid http:// or https:// URL",
      "path": "url"
    }
  ]
}
```

---

## Local Setup

### 1. Backend Setup
```bash
cd backend
npm install
```

Create `backend/.env` (or copy `backend/.env.example`) and add your free Google Gemini API key from [Google AI Studio](https://aistudio.google.com/):
```env
PORT=3000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
CORS_ORIGIN=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

Create `frontend/.env` (or copy `frontend/.env.example`):
```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Deployment (Render + Vercel)

### Backend on Render (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/health`
- **Environment Variables:**
  - `GEMINI_API_KEY`: your Gemini API key
  - `GEMINI_MODEL`: `gemini-3.5-flash-lite`
  - `NODE_ENV`: `production`
  - `PORT`: `3000`
  - `CORS_ORIGIN`: your Vercel frontend URL **without a trailing slash** (e.g. `https://your-app.vercel.app`)

### Frontend on Vercel
- **Root Directory:** `frontend`
- **SPA Routing:** Handled by `frontend/vercel.json`
- **Environment Variables (Config / Public):**
  - `VITE_API_URL`: your Render backend URL **ending with `/api`** (e.g. `https://your-backend.onrender.com/api`)
- Redeploy after changing `VITE_API_URL` so Vite embeds the updated URL into the production build.
