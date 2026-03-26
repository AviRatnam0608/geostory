import { useEffect, useRef, useMemo } from "react";
import * as Cesium from "cesium";
import { useStore } from "../../store/useStore";
import { useNarrative } from "../../hooks/useNarrative";
import { CATEGORY_COLORS } from "../../types";
import type { GeoStoryEvent } from "../../types";

Cesium.Ion.defaultAccessToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIwNGY2MDY3YS04YTcwLTQ3NjctOWEwZC00MzEwZGEwNzA5ZjciLCJpZCI6NDA5MjExLCJpYXQiOjE3NzQ0ODgzMDd9.cFR7ibbIhK5oRAl5hvnPO-3iqiD4Sbp9M-DfFkH0K2Y";

export function GlobeViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const entitiesRef = useRef<Map<string, Cesium.Entity>>(new Map());

  const { events, activeEvent, setActiveEvent, viewMode, playbackState, currentTime, visibleCategories } = useStore();
  const { currentStep } = useNarrative();

  const visibleEvents = useMemo(() => {
    return events.filter((event) => {
      const eventTime = new Date(event.timestamp);
      return eventTime <= currentTime && visibleCategories.has(event.category);
    });
  }, [events, currentTime, visibleCategories]);

  // Initialize Cesium Viewer
  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return;

    const viewer = new Cesium.Viewer(containerRef.current, {
      timeline: false,
      animation: false,
      baseLayerPicker: false,
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      fullscreenButton: false,
      selectionIndicator: false,
      infoBox: false,
    });

    // Dark theme config
    viewer.scene.backgroundColor = Cesium.Color.fromCssColorString("#0f172a");
    viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString("#1e293b");
    viewer.scene.fog.enabled = true;
    viewer.scene.globe.enableLighting = true;

    // Initial camera — overview of DC / Capitol
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(-77.0091, 38.8897, 2500),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-40),
        roll: 0,
      },
      duration: 0,
    });

    // Click handler
    const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    handler.setInputAction((movement: { position: Cesium.Cartesian2 }) => {
      const picked = viewer.scene.pick(movement.position);
      if (Cesium.defined(picked) && picked.id && picked.id.eventData) {
        setActiveEvent(picked.id.eventData as GeoStoryEvent);
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    viewerRef.current = viewer;

    return () => {
      handler.destroy();
      if (!viewer.isDestroyed()) {
        viewer.destroy();
      }
      viewerRef.current = null;
    };
  }, [setActiveEvent]);

  // Sync entities with visible events
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const currentIds = new Set(visibleEvents.map((e) => e.id));
    const entityMap = entitiesRef.current;

    // Remove entities no longer visible
    for (const [id, entity] of entityMap) {
      if (!currentIds.has(id)) {
        viewer.entities.remove(entity);
        entityMap.delete(id);
      }
    }

    // Add/update visible entities
    for (const event of visibleEvents) {
      const isActive = activeEvent?.id === event.id;
      const color = Cesium.Color.fromCssColorString(
        CATEGORY_COLORS[event.category]
      );
      const scale = 0.6 + event.severity * 0.15;

      if (entityMap.has(event.id)) {
        const entity = entityMap.get(event.id)!;
        if (entity.billboard) {
          entity.billboard.scale = new Cesium.ConstantProperty(
            scale * (isActive ? 1.4 : 1)
          );
          entity.billboard.image = new Cesium.ConstantProperty(
            createMarkerCanvas(CATEGORY_COLORS[event.category], isActive)
          );
        }
        if (entity.label) {
          entity.label.show = new Cesium.ConstantProperty(isActive);
        }
      } else {
        const entity = viewer.entities.add({
          position: Cesium.Cartesian3.fromDegrees(
            event.coordinates.lng,
            event.coordinates.lat,
            event.coordinates.altitude ?? 0
          ),
          billboard: {
            image: createMarkerCanvas(
              CATEGORY_COLORS[event.category],
              isActive
            ),
            scale: scale * (isActive ? 1.4 : 1),
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
            disableDepthTestDistance: Number.POSITIVE_INFINITY,
          },
          label: {
            text: event.title,
            font: isActive ? "bold 14px sans-serif" : "12px sans-serif",
            fillColor: Cesium.Color.WHITE,
            outlineColor: Cesium.Color.BLACK,
            outlineWidth: 2,
            style: Cesium.LabelStyle.FILL_AND_OUTLINE,
            verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
            pixelOffset: new Cesium.Cartesian2(0, -40),
            heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
            disableDepthTestDistance: Number.POSITIVE_INFINITY,
            show: isActive,
          },
        });
        (entity as any).eventData = event;
        entityMap.set(event.id, entity);
      }
    }
  }, [visibleEvents, activeEvent]);

  // Fly to narrative step in story mode
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewMode !== "story" || !currentStep || playbackState !== "playing")
      return;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        currentStep.cameraPosition.lng,
        currentStep.cameraPosition.lat,
        currentStep.cameraPosition.altitude
      ),
      orientation: {
        heading: Cesium.Math.toRadians(currentStep.cameraPosition.heading),
        pitch: Cesium.Math.toRadians(currentStep.cameraPosition.pitch),
        roll: 0,
      },
      duration: currentStep.transitionDuration,
    });
  }, [viewMode, currentStep, playbackState]);

  // Fly to active event in explore mode
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewMode !== "explore" || !activeEvent) return;

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        activeEvent.coordinates.lng,
        activeEvent.coordinates.lat,
        activeEvent.coordinates.altitude ?? 500
      ),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-30),
        roll: 0,
      },
      duration: 2,
    });
  }, [viewMode, activeEvent]);

  return (
    <div
      ref={containerRef}
      style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
    />
  );
}

// Marker canvas cache + generator
const markerCache = new Map<string, string>();

function createMarkerCanvas(color: string, active: boolean): string {
  const key = `${color}-${active}`;
  if (markerCache.has(key)) return markerCache.get(key)!;

  const size = active ? 40 : 28;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size + 10;
  const ctx = canvas.getContext("2d")!;

  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;

  // Pin body
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  // Pin point
  ctx.beginPath();
  ctx.moveTo(size / 2 - 6, size / 2 + 8);
  ctx.lineTo(size / 2, size + 6);
  ctx.lineTo(size / 2 + 6, size / 2 + 8);
  ctx.fillStyle = color;
  ctx.fill();

  // White inner circle
  ctx.shadowColor = "transparent";
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 4, 0, Math.PI * 2);
  ctx.fillStyle = active ? "#ffffff" : "rgba(255,255,255,0.7)";
  ctx.fill();

  if (active) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const dataUrl = canvas.toDataURL();
  markerCache.set(key, dataUrl);
  return dataUrl;
}
