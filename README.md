# FAULTLINE

**Design. Simulate. Break. Understand.**

FAULTLINE is a local-first distributed-systems architecture editor and simulation studio. This repository contains the first implementation slice: a visual topology editor, service inspector, local persistence, JSON import/export, and a basic request-load preview.

> **Important:** the current request preview is intentionally a simplified capacity model. It is not yet a full discrete-event network simulator. Routing, queues, cache behaviour, network links, failure propagation and percentile latency are planned for later engine milestones.

## Requirements
- Windows 10/11
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```powershell
npm install
npm run dev
```
Open the local URL printed by Vite, usually `http://127.0.0.1:5173`.

## Build and test
```powershell
npm run build
npm test
npm run preview
```

## Current functionality
- Add Client, Load Balancer, App Server, Database, Cache and Message Queue nodes.
- Move nodes around the canvas, connect them, zoom and pan.
- Select nodes and edit their name, capacity, latency and health.
- Remove selected nodes and their connected edges.
- Load the demo architecture or clear the workspace.
- Start/pause a basic request-load preview.
- Persist the working topology in browser local storage.
- Import/export portable JSON architecture files.

## Project structure
```text
src/
  components/   Reusable React components (custom service node)
  engine/       Reserved for deterministic simulation engine
  features/     Product feature modules
  stores/       State currently consolidated in store.ts
  types.ts      Shared topology and service types
  store.ts      Zustand state and browser persistence
  App.tsx       Application shell and architecture editor
  styles.css    Cyber visual system
tests/          Test suite
docs/           Architecture and simulation documentation
```

## Roadmap
1. Foundation and topology editor
2. Validated topology model and project persistence
3. Deterministic discrete-event simulation engine in a Web Worker
4. Traffic routing, service queues and load-balancing algorithms
5. Failure injection, recovery and incident timelines
6. Metrics, scenario library, reports and automated tests

## License
MIT
