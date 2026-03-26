export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/New_York",
  });
}

export function formatTimeRange(start: Date, end: Date): string {
  return `${formatTime(start)} — ${formatTime(end)} ET`;
}

export function timeToProgress(time: Date, start: Date, end: Date): number {
  return (
    (time.getTime() - start.getTime()) / (end.getTime() - start.getTime())
  );
}

export function progressToTime(progress: number, start: Date, end: Date): Date {
  const ms = start.getTime() + progress * (end.getTime() - start.getTime());
  return new Date(ms);
}
