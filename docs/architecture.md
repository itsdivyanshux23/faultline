# FAULTLINE architecture

## Current slice
The React application renders an interactive topology canvas using `@xyflow/react`. Zustand owns editable topology and preview state. Zustand persistence stores nodes and edges in browser local storage. Import/export uses a versioned JSON document.

## Target architecture
- **Presentation:** React components and React Flow.
- **Application state:** Zustand; editor state is separate from engine runtime state.
- **Domain model:** typed nodes, links, service configuration and validation.
- **Simulation runtime:** deterministic discrete-event engine in a Web Worker.
- **Persistence:** IndexedDB via Dexie for named projects and snapshots.
- **Reporting:** derived metrics and downloadable JSON/CSV reports.

## Current limitations
The current preview compares incoming requests per second with the sum of healthy app-server capacities. It is a UI integration placeholder, not a validated distributed-systems model. Do not interpret its metrics as production performance predictions.
