import * as Cesium from "cesium";
import type { EventCategory } from "../types";
import { CATEGORY_COLORS } from "../types";

export function getCategoryColor(
  category: EventCategory
): Cesium.Color {
  const hex = CATEGORY_COLORS[category];
  return Cesium.Color.fromCssColorString(hex);
}

export function getSeverityScale(severity: number): number {
  return 0.6 + severity * 0.15;
}
