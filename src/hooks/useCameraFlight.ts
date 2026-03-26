import { useCallback, useRef } from "react";
import * as Cesium from "cesium";
import type { NarrativeStep, GeoStoryEvent } from "../types";

export function useCameraFlight() {
  const viewerRef = useRef<Cesium.Viewer | null>(null);

  const setViewer = useCallback((viewer: Cesium.Viewer | null) => {
    viewerRef.current = viewer;
  }, []);

  const flyToEvent = useCallback((event: GeoStoryEvent, duration = 2) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        event.coordinates.lng,
        event.coordinates.lat,
        event.coordinates.altitude ?? 500
      ),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-30),
        roll: 0,
      },
      duration,
    });
  }, []);

  const flyToNarrativeStep = useCallback((step: NarrativeStep) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        step.cameraPosition.lng,
        step.cameraPosition.lat,
        step.cameraPosition.altitude
      ),
      orientation: {
        heading: Cesium.Math.toRadians(step.cameraPosition.heading),
        pitch: Cesium.Math.toRadians(step.cameraPosition.pitch),
        roll: 0,
      },
      duration: step.transitionDuration,
    });
  }, []);

  const flyToOverview = useCallback(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(-77.0091, 38.8897, 2000),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-45),
        roll: 0,
      },
      duration: 3,
    });
  }, []);

  return { viewerRef, setViewer, flyToEvent, flyToNarrativeStep, flyToOverview };
}
