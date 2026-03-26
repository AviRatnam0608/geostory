import { useTimeline } from "../../hooks/useTimeline";
import { useNarrative } from "../../hooks/useNarrative";
import { useStore } from "../../store/useStore";

export function PlaybackControls() {
  const { playbackState, playbackSpeed, play, pause, stop } = useTimeline();
  const { currentStepIndex, totalSteps, nextStep, prevStep } = useNarrative();
  const { viewMode, setPlaybackSpeed } = useStore();

  const speeds = [0.5, 1, 2, 4];

  return (
    <div className="flex items-center gap-3">
      {/* Story mode step controls */}
      {viewMode === "story" && (
        <button
          onClick={prevStep}
          disabled={currentStepIndex === 0}
          className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
          title="Previous event"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="19 20 9 12 19 4" />
            <line x1="5" y1="19" x2="5" y2="5" />
          </svg>
        </button>
      )}

      {/* Play/Pause */}
      <button
        onClick={playbackState === "playing" ? pause : play}
        className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition"
        title={playbackState === "playing" ? "Pause" : "Play"}
      >
        {playbackState === "playing" ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <polygon points="5 3 19 12 5 21" />
          </svg>
        )}
      </button>

      {/* Stop */}
      <button
        onClick={stop}
        className="p-2 rounded-lg hover:bg-white/10 transition"
        title="Stop and reset"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      </button>

      {/* Story mode next */}
      {viewMode === "story" && (
        <button
          onClick={nextStep}
          disabled={currentStepIndex === totalSteps - 1}
          className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
          title="Next event"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="5 4 15 12 5 20" />
            <line x1="19" y1="5" x2="19" y2="19" />
          </svg>
        </button>
      )}

      {/* Divider */}
      <div className="w-px h-6 bg-white/20" />

      {/* Speed control */}
      <div className="flex items-center gap-1">
        {speeds.map((speed) => (
          <button
            key={speed}
            onClick={() => setPlaybackSpeed(speed)}
            className={`px-2 py-1 text-xs rounded transition ${
              playbackSpeed === speed
                ? "bg-white/20 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            {speed}x
          </button>
        ))}
      </div>

      {/* Step indicator for story mode */}
      {viewMode === "story" && (
        <>
          <div className="w-px h-6 bg-white/20" />
          <span className="text-xs text-gray-400">
            {currentStepIndex + 1} / {totalSteps}
          </span>
        </>
      )}
    </div>
  );
}
