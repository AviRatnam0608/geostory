import { useEffect, useRef, useCallback } from "react";
import { useStore } from "../store/useStore";

const REAL_TIME_PER_MINUTE = 500; // ms of real time per minute of event time at 1x speed

export function useTimeline() {
  const {
    currentTime,
    startTime,
    endTime,
    playbackState,
    playbackSpeed,
    setCurrentTime,
    setPlaybackState,
    events,
  } = useStore();

  const animationFrameRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);

  const tick = useCallback(
    (timestamp: number) => {
      if (playbackState !== "playing") return;

      if (lastTickRef.current === 0) {
        lastTickRef.current = timestamp;
      }

      const deltaMs = timestamp - lastTickRef.current;
      lastTickRef.current = timestamp;

      // Convert real time delta to event time delta
      const eventMinutes = (deltaMs / REAL_TIME_PER_MINUTE) * playbackSpeed;
      const newTime = new Date(
        currentTime.getTime() + eventMinutes * 60 * 1000
      );

      if (newTime >= endTime) {
        setCurrentTime(endTime);
        setPlaybackState("paused");
        return;
      }

      setCurrentTime(newTime);
      animationFrameRef.current = requestAnimationFrame(tick);
    },
    [
      currentTime,
      endTime,
      playbackState,
      playbackSpeed,
      setCurrentTime,
      setPlaybackState,
    ]
  );

  useEffect(() => {
    if (playbackState === "playing") {
      lastTickRef.current = 0;
      animationFrameRef.current = requestAnimationFrame(tick);
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [playbackState, tick]);

  const play = useCallback(() => setPlaybackState("playing"), [setPlaybackState]);
  const pause = useCallback(() => setPlaybackState("paused"), [setPlaybackState]);
  const stop = useCallback(() => {
    setPlaybackState("stopped");
    setCurrentTime(startTime);
  }, [setPlaybackState, setCurrentTime, startTime]);

  const seekToEvent = useCallback(
    (eventId: string) => {
      const event = events.find((e) => e.id === eventId);
      if (event) {
        setCurrentTime(new Date(event.timestamp));
      }
    },
    [events, setCurrentTime]
  );

  const progress =
    (currentTime.getTime() - startTime.getTime()) /
    (endTime.getTime() - startTime.getTime());

  return {
    currentTime,
    startTime,
    endTime,
    playbackState,
    playbackSpeed,
    progress,
    play,
    pause,
    stop,
    seekToEvent,
    setCurrentTime,
  };
}
