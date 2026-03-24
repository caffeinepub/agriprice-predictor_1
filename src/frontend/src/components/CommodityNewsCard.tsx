import { Clock, Newspaper } from "lucide-react";

const news = [
  {
    headline: "Tomato prices surge 40% in Nashik amid transport disruptions",
    source: "AgriWatch India",
    time: "2h ago",
    category: "Vegetables",
  },
  {
    headline:
      "Wheat MSP raised by 7% for Rabi season 2026 — government announcement",
    source: "Mint",
    time: "5h ago",
    category: "Grains",
  },
  {
    headline:
      "Mango production expected to rise 15% this summer season in Maharashtra",
    source: "Economic Times",
    time: "1d ago",
    category: "Fruits",
  },
];

export function CommodityNewsCard() {
  return (
    <div className="bg-white rounded-xl shadow-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Newspaper className="w-4 h-4" style={{ color: "#2F5D2E" }} />
        <h3 className="font-bold text-base" style={{ color: "#111111" }}>
          Commodity News
        </h3>
      </div>
      <ul className="space-y-3">
        {news.map((item) => (
          <li
            key={item.headline}
            className="pb-3 border-b last:border-b-0 last:pb-0"
            style={{ borderColor: "#F0F0F0" }}
          >
            <p
              className="text-sm font-medium leading-snug mb-1.5"
              style={{ color: "#3A3A3A" }}
            >
              {item.headline}
            </p>
            <div
              className="flex items-center gap-2 text-xs"
              style={{ color: "#6B6B6B" }}
            >
              <span
                className="px-2 py-0.5 rounded-full"
                style={{ backgroundColor: "#E4F0DD", color: "#2F5D2E" }}
              >
                {item.category}
              </span>
              <span>{item.source}</span>
              <span className="flex items-center gap-0.5">
                <Clock className="w-3 h-3" /> {item.time}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
