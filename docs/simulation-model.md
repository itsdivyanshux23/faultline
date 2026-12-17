# Simulation model — planned

The intended engine is a discrete-event simulation (DES).

## Event types
- `REQUEST_ARRIVAL`
- `SERVICE_START`
- `SERVICE_COMPLETE`
- `LINK_DELIVERY`
- `REQUEST_SUCCESS`
- `REQUEST_FAILURE`
- `NODE_FAILURE`
- `NODE_RECOVERY`

## Core state
- Simulated time
- Priority queue ordered by event timestamp and stable sequence number
- Node runtime state (availability, active work, queue)
- Link runtime state (latency, bandwidth, packet loss)
- Request trace and aggregate metric windows

## Metrics
- Throughput (completed requests / simulated second)
- Error rate (failed / completed requests)
- p50, p95 and p99 end-to-end latency
- Per-node utilization
- Queue depth and queue wait time
- Cache hit ratio

All reported metrics must be derived from completed simulation events. The UI must label simulated values clearly.
