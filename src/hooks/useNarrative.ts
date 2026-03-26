import { useCallback, useEffect, useRef } from "react";
import { useStore } from "../store/useStore";
import { JAN6_NARRATIVE } from "../data/narrative";

export function useNarrative() {
  const {
    viewMode,
    playbackState,
    currentNarrativeIndex,
    setCurrentNarrativeIndex,
    setActiveEvent,
    setCurrentTime,
    setPlaybackState,
    events,
  } = useStore();

  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const currentStep =
    viewMode === "story" ? JAN6_NARRATIVE[currentNarrativeIndex] : null;

  const totalSteps = JAN6_NARRATIVE.length;

  const goToStep = useCallback(
    (index: number) => {
      if (index < 0 || index >= JAN6_NARRATIVE.length) return;

      const step = JAN6_NARRATIVE[index];
      setCurrentNarrativeIndex(index);

      const event = events.find((e) => e.id === step.eventId);
      if (event) {
        setActiveEvent(event);
        setCurrentTime(new Date(event.timestamp));
      }
    },
    [events, setActiveEvent, setCurrentTime, setCurrentNarrativeIndex]
  );

  const nextStep = useCallback(() => {
    if (currentNarrativeIndex < JAN6_NARRATIVE.length - 1) {
      goToStep(currentNarrativeIndex + 1);
    } else {
      setPlaybackState("paused");
    }
  }, [currentNarrativeIndex, goToStep, setPlaybackState]);

  const prevStep = useCallback(() => {
    if (currentNarrativeIndex > 0) {
      goToStep(currentNarrativeIndex - 1);
    }
  }, [currentNarrativeIndex, goToStep]);

  // Auto-advance in story mode
  useEffect(() => {
    if (viewMode !== "story" || playbackState !== "playing" || !currentStep)
      return;

    timerRef.current = setTimeout(() => {
      nextStep();
    }, currentStep.pauseDuration * 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [viewMode, playbackState, currentStep, nextStep]);

  return {
    currentStep,
    currentStepIndex: currentNarrativeIndex,
    totalSteps,
    goToStep,
    nextStep,
    prevStep,
    narrativeSteps: JAN6_NARRATIVE,
  };
}
