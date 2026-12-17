import { costUsdFor, priceForModel } from "./llmPricing";

describe("Claude prices", () => {
  it("prices Sonnet 5.5 with cache reads at their own rate", () => {
    // 500K fresh at $2, 500K cache reads at $0.10, 100K out at $10.
    expect(
      costUsdFor({ model: "claude-sonnet-5-5", inputTokens: 1_000_000, cachedInputTokens: 500_000, outputTokens: 100_000 }),
    ).toBeCloseTo(2.05, 6);
  });

  it("knows the models the server calls", () => {
    for (const model of ["claude-sonnet-5-5", "claude-sonnet-5", "claude-haiku-5-5"]) {
      expect(priceForModel(model)).not.toBeNull();
    }
  });
});
