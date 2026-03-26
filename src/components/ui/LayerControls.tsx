import { useState } from "react";
import { useStore } from "../../store/useStore";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "../../types";
import type { EventCategory } from "../../types";

const CATEGORIES: EventCategory[] = [
  "crowd_movement",
  "breach",
  "confrontation",
  "speech",
  "law_enforcement",
  "legislative",
  "evacuation",
];

export function LayerControls() {
  const { visibleCategories, toggleCategory } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg border border-white/10 hover:bg-white/10 transition"
        title="Toggle event layers"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="12 2 2 7 12 12 22 7" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 glass-panel rounded-lg p-3 w-52 z-50">
          <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
            Event Layers
          </h4>
          <div className="space-y-1">
            {CATEGORIES.map((cat) => {
              const isVisible = visibleCategories.has(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`flex items-center gap-2 w-full px-2 py-1.5 rounded text-left text-sm transition ${
                    isVisible
                      ? "text-white"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-sm shrink-0"
                    style={{
                      backgroundColor: isVisible
                        ? CATEGORY_COLORS[cat]
                        : "transparent",
                      border: `1.5px solid ${CATEGORY_COLORS[cat]}`,
                    }}
                  />
                  <span>{CATEGORY_LABELS[cat]}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
