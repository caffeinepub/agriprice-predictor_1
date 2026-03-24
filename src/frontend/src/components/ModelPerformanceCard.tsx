import type { ModelMetrics } from "../utils/prediction";

interface ModelPerformanceCardProps {
  metrics: ModelMetrics;
  confidenceScore: number;
  commodityName: string;
}

function GaugeArc({ percent, color }: { percent: number; color: string }) {
  const radius = 60;
  const cx = 80;
  const cy = 80;
  const fillAngle = (percent / 100) * 180;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const bgStart = {
    x: cx + radius * Math.cos(toRad(180)),
    y: cy + radius * Math.sin(toRad(180)),
  };
  const bgEnd = {
    x: cx + radius * Math.cos(toRad(0)),
    y: cy + radius * Math.sin(toRad(0)),
  };

  const fillEndAngle = 180 - fillAngle;
  const fillEnd = {
    x: cx + radius * Math.cos(toRad(fillEndAngle)),
    y: cy + radius * Math.sin(toRad(fillEndAngle)),
  };

  return (
    <svg
      width="160"
      height="90"
      viewBox="0 0 160 90"
      role="img"
      aria-label={`Model accuracy gauge: ${percent}%`}
    >
      <title>Model Accuracy Gauge</title>
      <path
        d={`M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 0 1 ${bgEnd.x} ${bgEnd.y}`}
        fill="none"
        stroke="#F0F0F0"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {percent > 0 && (
        <path
          d={`M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 ${fillAngle > 180 ? 1 : 0} 1 ${fillEnd.x} ${fillEnd.y}`}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
        />
      )}
      <text
        x={cx}
        y={cy - 5}
        textAnchor="middle"
        fill="#111111"
        fontSize="20"
        fontWeight="bold"
      >
        {percent}%
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#6B6B6B" fontSize="9">
        Accuracy
      </text>
    </svg>
  );
}

export function ModelPerformanceCard({
  metrics,
  confidenceScore,
  commodityName,
}: ModelPerformanceCardProps) {
  const gaugeColor =
    confidenceScore >= 85
      ? "#16a34a"
      : confidenceScore >= 70
        ? "#2F5D2E"
        : confidenceScore >= 60
          ? "#d97706"
          : "#dc2626";

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <h3 className="text-lg font-bold mb-4" style={{ color: "#111111" }}>
        Model Performance & Accuracy
      </h3>

      <div className="flex items-center justify-between mb-5">
        <div className="flex flex-col justify-center">
          <GaugeArc percent={confidenceScore} color={gaugeColor} />
          <p className="text-xs text-center mt-1" style={{ color: "#6B6B6B" }}>
            {commodityName} Model
          </p>
        </div>

        <div className="flex flex-col gap-3 flex-1 ml-4">
          <div
            className="rounded-lg p-3"
            style={{ backgroundColor: "#F9F9F9" }}
          >
            <p className="text-xs font-medium" style={{ color: "#6B6B6B" }}>
              MAPE
            </p>
            <p className="text-xl font-bold" style={{ color: "#111111" }}>
              {metrics.mape}%
            </p>
            <p className="text-xs" style={{ color: "#9B9B9B" }}>
              Mean Absolute % Error
            </p>
          </div>
          <div
            className="rounded-lg p-3"
            style={{ backgroundColor: "#F9F9F9" }}
          >
            <p className="text-xs font-medium" style={{ color: "#6B6B6B" }}>
              RMSE
            </p>
            <p className="text-xl font-bold" style={{ color: "#111111" }}>
              ₹{metrics.rmse}
            </p>
            <p className="text-xs" style={{ color: "#9B9B9B" }}>
              Root Mean Square Error
            </p>
          </div>
          <div
            className="rounded-lg p-3"
            style={{ backgroundColor: "#F9F9F9" }}
          >
            <p className="text-xs font-medium" style={{ color: "#6B6B6B" }}>
              R² Score
            </p>
            <p className="text-xl font-bold" style={{ color: "#111111" }}>
              {metrics.r2}
            </p>
            <p className="text-xs" style={{ color: "#9B9B9B" }}>
              Coefficient of determination
            </p>
          </div>
        </div>
      </div>

      <div
        className="rounded-lg px-3 py-2 text-xs"
        style={{ backgroundColor: "#E4F0DD", color: "#2F5D2E" }}
      >
        ℹ️ Backtested on last 7 days of actual market data
      </div>
    </div>
  );
}
