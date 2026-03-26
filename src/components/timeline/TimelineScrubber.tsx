import { useCallback, useRef } from "react";
import { useStore } from "../../store/useStore";
import { useTimeline } from "../../hooks/useTimeline";
import { formatTime, timeToProgress } from "../../utils/time";
import { CATEGORY_COLORS } from "../../types";
import type { GeoStoryEvent } from "../../types";

export function TimelineScrubber() {
  const { events, activeEvent, setActiveEvent } = useStore();
  const { currentTime, startTime, endTime, progress, setCurrentTime } =
    useTimeline();
  const trackRef = useRef<HTMLDivElement>(null);

  const handleTrackClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const clamped = Math.max(0, Math.min(1, x));
      const newTime = new Date(
        startTime.getTime() +
          clamped * (endTime.getTime() - startTime.getTime())
      );
      setCurrentTime(newTime);
    },
    [startTime, endTime, setCurrentTime]
  );

  const handleMarkerClick = useCallback(
    (event: GeoStoryEvent, e: React.MouseEvent) => {
      e.stopPropagation();
      setActiveEvent(event);
      setCurrentTime(new Date(event.timestamp));
    },
    [setActiveEvent, setCurrentTime]
  );

  return (
    <div className="w-full px-4">
      {/* Time labels */}
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>{formatTime(startTime)}</span>
        <span className="text-white font-medium">{formatTime(currentTime)}</span>
        <span>{formatTime(endTime)}</span>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="relative h-10 cursor-pointer group"
        onClick={handleTrackClick}
      >
        {/* Background track */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-gray-700 rounded-full" />

        {/* Progress fill */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 h-1 bg-red-500/60 rounded-full transition-all duration-100"
          style={{ width: `${progress * 100}%` }}
        />

        {/* Event markers */}
        {events.map((event) => {
          const pos = timeToProgress(
            new Date(event.timestamp),
            startTime,
            endTime
          );
          const isActive = activeEvent?.id === event.id;
          const color = CATEGORY_COLORS[event.category];

          return (
            <button
              key={event.id}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-transform hover:scale-150 z-10"
              style={{
                left: `${pos * 100}%`,
                transform: `translate(-50%, -50%) scale(${isActive ? 1.5 : 1})`,
              }}
              onClick={(e) => handleMarkerClick(event, e)}
              title={`${formatTime(new Date(event.timestamp))} — ${event.title}`}
            >
              <div
                className="rounded-full border-2 border-gray-900"
                style={{
                  width: isActive ? 14 : 10,
                  height: isActive ? 14 : 10,
                  backgroundColor: color,
                  boxShadow: isActive
                    ? `0 0 8px ${color}, 0 0 16px ${color}40`
                    : "none",
                }}
              />
            </button>
          );
        })}

        {/* Playhead */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg shadow-white/30 transition-all duration-100"
          style={{ left: `${progress * 100}%` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow" />
        </div>
      </div>
    </div>
  );
}
