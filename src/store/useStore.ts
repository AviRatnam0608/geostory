import { create } from "zustand";
import type {
  GeoStoryEvent,
  ViewMode,
  PlaybackState,
  EventCategory,
} from "../types";

interface GeoStoryStore {
  // Event data
  events: GeoStoryEvent[];
  setEvents: (events: GeoStoryEvent[]) => void;

  // Timeline
  currentTime: Date;
  startTime: Date;
  endTime: Date;
  setCurrentTime: (time: Date) => void;

  // Playback
  playbackState: PlaybackState;
  playbackSpeed: number;
  setPlaybackState: (state: PlaybackState) => void;
  setPlaybackSpeed: (speed: number) => void;

  // Active event
  activeEvent: GeoStoryEvent | null;
  setActiveEvent: (event: GeoStoryEvent | null) => void;

  // View mode
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // Narrative
  currentNarrativeIndex: number;
  setCurrentNarrativeIndex: (index: number) => void;

  // Layer visibility
  visibleCategories: Set<EventCategory>;
  toggleCategory: (category: EventCategory) => void;

}

const JAN6_START = new Date("2021-01-06T11:00:00-05:00");
const JAN6_END = new Date("2021-01-06T21:00:00-05:00");

const ALL_CATEGORIES = new Set<EventCategory>([
  "crowd_movement",
  "breach",
  "confrontation",
  "speech",
  "law_enforcement",
  "legislative",
  "evacuation",
]);

export const useStore = create<GeoStoryStore>((set, get) => ({
  events: [],
  setEvents: (events) => set({ events }),

  currentTime: JAN6_START,
  startTime: JAN6_START,
  endTime: JAN6_END,
  setCurrentTime: (time) => set({ currentTime: time }),

  playbackState: "stopped",
  playbackSpeed: 1,
  setPlaybackState: (state) => set({ playbackState: state }),
  setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),

  activeEvent: null,
  setActiveEvent: (event) => set({ activeEvent: event }),

  viewMode: "story",
  setViewMode: (mode) => set({ viewMode: mode }),

  currentNarrativeIndex: 0,
  setCurrentNarrativeIndex: (index) => set({ currentNarrativeIndex: index }),

  visibleCategories: ALL_CATEGORIES,
  toggleCategory: (category) =>
    set((state) => {
      const next = new Set(state.visibleCategories);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return { visibleCategories: next };
    }),

}));
