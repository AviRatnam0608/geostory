import { useStore } from "../../store/useStore";
import { useNarrative } from "../../hooks/useNarrative";

import { SourceBadge } from "./SourceBadge";
import { formatTime } from "../../utils/time";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "../../types";

export function NarrativePanel() {
  const { activeEvent, viewMode } = useStore();
  const { currentStep, currentStepIndex, totalSteps, goToStep } =
    useNarrative();

  if (!activeEvent) {
    return (
      <div className="glass-panel rounded-xl p-6 w-80 max-h-[calc(100vh-180px)] overflow-y-auto narrative-scroll">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-3">🌍</div>
          <h3 className="text-lg font-semibold text-white mb-2">GeoStory</h3>
          <p className="text-sm">
            {viewMode === "story"
              ? "Press play to begin the guided narrative of January 6th, 2021."
              : "Click on any event marker to see details, or use the timeline to navigate."}
          </p>
        </div>
      </div>
    );
  }

  const categoryColor = CATEGORY_COLORS[activeEvent.category];

  return (
    <div className="glass-panel rounded-xl w-80 max-h-[calc(100vh-180px)] overflow-y-auto narrative-scroll">
      {/* Category badge & time */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: categoryColor }}
          />
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: categoryColor }}>
            {CATEGORY_LABELS[activeEvent.category]}
          </span>
          <span className="text-xs text-gray-500 ml-auto">
            {formatTime(new Date(activeEvent.timestamp))}
          </span>
        </div>
        <h2 className="text-lg font-bold text-white leading-tight">
          {activeEvent.title}
        </h2>
      </div>

      {/* Narration text (story mode) */}
      {viewMode === "story" && currentStep && (
        <div className="px-4 py-3 border-b border-white/10 bg-white/5">
          <p className="text-sm text-gray-300 leading-relaxed italic">
            "{currentStep.narration}"
          </p>
        </div>
      )}

      {/* Event description */}
      <div className="p-4">
        <p className="text-sm text-gray-300 leading-relaxed mb-4">
          {activeEvent.description}
        </p>

        {/* Severity indicator */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs text-gray-500">Severity</span>
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className="w-4 h-1.5 rounded-full"
                style={{
                  backgroundColor:
                    level <= activeEvent.severity
                      ? categoryColor
                      : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Sources */}
        {activeEvent.sources.length > 0 && (
          <div>
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              Sources
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {activeEvent.sources.map((source, i) => (
                <SourceBadge key={i} source={source} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Story mode step navigation dots */}
      {viewMode === "story" && (
        <div className="px-4 pb-4 flex items-center justify-center gap-1.5">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToStep(i)}
              className={`rounded-full transition-all ${
                i === currentStepIndex
                  ? "w-6 h-2 bg-white"
                  : i < currentStepIndex
                  ? "w-2 h-2 bg-white/40"
                  : "w-2 h-2 bg-white/15"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
