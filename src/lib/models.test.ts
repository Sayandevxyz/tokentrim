import { describe, expect, it } from "vitest";
import { MODEL_CATALOG, MODEL_BY_ID } from "./models";
import { PROVIDER_IDS, WorkloadLineInputSchema } from "./schemas";

describe("Day 1 model catalog & schema integrity", () => {
  it("covers all 7 required providers with unique IDs and valid pricing", () => {
    const providersInCatalog = new Set(MODEL_CATALOG.map((m) => m.provider));
    for (const p of PROVIDER_IDS) {
      expect(providersInCatalog.has(p)).toBe(true);
    }
    expect(MODEL_BY_ID.size).toBe(MODEL_CATALOG.length);

    for (const model of MODEL_CATALOG) {
      expect(model.inputPer1M).toBeGreaterThan(0);
      expect(model.outputPer1M).toBeGreaterThan(0);
      expect(model.pricingSourceUrl).toMatch(/^https:\/\//);
      expect(model.checkedDate).toBe("2026-12-16");
    }
  });

  it("includes flagship, mid, and smallest tiers for every non-DeepSeek provider", () => {
    for (const provider of PROVIDER_IDS) {
      if (provider === "deepseek") {
        // DeepSeek's first-party pricing docs list 2 active models (flagship + mid/flash).
        const dsModels = MODEL_CATALOG.filter((m) => m.provider === "deepseek");
        expect(dsModels.length).toBeGreaterThanOrEqual(2);
        continue;
      }
      const tiers = new Set(
        MODEL_CATALOG.filter((m) => m.provider === provider).map((m) => m.tier),
      );
      expect(tiers.has("flagship")).toBe(true);
      expect(tiers.has("mid")).toBe(true);
      expect(tiers.has("smallest")).toBe(true);
    }
  });

  it("validates workload lines with zod strict bounds", () => {
    const valid = WorkloadLineInputSchema.safeParse({
      id: "line-1",
      label: "Support triage",
      modelId: "gpt-6.3-astra",
      requestsPerMonth: 250_000,
      avgInputTokens: 1800,
      avgOutputTokens: 350,
      taskType: "classification_extraction",
      qualityRequirement: "good_enough",
      repeatedPrefixPct: 45,
      batchablePct: 60,
    });
    expect(valid.success).toBe(true);

    const invalid = WorkloadLineInputSchema.safeParse({
      id: "line-1",
      modelId: "gpt-6.3-astra",
      requestsPerMonth: 0,
      avgInputTokens: -5,
      avgOutputTokens: 100,
      taskType: "chat",
      qualityRequirement: "frontier",
      repeatedPrefixPct: 120,
      batchablePct: 0,
    });
    expect(invalid.success).toBe(false);
  });
});
