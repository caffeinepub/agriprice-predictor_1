import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { CommodityFilterChips } from "./components/CommodityFilterChips";
import { CommodityNewsCard } from "./components/CommodityNewsCard";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { MainCommodityCard } from "./components/MainCommodityCard";
import { MarketDriversCard } from "./components/MarketDriversCard";
import { ModelPerformanceCard } from "./components/ModelPerformanceCard";
import { RecentInsightsCard } from "./components/RecentInsightsCard";
import { UpcomingTrendsCard } from "./components/UpcomingTrendsCard";
import { WatchlistCard } from "./components/WatchlistCard";
import { commodities } from "./data/commodities";
import { predict } from "./utils/prediction";

const queryClient = new QueryClient();

function AgriApp() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [selectedId, setSelectedId] = useState("tomato");
  const [searchQuery, setSearchQuery] = useState("");
  const [watchlist, setWatchlist] = useState<string[]>([
    "tomato",
    "onion",
    "wheat",
  ]);

  // Compute all predictions upfront
  const predictions = useMemo(() => {
    const result: Record<string, ReturnType<typeof predict>> = {};
    for (const c of commodities) {
      result[c.id] = predict(c.prices);
    }
    return result;
  }, []);

  const filteredCommodities = useMemo(() => {
    if (!searchQuery.trim()) return commodities;
    const q = searchQuery.toLowerCase();
    return commodities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const selectedCommodity =
    commodities.find((c) => c.id === selectedId) ?? commodities[0];
  const selectedPrediction = predictions[selectedId];

  const handleToggleWatch = (id: string) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#EFF2EC" }}
    >
      <Header activeNav={activeNav} onNavChange={setActiveNav} />

      <HeroSection searchQuery={searchQuery} onSearch={setSearchQuery} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Overview header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold" style={{ color: "#111111" }}>
            Today&apos;s Market Overview
          </h2>
          <span className="text-sm" style={{ color: "#6B6B6B" }}>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {/* Filter chips */}
        <div className="mb-6">
          <CommodityFilterChips
            commodities={filteredCommodities}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        {/* Main 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left: main commodity card */}
          <div className="lg:col-span-2">
            <MainCommodityCard
              commodity={selectedCommodity}
              prediction={selectedPrediction}
            />
          </div>

          {/* Right: sidebar */}
          <div className="flex flex-col gap-5">
            <WatchlistCard
              commodities={commodities}
              predictions={predictions}
              watchlist={watchlist}
              currentId={selectedId}
              onToggleWatch={handleToggleWatch}
              onSelect={setSelectedId}
            />
            <CommodityNewsCard />
          </div>
        </div>

        {/* Bottom grid: Market Drivers + Upcoming Trends */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <MarketDriversCard commodity={selectedCommodity} />
          <UpcomingTrendsCard
            monthlyOutlook={selectedPrediction.monthlyOutlook}
            commodityName={selectedCommodity.name}
          />
        </div>

        {/* Last row: Insights + Model Performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RecentInsightsCard />
          <ModelPerformanceCard
            metrics={selectedPrediction.metrics}
            confidenceScore={selectedPrediction.confidenceScore}
            commodityName={selectedCommodity.name}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AgriApp />
    </QueryClientProvider>
  );
}
