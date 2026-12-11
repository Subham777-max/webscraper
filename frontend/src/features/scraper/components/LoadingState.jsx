import { Loader2 } from "lucide-react";

function LoadingState() {
  return (
    <section
      aria-live="polite"
      className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-8 shadow-xs"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50">
          <Loader2 className="w-4 h-4 text-neutral-950 animate-spin" />
        </span>
        <div>
          <p className="text-sm font-semibold text-neutral-950">Loading...</p>
          <p className="text-xs text-neutral-500">
            Scraping webpage content and generating summary...
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="h-4 w-2/3 bg-neutral-200/80 rounded animate-pulse" />
        <div className="h-3.5 w-full bg-neutral-200/70 rounded animate-pulse" />
        <div className="h-3.5 w-11/12 bg-neutral-200/70 rounded animate-pulse" />
        <div className="h-3.5 w-4/5 bg-neutral-200/70 rounded animate-pulse" />
        <div className="pt-2 space-y-2.5">
          <div className="h-3 w-5/6 bg-neutral-100 rounded animate-pulse" />
          <div className="h-3 w-3/4 bg-neutral-100 rounded animate-pulse" />
          <div className="h-3 w-4/5 bg-neutral-100 rounded animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default LoadingState;
