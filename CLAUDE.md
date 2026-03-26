# GeoStory - Claude Code Instructions

## Project Overview
GeoStory is an interactive 3D event narrative viewer. The POC reconstructs the
January 6th 2021 Capitol riot as an explorable 3D timeline.

## Tech Stack
- React 18 + TypeScript + Vite
- CesiumJS (direct API, no resium) + `vite-plugin-cesium`
- Zustand for state management
- Tailwind CSS for styling

## Architecture Rules
- All 3D rendering goes through CesiumJS direct API (resium removed due to ESM compat issues)
- Event data lives in public/data/ as JSON, loaded at runtime
- Two modes: Story (guided camera) and Explore (free camera)
- Timeline state is the single source of truth for what's visible
- Camera transitions use Cesium's Camera.flyTo() with easing

## File Organization
- components/viewer/ — CesiumJS viewer and 3D elements
- components/timeline/ — Timeline scrubber and playback
- components/narrative/ — Story panel and event cards
- hooks/ — Custom hooks for timeline, narrative, camera
- store/ — Zustand store
- types/ — Shared TypeScript types
- utils/ — Pure utility functions

## Key Patterns
- CesiumJS Viewer is initialized via useRef + useEffect, not resium
- Entities are managed imperatively via viewer.entities.add/remove
- Zustand store holds: currentTime, playbackState, activeEvent, viewMode
- Timeline scrubber dispatches time changes to store, viewer reacts
- Derived state (visibleEvents) uses useMemo, NOT store selectors with .filter()

## Styling
- Dark theme — the 3D globe looks best on dark backgrounds
- Tailwind for layout, custom CSS for timeline scrubber
- Narrative panel: semi-transparent overlay on the right side
- Use backdrop-blur for glassmorphism on panels over the 3D view

## When Building New Features
1. Define types first in types/index.ts
2. Add event data to public/data/jan6/events.json
3. Build the React component
4. Connect to Zustand store
5. Test with story mode playback

## CesiumJS Notes
- Cesium Ion token must be set: Ion.defaultAccessToken = 'YOUR_TOKEN'
- Use Cesium.Cartesian3.fromDegrees(lng, lat, alt) for coordinates
- Camera flyTo accepts destination + orientation (heading, pitch, roll)
- Cesium's Clock can drive timeline but we use our own for more control
