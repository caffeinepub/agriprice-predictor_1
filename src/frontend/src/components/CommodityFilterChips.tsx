import type { Commodity } from "../data/commodities";

interface CommodityFilterChipsProps {
  commodities: Commodity[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function CommodityFilterChips({
  commodities,
  selectedId,
  onSelect,
}: CommodityFilterChipsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {commodities.map((c) => {
        const isSelected = c.id === selectedId;
        return (
          <button
            key={c.id}
            type="button"
            data-ocid={`commodity.${c.id}.tab`}
            onClick={() => onSelect(c.id)}
            className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={
              isSelected
                ? {
                    backgroundColor: "#2F5D2E",
                    color: "white",
                    border: "2px solid #2F5D2E",
                  }
                : {
                    backgroundColor: "white",
                    color: "#3A3A3A",
                    border: "2px solid #E6E6E6",
                  }
            }
          >
            <span className="text-base">{c.emoji}</span>
            {c.name}
          </button>
        );
      })}
    </div>
  );
}
