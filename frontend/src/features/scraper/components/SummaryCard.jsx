import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import MarkdownRenderer from "./MarkdownRenderer.jsx";

function SummaryCard({ result }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.summary || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <article className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-xs">
      <header className="border-b border-neutral-200 bg-neutral-50/70 px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-950 wrap-break-word">
              {result.title || "Untitled Webpage"}
            </h2>
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 transition-colors break-all"
            >
              <span>{result.url}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 hover:border-neutral-400 hover:text-neutral-950 transition-colors shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-neutral-950" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {result.meta && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {result.meta.model && (
              <span className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-700">
                {result.meta.model}
              </span>
            )}
            {typeof result.meta.extractedChars === "number" && (
              <span className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-600">
                {result.meta.extractedChars.toLocaleString()} chars
              </span>
            )}
          </div>
        )}
      </header>

      <div className="px-6 py-6">
        <MarkdownRenderer content={result.summary} />
      </div>
    </article>
  );
}

export default SummaryCard;
