import { CloudRain, Package, Users } from "lucide-react";
import type { Commodity } from "../data/commodities";

interface MarketDriversCardProps {
  commodity: Commodity;
}

export function MarketDriversCard({ commodity }: MarketDriversCardProps) {
  // Generate deterministic values based on commodity id
  const hash = commodity.id
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const weatherImpact = 40 + (hash % 45);
  const supplyIndex = 30 + (hash % 55);
  const demandIndex = 45 + (hash % 40);

  const weatherDesc =
    weatherImpact > 70
      ? "Heavy rainfall reducing harvest quality"
      : weatherImpact > 50
        ? "Moderate monsoon affecting supply chain"
        : "Favorable weather conditions";

  const supplyColor =
    supplyIndex < 40 ? "#dc2626" : supplyIndex < 65 ? "#d97706" : "#16a34a";
  const demandColor =
    demandIndex < 40 ? "#dc2626" : demandIndex < 65 ? "#d97706" : "#16a34a";

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <h3 className="text-lg font-bold mb-4" style={{ color: "#111111" }}>
        Key Market Drivers
      </h3>
      <div className="space-y-5">
        {/* Weather */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <CloudRain className="w-4 h-4" style={{ color: "#3b82f6" }} />
              <span
                className="text-sm font-medium"
                style={{ color: "#3A3A3A" }}
              >
                Weather Impact
              </span>
            </div>
            <span className="text-sm font-bold" style={{ color: "#111111" }}>
              {weatherImpact}%
            </span>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: "#F0F0F0" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${weatherImpact}%`, backgroundColor: "#3b82f6" }}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: "#6B6B6B" }}>
            {weatherDesc}
          </p>
        </div>

        {/* Supply */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4" style={{ color: supplyColor }} />
              <span
                className="text-sm font-medium"
                style={{ color: "#3A3A3A" }}
              >
                Supply Index
              </span>
            </div>
            <span className="text-sm font-bold" style={{ color: "#111111" }}>
              {supplyIndex}/100
            </span>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: "#F0F0F0" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${supplyIndex}%`, backgroundColor: supplyColor }}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: "#6B6B6B" }}>
            {supplyIndex < 40
              ? "Supply constraints detected"
              : supplyIndex < 65
                ? "Moderate supply availability"
                : "Adequate supply in market"}
          </p>
        </div>

        {/* Demand */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" style={{ color: demandColor }} />
              <span
                className="text-sm font-medium"
                style={{ color: "#3A3A3A" }}
              >
                Demand Index
              </span>
            </div>
            <span className="text-sm font-bold" style={{ color: "#111111" }}>
              {demandIndex}/100
            </span>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: "#F0F0F0" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${demandIndex}%`, backgroundColor: demandColor }}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: "#6B6B6B" }}>
            {demandIndex > 70
              ? "High consumer demand"
              : demandIndex > 50
                ? "Stable demand patterns"
                : "Below-average demand"}
          </p>
        </div>
      </div>
    </div>
  );
}
