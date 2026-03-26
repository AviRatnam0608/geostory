import type { GeoStoryEvent } from "../../types";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../types";
import { formatTime } from "../../utils/time";

interface NarrativeCardProps {
  event: GeoStoryEvent;
  isActive: boolean;
  onClick: () => void;
}

export function NarrativeCard({ event, isActive, onClick }: NarrativeCardProps) {
  const color = CATEGORY_COLORS[event.category];

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg transition-all ${
        isActive
          ? "bg-white/10 border border-white/20"
          : "hover:bg-white/5 border border-transparent"
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: color }}
        />
        <span className="text-xs text-gray-500">
          {formatTime(new Date(event.timestamp))}
        </span>
        <span
          className="text-[10px] uppercase tracking-wider ml-auto"
          style={{ color }}
        >
          {CATEGORY_LABELS[event.category]}
        </span>
      </div>
      <h3
        className={`text-sm font-medium leading-tight ${
          isActive ? "text-white" : "text-gray-300"
        }`}
      >
        {event.title}
      </h3>
    </button>
  );
}
