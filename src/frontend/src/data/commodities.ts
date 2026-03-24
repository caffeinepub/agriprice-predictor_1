export interface PricePoint {
  date: string;
  price: number;
}

export interface Commodity {
  id: string;
  name: string;
  emoji: string;
  category: "Vegetable" | "Fruit" | "Grain";
  unit: string;
  market: string;
  grade: string;
  prices: PricePoint[];
}

// Seeded pseudo-random for deterministic data
function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function generatePrices(
  baseMin: number,
  baseMax: number,
  seed: number,
  trend = 0,
): PricePoint[] {
  const rand = seededRand(seed);
  const prices: PricePoint[] = [];
  const today = new Date(2026, 2, 24); // March 24 2026
  let price = baseMin + (baseMax - baseMin) * 0.5;

  for (let i = 59; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    // Add seasonal wave + random noise + trend
    const wave = Math.sin((i / 60) * Math.PI * 2) * (baseMax - baseMin) * 0.15;
    const noise = (rand() - 0.5) * (baseMax - baseMin) * 0.12;
    const trendEffect = trend * (60 - i) * 0.01;
    price = Math.max(
      baseMin,
      Math.min(baseMax, price + wave * 0.1 + noise + trendEffect),
    );
    prices.push({ date: dateStr, price: Math.round(price * 10) / 10 });
  }
  return prices;
}

export const commodities: Commodity[] = [
  {
    id: "tomato",
    name: "Tomato",
    emoji: "🍅",
    category: "Vegetable",
    unit: "per kg",
    market: "Nashik Market",
    grade: "Grade A",
    prices: generatePrices(20, 80, 1001, 0.3),
  },
  {
    id: "potato",
    name: "Potato",
    emoji: "🥔",
    category: "Vegetable",
    unit: "per kg",
    market: "Agra Mandi",
    grade: "Grade A",
    prices: generatePrices(15, 35, 1002, 0.1),
  },
  {
    id: "onion",
    name: "Onion",
    emoji: "🧅",
    category: "Vegetable",
    unit: "per kg",
    market: "Lasalgaon Mandi",
    grade: "Grade A",
    prices: generatePrices(25, 70, 1003, -0.2),
  },
  {
    id: "wheat",
    name: "Wheat",
    emoji: "🌾",
    category: "Grain",
    unit: "per quintal",
    market: "Bhopal Mandi",
    grade: "Grade A",
    prices: generatePrices(2000, 2500, 1004, 0.15),
  },
  {
    id: "rice",
    name: "Rice",
    emoji: "🍚",
    category: "Grain",
    unit: "per quintal",
    market: "Raipur Mandi",
    grade: "Grade B",
    prices: generatePrices(3000, 4500, 1005, 0.2),
  },
  {
    id: "apple",
    name: "Apple",
    emoji: "🍎",
    category: "Fruit",
    unit: "per kg",
    market: "Shimla Mandi",
    grade: "Grade A",
    prices: generatePrices(80, 180, 1006, -0.1),
  },
  {
    id: "mango",
    name: "Mango",
    emoji: "🥭",
    category: "Fruit",
    unit: "per kg",
    market: "Ratnagiri Market",
    grade: "Grade A",
    prices: generatePrices(60, 150, 1007, 0.4),
  },
  {
    id: "cauliflower",
    name: "Cauliflower",
    emoji: "🥦",
    category: "Vegetable",
    unit: "per kg",
    market: "Pune Mandi",
    grade: "Grade B",
    prices: generatePrices(20, 60, 1008, -0.15),
  },
  {
    id: "cabbage",
    name: "Cabbage",
    emoji: "🥬",
    category: "Vegetable",
    unit: "per kg",
    market: "Bengaluru Mandi",
    grade: "Grade A",
    prices: generatePrices(15, 40, 1009, 0.05),
  },
  {
    id: "carrot",
    name: "Carrot",
    emoji: "🥕",
    category: "Vegetable",
    unit: "per kg",
    market: "Ooty Market",
    grade: "Grade A",
    prices: generatePrices(25, 55, 1010, 0.2),
  },
];
