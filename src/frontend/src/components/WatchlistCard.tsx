import { Heart, TrendingDown, TrendingUp } from "lucide-react";
import type { Commodity } from "../data/commodities";
import type { PredictionResult } from "../utils/prediction";

interface WatchlistCardProps {
  commodities: Commodity[];
  predictions: Record<string, PredictionResult>;
  watchlist: string[];
  currentId: string;
  onToggleWatch: (id: string) => void;
  onSelect: (id: string) => void;
}

export function WatchlistCard({
  commodities,
  predictions,
  watchlist,
  currentId,
  onToggleWatch,
  onSelect,
}: WatchlistCardProps) {
  const watched = commodities.filter((c) => watchlist.includes(c.id));
  const isWatched = watchlist.includes(currentId);
  const current = commodities.find((c) => c.id === currentId);

  return (
    <div className="bg-white rounded-xl shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4" style={{ color: "#2F5D2E" }} />
          <h3 className="font-bold text-base" style={{ color: "#111111" }}>
            My Watchlist
          </h3>
        </div>
        <button
          type="button"
          data-ocid="watchlist.toggle.button"
          onClick={() => onToggleWatch(currentId)}
          className="text-xs font-medium px-3 py-1.5 rounded-full transition-all"
          style={
            isWatched
              ? { backgroundColor: "#FEE2E2", color: "#dc2626" }
              : { backgroundColor: "#E4F0DD", color: "#2F5D2E" }
          }
        >
          {isWatched ? `Remove ${current?.name}` : `+ Add ${current?.name}`}
        </button>
      </div>

      {watched.length === 0 ? (
        <div data-ocid="watchlist.empty_state" className="py-6 text-center">
          <Heart
            className="w-8 h-8 mx-auto mb-2 opacity-20"
            style={{ color: "#6B6B6B" }}
          />
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            No commodities in watchlist
          </p>
          <p className="text-xs mt-1" style={{ color: "#9B9B9B" }}>
            Click &quot;+ Add&quot; to track a commodity
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {watched.map((c, i) => {
            const pred = predictions[c.id];
            const isUp = (pred?.changePercent ?? 0) >= 0;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  data-ocid={`watchlist.item.${i + 1}`}
                  onClick={() => onSelect(c.id)}
                  className="w-full flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{c.emoji}</span>
                    <div>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "#111111" }}
                      >
                        {c.name}
                      </p>
                      <p className="text-xs" style={{ color: "#6B6B6B" }}>
                        {c.market}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-sm font-bold"
                      style={{ color: "#111111" }}
                    >
                      ₹{pred?.currentPrice}
                    </p>
                    <div className="flex items-center gap-0.5 justify-end">
                      {isUp ? (
                        <TrendingUp
                          className="w-3 h-3"
                          style={{ color: "#16a34a" }}
                        />
                      ) : (
                        <TrendingDown
                          className="w-3 h-3"
                          style={{ color: "#dc2626" }}
                        />
                      )}
                      <span
                        className="text-xs"
                        style={{ color: isUp ? "#16a34a" : "#dc2626" }}
                      >
                        {isUp ? "+" : ""}
                        {pred?.changePercent}%
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
