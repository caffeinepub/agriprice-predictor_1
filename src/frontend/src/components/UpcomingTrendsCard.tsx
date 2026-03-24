import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlyOutlook } from "../utils/prediction";

interface UpcomingTrendsCardProps {
  monthlyOutlook: MonthlyOutlook[];
  commodityName: string;
}

export function UpcomingTrendsCard({
  monthlyOutlook,
  commodityName,
}: UpcomingTrendsCardProps) {
  const data = monthlyOutlook.map((o) => ({
    month: o.month,
    change: o.changePercent,
    direction: o.direction,
  }));

  const getColor = (direction: string) =>
    direction === "up"
      ? "#2E7D32"
      : direction === "down"
        ? "#C0392B"
        : "#9B9B9B";

  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value: number; payload: { direction: string } }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      const color = getColor(payload[0].payload.direction);
      return (
        <div className="bg-white border border-gray-200 rounded-lg shadow p-3 text-xs">
          <p className="font-semibold mb-1" style={{ color: "#3A3A3A" }}>
            {label}
          </p>
          <p style={{ color }}>
            {payload[0].value > 0 ? "+" : ""}
            {payload[0].value}% expected
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <h3 className="text-lg font-bold mb-1" style={{ color: "#111111" }}>
        Upcoming Trends & Forecasts
      </h3>
      <p className="text-xs mb-4" style={{ color: "#6B6B6B" }}>
        {commodityName} — Next 3 months outlook
      </p>
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#F0F0F0"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#6B6B6B" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#6B6B6B" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="change" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.month} fill={getColor(entry.direction)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-2">
        {[
          { label: "Rising", color: "#2E7D32" },
          { label: "Falling", color: "#C0392B" },
          { label: "Stable", color: "#9B9B9B" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: l.color }}
            />
            <span className="text-xs" style={{ color: "#6B6B6B" }}>
              {l.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
