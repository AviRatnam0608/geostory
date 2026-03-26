export interface GeoStoryEvent {
  id: string;
  timestamp: string; // ISO 8601
  endTimestamp?: string;
  coordinates: {
    lat: number;
    lng: number;
    altitude?: number;
  };
  title: string;
  description: string;
  category: EventCategory;
  severity: 1 | 2 | 3 | 4 | 5;
  sources: Source[];
  media?: {
    type: "image" | "video";
    url: string;
    caption: string;
  }[];
}

export type EventCategory =
  | "crowd_movement"
  | "breach"
  | "confrontation"
  | "speech"
  | "law_enforcement"
  | "legislative"
  | "evacuation";

export interface Source {
  name: string;
  url: string;
  type:
    | "official_report"
    | "news"
    | "video"
    | "social_media"
    | "court_document";
}

export interface NarrativeStep {
  eventId: string;
  cameraPosition: {
    lat: number;
    lng: number;
    altitude: number;
    heading: number;
    pitch: number;
  };
  transitionDuration: number;
  narration: string;
  pauseDuration: number;
}

export type ViewMode = "story" | "explore";

export type PlaybackState = "playing" | "paused" | "stopped";

export interface TimelineState {
  currentTime: Date;
  startTime: Date;
  endTime: Date;
  playbackState: PlaybackState;
  playbackSpeed: number;
}

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  crowd_movement: "#f59e0b",
  breach: "#ef4444",
  confrontation: "#dc2626",
  speech: "#3b82f6",
  law_enforcement: "#6366f1",
  legislative: "#10b981",
  evacuation: "#f97316",
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  crowd_movement: "Crowd Movement",
  breach: "Breach",
  confrontation: "Confrontation",
  speech: "Speech / Statement",
  law_enforcement: "Law Enforcement",
  legislative: "Legislative",
  evacuation: "Evacuation",
};
