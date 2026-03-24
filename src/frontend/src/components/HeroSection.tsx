import { Button } from "@/components/ui/button";
import { BarChart3, Search, TrendingUp } from "lucide-react";

interface HeroSectionProps {
  searchQuery: string;
  onSearch: (q: string) => void;
}

export function HeroSection({ searchQuery, onSearch }: HeroSectionProps) {
  return (
    <section
      className="relative overflow-hidden py-16 px-4"
      style={{ backgroundColor: "#EFF2EC" }}
    >
      {/* SVG background pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="contour"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 40 Q20 20 40 40 Q60 60 80 40"
              fill="none"
              stroke="#2F5D2E"
              strokeWidth="1"
            />
            <path
              d="M0 20 Q20 0 40 20 Q60 40 80 20"
              fill="none"
              stroke="#2F5D2E"
              strokeWidth="0.5"
            />
            <path
              d="M0 60 Q20 40 40 60 Q60 80 80 60"
              fill="none"
              stroke="#2F5D2E"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contour)" />
      </svg>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ backgroundColor: "#CFE3C6", color: "#2F5D2E" }}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          AI-Powered Agricultural Intelligence
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl font-bold leading-tight mb-4"
          style={{ color: "#111111" }}
        >
          AI-Powered Price Forecasting for
          <br />
          <span style={{ color: "#2F5D2E" }}>
            Agri-Horticultural Commodities
          </span>
        </h1>

        <p className="text-lg mb-8" style={{ color: "#6B6B6B" }}>
          Real-time predictions powered by ML models — helping farmers, traders
          & policymakers make informed decisions.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-8">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
            style={{ color: "#6B6B6B" }}
          />
          <input
            type="text"
            placeholder="Search commodities — Tomato, Wheat, Onion..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            data-ocid="hero.search_input"
            className="w-full pl-12 pr-4 py-3.5 rounded-full border text-sm focus:outline-none focus:ring-2 focus:border-transparent bg-white shadow-sm"
            style={{ borderColor: "#E6E6E6", color: "#3A3A3A" }}
          />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            data-ocid="hero.view_all.primary_button"
            className="rounded-full px-6 py-2.5 text-sm font-medium text-white flex items-center gap-2"
            style={{ backgroundColor: "#2F5D2E" }}
          >
            <BarChart3 className="w-4 h-4" />
            View All Commodities
          </Button>
          <Button
            data-ocid="hero.request_demo.secondary_button"
            variant="outline"
            className="rounded-full px-6 py-2.5 text-sm font-medium"
            style={{ borderColor: "#2F5D2E", color: "#2F5D2E" }}
          >
            Request a Demo
          </Button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 mt-10">
          {[
            { label: "Commodities Tracked", value: "10+" },
            { label: "Model Accuracy", value: "92%" },
            { label: "Markets Covered", value: "50+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: "#2F5D2E" }}>
                {stat.value}
              </div>
              <div className="text-xs mt-0.5" style={{ color: "#6B6B6B" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
