import { Link2, Loader2, X } from "lucide-react";

function UrlInputForm({ url, onUrlChange, onSubmit, loading }) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(url);
  };

  return (
    <form onSubmit={handleFormSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white border border-neutral-200 rounded-xl p-2 shadow-xs focus-within:border-neutral-900 transition-colors">
        <div className="flex items-center flex-1 min-w-0 px-2.5">
          <Link2 className="w-4 h-4 text-neutral-400 shrink-0 mr-2.5" />
          <input
            type="url"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            placeholder="Paste a webpage URL (e.g. https://en.wikipedia.org/wiki/Node.js)"
            disabled={loading}
            aria-label="Webpage URL"
            className="w-full bg-transparent text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none py-2 disabled:opacity-60"
          />
          {url && !loading && (
            <button
              type="button"
              onClick={() => onUrlChange("")}
              aria-label="Clear URL"
              className="p-1 text-neutral-400 hover:text-neutral-900 rounded-md transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 active:bg-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Summarizing...</span>
            </>
          ) : (
            <span>Summarize</span>
          )}
        </button>
      </div>
    </form>
  );
}

export default UrlInputForm;
