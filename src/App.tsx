import { useEffect } from "react";
import { GlobeViewer } from "./components/viewer/GlobeViewer";
import { TimelineScrubber } from "./components/timeline/TimelineScrubber";
import { PlaybackControls } from "./components/timeline/PlaybackControls";
import { NarrativePanel } from "./components/narrative/NarrativePanel";
import { ModeToggle } from "./components/ui/ModeToggle";
import { LayerControls } from "./components/ui/LayerControls";
import { useStore } from "./store/useStore";
import { loadEvents } from "./data/events";

export default function App() {
  const { setEvents } = useStore();

  useEffect(() => {
    loadEvents().then(setEvents).catch(console.error);
  }, [setEvents]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gray-950">
      {/* 3D Globe — full screen background */}
      <GlobeViewer />

      {/* Top bar: logo + mode toggle + layer controls */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-3">
          <h1 className="text-lg font-bold tracking-tight">
            <span className="text-white">Geo</span>
            <span className="text-red-500">Story</span>
          </h1>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 border border-gray-700 px-2 py-0.5 rounded">
            Jan 6, 2021
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <ModeToggle />
          <LayerControls />
        </div>
      </div>

      {/* Right side: narrative panel */}
      <div className="absolute top-16 right-4 bottom-24 z-10 pointer-events-auto">
        <NarrativePanel />
      </div>

      {/* Bottom bar: timeline + playback */}
      <div className="absolute bottom-0 left-0 right-0 z-10 glass-panel border-t border-white/10">
        <div className="p-3">
          <div className="flex items-center gap-4">
            <PlaybackControls />
            <div className="flex-1">
              <TimelineScrubber />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
