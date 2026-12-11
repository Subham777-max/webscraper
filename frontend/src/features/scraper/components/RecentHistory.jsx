import { Clock, Trash2 } from "lucide-react";

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function RecentHistory({ items, activeUrl, onSelect, onClear }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="pt-2">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-neutral-500">
          <Clock className="w-3.5 h-3.5" />
          <span>Recent Summaries</span>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => {
          const isActive = item.url === activeUrl;
          return (
            <button
              key={item.url}
              type="button"
              onClick={() => onSelect(item)}
              className={`text-left rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                isActive
                  ? "border-neutral-950 bg-white"
                  : "border-neutral-200 bg-white hover:border-neutral-400"
              }`}
            >
              <p className="text-sm font-medium text-neutral-950 truncate">
                {item.title || "Untitled Webpage"}
              </p>
              <p className="text-xs text-neutral-500 truncate mt-0.5">
                {getHostname(item.url)}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default RecentHistory;
