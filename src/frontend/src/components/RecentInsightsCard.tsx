import { ArrowRight, BookOpen } from "lucide-react";

const insights = [
  {
    title: "Monsoon Impact on Kharif Vegetable Prices — 2026 Analysis",
    excerpt:
      "Early monsoon onset in Maharashtra is expected to dampen Kharif yields by 8-12%, pushing up prices for leafy vegetables and tomatoes.",
    category: "Research",
    date: "Mar 22, 2026",
  },
  {
    title: "Price Volatility in Onion Markets — Seasonal Patterns",
    excerpt:
      "Onion prices follow a distinct seasonal cycle with peak prices in Jan-Feb. Our model forecasts a correction phase through April.",
    category: "Analysis",
    date: "Mar 20, 2026",
  },
  {
    title: "Cold Storage Capacity Expansion to Stabilize Potato Prices",
    excerpt:
      "New government-backed cold storage facilities in UP expected to reduce wastage by 20% and smooth inter-seasonal price spikes.",
    category: "Policy",
    date: "Mar 18, 2026",
  },
  {
    title: "AI Model Accuracy Improves 15% with New Regional Data Integration",
    excerpt:
      "AgriPrice AI's latest model update incorporates district-level mandi data from 12 new states, significantly boosting prediction accuracy.",
    category: "Tech",
    date: "Mar 15, 2026",
  },
];

const categoryColors: Record<string, string> = {
  Research: "#2F5D2E",
  Analysis: "#1d4ed8",
  Policy: "#7c3aed",
  Tech: "#d97706",
};

export function RecentInsightsCard() {
  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4" style={{ color: "#2F5D2E" }} />
        <h3 className="text-lg font-bold" style={{ color: "#111111" }}>
          Recent Market Insights
        </h3>
      </div>
      <ul className="space-y-4">
        {insights.map((item, i) => (
          <li
            key={item.title}
            className="flex gap-3 pb-4 border-b last:border-b-0 last:pb-0"
            style={{ borderColor: "#F0F0F0" }}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${categoryColors[item.category]}20`,
                    color: categoryColors[item.category],
                  }}
                >
                  {item.category}
                </span>
                <span className="text-xs" style={{ color: "#9B9B9B" }}>
                  {item.date}
                </span>
              </div>
              <p
                className="text-sm font-semibold mb-1 leading-snug"
                style={{ color: "#3A3A3A" }}
              >
                {item.title}
              </p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#6B6B6B" }}
              >
                {item.excerpt}
              </p>
              <button
                type="button"
                data-ocid={`insights.read_more.button.${i + 1}`}
                className="flex items-center gap-1 text-xs font-medium mt-2 hover:underline"
                style={{ color: "#2F5D2E" }}
              >
                Read more <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
