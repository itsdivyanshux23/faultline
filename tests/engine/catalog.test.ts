import { describe, expect, it } from "vitest";
import { SERVICE_CATALOG } from "../../src/types";

describe("service catalog", () => {
  it("contains all supported infrastructure component types", () => {
    expect(Object.keys(SERVICE_CATALOG).sort()).toEqual([
      "cache", "client", "database", "loadBalancer", "queue", "server"
    ]);
  });
  it("defines positive capacities and non-negative base latency", () => {
    for (const service of Object.values(SERVICE_CATALOG)) {
      expect(service.capacity).toBeGreaterThan(0);
      expect(service.latency).toBeGreaterThanOrEqual(0);
    }
  });
});
