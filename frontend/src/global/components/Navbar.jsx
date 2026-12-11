import { FileText } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-neutral-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 text-white">
            <FileText className="w-4 h-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-950">
            WebScraper
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700">
            AI Summarizer
          </span>
        </div>

        <span className="text-xs font-medium text-neutral-500">
          Powered by Gemini
        </span>
      </div>
    </header>
  );
}

export default Navbar;
