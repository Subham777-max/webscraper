import { AlertCircle, Globe } from "lucide-react";
import { useScraper } from "../hooks/useScraper.jsx";
import UrlInputForm from "../components/UrlInputForm.jsx";
import LoadingState from "../components/LoadingState.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import RecentHistory from "../components/RecentHistory.jsx";

function HomePage() {
  const {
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
  } = useScraper();

  const handleUrlChange = (value) => {
    setUrl(value);
    if (error) clearError();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
          Summarize any webpage in seconds
        </h1>
        <p className="text-sm sm:text-base text-neutral-500">
          Paste an article or documentation link to extract its main content and
          generate a clean Markdown summary.
        </p>
      </div>

      <UrlInputForm
        url={url}
        onUrlChange={handleUrlChange}
        onSubmit={handleSummarize}
        loading={loading}
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900"
        >
          <AlertCircle className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
          <p className="leading-5">{error}</p>
        </div>
      )}

      {loading && <LoadingState />}

      {!loading && result && <SummaryCard result={result} />}

      {!loading && !result && !error && (
        <div className="rounded-xl border border-dashed border-neutral-300 bg-white/60 px-6 py-10 text-center">
          <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700">
            <Globe className="w-4 h-4" />
          </div>
          <p className="text-sm font-medium text-neutral-900">
            Ready to summarize
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Enter a public http:// or https:// URL above and click Summarize.
          </p>
        </div>
      )}

      <RecentHistory
        items={history}
        activeUrl={result?.url}
        onSelect={selectHistoryItem}
        onClear={clearHistory}
      />
    </div>
  );
}

export default HomePage;
