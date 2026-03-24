import { Badge } from "@/components/ui/badge";
import { ChevronDown, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Commodity } from "../data/commodities";
import type { PredictionResult } from "../utils/prediction";

interface MainCommodityCardProps {
  commodity: Commodity;
  prediction: PredictionResult;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

const BRAND = "#2F5D2E";

export function MainCommodityCard({
  commodity,
  prediction,
}: MainCommodityCardProps) {
  const [chartMode, setChartMode] = useState<"trend" | "forecast">("trend");
  const [activeMetric, setActiveMetric] = useState("Price");

  const priceChange = prediction.changePercent;
  const isUp = priceChange > 0;

  const sentimentColor =
    prediction.sentiment === "Bullish"
      ? "#16a34a"
      : prediction.sentiment === "Bearish"
        ? "#dc2626"
        : "#d97706";

  const unit = commodity.unit.includes("quintal") ? "₹/qtl" : "₹/kg";

  const trendData = prediction.chartData.filter((p) => !p.isForecast);
  const forecastData = prediction.chartData;
  const splitIdx = trendData.length - 1;
  const chartData = chartMode === "trend" ? trendData : forecastData;

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs">
          <p className="font-semibold mb-1 text-gray-700">{label}</p>
          <p style={{ color: BRAND }}>₹{payload[0]?.value?.toFixed(1)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{commodity.emoji}</span>
            <h2 className="text-xl font-bold" style={{ color: "#111111" }}>
              {commodity.name}, {commodity.grade}
            </h2>
          </div>
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            📍 {commodity.market} · {commodity.unit}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-medium border rounded-lg px-3 py-1.5"
          style={{ borderColor: "#E6E6E6", color: "#3A3A3A" }}
          data-ocid="main_card.metric.select"
          onClick={() =>
            setActiveMetric(activeMetric === "Price" ? "Volume" : "Price")
          }
        >
          {activeMetric} <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="rounded-xl p-4" style={{ backgroundColor: "#E4F0DD" }}>
          <p className="text-xs font-medium mb-1" style={{ color: "#6B6B6B" }}>
            Current Price
          </p>
          <p className="text-2xl font-bold" style={{ color: "#111111" }}>
            ₹{prediction.currentPrice}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#6B6B6B" }}>
            {unit}
          </p>
        </div>

        <div className="rounded-xl p-4" style={{ backgroundColor: "#E4F0DD" }}>
          <p className="text-xs font-medium mb-1" style={{ color: "#6B6B6B" }}>
            7-Day Forecast
          </p>
          <p className="text-2xl font-bold" style={{ color: "#111111" }}>
            ₹{prediction.forecastPrice7d}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            {isUp ? (
              <TrendingUp
                className="w-3.5 h-3.5"
                style={{ color: "#16a34a" }}
              />
            ) : (
              <TrendingDown
                className="w-3.5 h-3.5"
                style={{ color: "#dc2626" }}
              />
            )}
            <span
              className="text-xs font-medium"
              style={{ color: isUp ? "#16a34a" : "#dc2626" }}
            >
              {isUp ? "+" : ""}
              {priceChange}%
            </span>
          </div>
        </div>

        <div className="rounded-xl p-4" style={{ backgroundColor: "#E4F0DD" }}>
          <p className="text-xs font-medium mb-1" style={{ color: "#6B6B6B" }}>
            Confidence
          </p>
          <p className="text-2xl font-bold" style={{ color: "#111111" }}>
            {prediction.confidenceScore}%
          </p>
          <div className="mt-1.5 h-1.5 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${prediction.confidenceScore}%`,
                backgroundColor: BRAND,
              }}
            />
          </div>
        </div>

        <div className="rounded-xl p-4" style={{ backgroundColor: "#E4F0DD" }}>
          <p className="text-xs font-medium mb-1" style={{ color: "#6B6B6B" }}>
            Market Sentiment
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl">{prediction.sentimentEmoji}</span>
            <Badge
              className="text-xs font-semibold px-2 py-0.5"
              style={{
                backgroundColor: `${sentimentColor}20`,
                color: sentimentColor,
                border: "none",
              }}
            >
              {prediction.sentiment}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {(["trend", "forecast"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            data-ocid={`main_card.chart_${mode}.tab`}
            onClick={() => setChartMode(mode)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            style={
              chartMode === mode
                ? { backgroundColor: "#2F5D2E", color: "white" }
                : { backgroundColor: "#F5F5F5", color: "#3A3A3A" }
            }
          >
            {mode === "trend" ? "Price Trend" : "AI Forecast"}
          </button>
        ))}
      </div>

      <div className="h-64">
        {chartMode === "trend" ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 11, fill: "#6B6B6B" }}
                tickLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6B6B6B" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="price"
                stroke={BRAND}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, fill: BRAND }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2F5D2E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2F5D2E" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 11, fill: "#6B6B6B" }}
                tickLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6B6B6B" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="upper"
                stroke="none"
                fill="url(#confidenceBand)"
                fillOpacity={1}
              />
              <Area
                type="monotone"
                dataKey="lower"
                stroke="none"
                fill="white"
                fillOpacity={1}
              />
              {splitIdx >= 0 && (
                <ReferenceLine
                  x={chartData[splitIdx]?.date}
                  stroke="#E6E6E6"
                  strokeDasharray="4 4"
                />
              )}
              <Line
                type="monotone"
                dataKey="price"
                stroke={BRAND}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, fill: BRAND }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
