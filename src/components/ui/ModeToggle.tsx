import { useStore } from "../../store/useStore";
import type { ViewMode } from "../../types";

export function ModeToggle() {
  const { viewMode, setViewMode, setPlaybackState } = useStore();

  const handleModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    setPlaybackState("stopped");
  };

  return (
    <div className="flex rounded-lg overflow-hidden border border-white/10">
      <button
        onClick={() => handleModeChange("story")}
        className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition ${
          viewMode === "story"
            ? "bg-white/15 text-white"
            : "text-gray-400 hover:text-white hover:bg-white/5"
        }`}
      >
        Story
      </button>
      <button
        onClick={() => handleModeChange("explore")}
        className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition ${
          viewMode === "explore"
            ? "bg-white/15 text-white"
            : "text-gray-400 hover:text-white hover:bg-white/5"
        }`}
      >
        Explore
      </button>
    </div>
  );
}
