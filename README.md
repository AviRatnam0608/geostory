# GeoStory

**Transforming real-world events into explorable 3D narratives.**

A proof of concept exploring how spatial storytelling can change the way we understand complex events. Built with React, TypeScript, and CesiumJS.

## POC: January 6th, 2021

The proof of concept reconstructs the January 6th Capitol riot as an interactive 3D timeline, with 18 key events plotted on a 3D globe with precise timestamps and locations.

### Two Modes

- **Story Mode** — Guided camera flyovers with narration, automatically advancing through the chronological sequence of events
- **Explore Mode** — Free camera control, click any marker, scrub the timeline to filter visible events

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | React 18 + TypeScript |
| 3D Globe/Map | CesiumJS (via resium) |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Build Tool | Vite |

## Getting Started

```bash
npm install
npm run dev
```

### Cesium Ion Token

You'll need a free Cesium Ion token for 3D terrain and buildings:

1. Sign up at [ion.cesium.com](https://ion.cesium.com)
2. Create a default access token
3. Replace the placeholder token in `src/components/viewer/GlobeViewer.tsx`

## Project Structure

```
src/
├── components/
│   ├── viewer/      # CesiumJS 3D globe and markers
│   ├── timeline/    # Timeline scrubber and playback controls
│   ├── narrative/   # Story panel and event cards
│   └── ui/          # Mode toggle, layer controls
├── data/            # Event loaders and narrative sequences
├── hooks/           # Timeline, narrative, camera flight hooks
├── store/           # Zustand global state
├── types/           # TypeScript type definitions
└── utils/           # Geo, time, and Cesium utility functions
```

## Future Roadmap

- [ ] AI pipeline: LLM extracts events from news articles automatically
- [ ] Multiple event datasets (conflicts, natural disasters, sports plays)
- [ ] Collaborative editing: journalists add/verify events
- [ ] Embeddable widget for news sites
- [ ] VR mode via WebXR
- [ ] Real-time event streaming via WebSocket
