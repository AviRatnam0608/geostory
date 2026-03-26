import type { Source } from "../../types";

const TYPE_ICONS: Record<Source["type"], string> = {
  official_report: "📋",
  news: "📰",
  video: "🎥",
  social_media: "💬",
  court_document: "⚖️",
};

interface SourceBadgeProps {
  source: Source;
}

export function SourceBadge({ source }: SourceBadgeProps) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 text-xs text-gray-400 hover:text-white transition"
      title={`${source.name} (${source.type.replace(/_/g, " ")})`}
    >
      <span>{TYPE_ICONS[source.type]}</span>
      <span className="truncate max-w-[120px]">{source.name}</span>
    </a>
  );
}
