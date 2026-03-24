import type { PricePoint } from "../data/commodities";

export interface ForecastPoint {
  date: string;
  price: number;
  lower: number;
  upper: number;
  isForecast: boolean;
}

export interface ModelMetrics {
  mape: number;
  rmse: number;
  r2: number;
}

export interface MonthlyOutlook {
  month: string;
  direction: "up" | "down" | "stable";
  changePercent: number;
}

export interface PredictionResult {
  currentPrice: number;
  forecastPrice7d: number;
  changePercent: number;
  confidenceScore: number;
  sentiment: "Bullish" | "Bearish" | "Neutral";
  sentimentEmoji: string;
  metrics: ModelMetrics;
  monthlyOutlook: MonthlyOutlook[];
  chartData: ForecastPoint[];
}

function linearRegression(values: number[]): {
  slope: number;
  intercept: number;
  r2: number;
} {
  const n = values.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += values[i];
    sumXY += i * values[i];
    sumX2 += i * i;
  }
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const meanY = sumY / n;
  let ssTot = 0;
  let ssRes = 0;
  for (let i = 0; i < n; i++) {
    ssTot += (values[i] - meanY) ** 2;
    ssRes += (values[i] - (slope * i + intercept)) ** 2;
  }
  const r2 = ssTot === 0 ? 0 : Math.max(0, 1 - ssRes / ssTot);
  return { slope, intercept, r2 };
}

function movingAverage(values: number[], window: number): number {
  const slice = values.slice(-window);
  return slice.reduce((a, b) => a + b, 0) / slice.length;
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export function predict(prices: PricePoint[]): PredictionResult {
  const allValues = prices.map((p) => p.price);
  const last14 = allValues.slice(-14);
  const currentPrice = allValues[allValues.length - 1];

  const { slope, intercept, r2 } = linearRegression(last14);
  const ma7 = movingAverage(allValues, 7);

  const regressionForecast = slope * (last14.length - 1 + 7) + intercept;
  const forecastPrice7d =
    Math.round((0.6 * regressionForecast + 0.4 * ma7) * 10) / 10;

  const changePercent =
    Math.round(((forecastPrice7d - currentPrice) / currentPrice) * 1000) / 10;

  const confidenceScore = Math.round(60 + r2 * 35);

  const slopePercent = (slope / currentPrice) * 100;
  let sentiment: "Bullish" | "Bearish" | "Neutral";
  let sentimentEmoji: string;
  if (slopePercent > 1.5) {
    sentiment = "Bullish";
    sentimentEmoji = "📈";
  } else if (slopePercent < -1.5) {
    sentiment = "Bearish";
    sentimentEmoji = "📉";
  } else {
    sentiment = "Neutral";
    sentimentEmoji = "➡️";
  }

  const testValues = allValues.slice(-14, -7);
  const { slope: bs, intercept: bi } = linearRegression(
    allValues.slice(-21, -7),
  );
  let mapeSum = 0;
  let rmseSum = 0;
  for (let i = 0; i < 7; i++) {
    const predicted = bs * (allValues.slice(-21, -7).length - 1 + i) + bi;
    const actual = testValues[i] ?? currentPrice;
    mapeSum += Math.abs((actual - predicted) / actual);
    rmseSum += (actual - predicted) ** 2;
  }
  const mape = Math.round((mapeSum / 7) * 1000) / 10;
  const rmse = Math.round(Math.sqrt(rmseSum / 7) * 10) / 10;

  const monthlyOutlook: MonthlyOutlook[] = [
    {
      month: "Apr 2026",
      direction:
        slopePercent > 0.5 ? "up" : slopePercent < -0.5 ? "down" : "stable",
      changePercent: Math.round(slopePercent * 8 * 10) / 10,
    },
    {
      month: "May 2026",
      direction: r2 > 0.5 ? "up" : "stable",
      changePercent: Math.round(slopePercent * 12 * 10) / 10,
    },
    {
      month: "Jun 2026",
      direction: slope < 0 ? "down" : "stable",
      changePercent: Math.round(slopePercent * 6 * 10) / 10,
    },
  ];

  const last30 = prices.slice(-30);
  const lastDate = last30[last30.length - 1].date;
  const last14Values = allValues.slice(-14);
  const last14Mean = last14Values.reduce((a, b) => a + b, 0) / 14;
  const stdDev = Math.sqrt(
    last14Values.reduce((acc, v) => acc + (v - last14Mean) ** 2, 0) / 14,
  );

  const chartData: ForecastPoint[] = [
    ...last30.map((p) => ({
      date: p.date,
      price: p.price,
      lower: p.price,
      upper: p.price,
      isForecast: false,
    })),
    ...Array.from({ length: 7 }, (_, i) => {
      const fp =
        Math.round(
          (0.6 * (slope * (last14.length - 1 + i + 1) + intercept) +
            0.4 * ma7) *
            10,
        ) / 10;
      const band = stdDev * (1 + i * 0.1);
      return {
        date: addDays(lastDate, i + 1),
        price: fp,
        lower: Math.round((fp - band) * 10) / 10,
        upper: Math.round((fp + band) * 10) / 10,
        isForecast: true,
      };
    }),
  ];

  return {
    currentPrice,
    forecastPrice7d,
    changePercent,
    confidenceScore,
    sentiment,
    sentimentEmoji,
    metrics: { mape, rmse, r2: Math.round(r2 * 1000) / 1000 },
    monthlyOutlook,
    chartData,
  };
}
