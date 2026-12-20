import {
  RING_PRICE_CENTS,
  RING_SIZES,
  ringOrderInProgress,
  ringOrderSchema,
} from "../index";

const base = {
  userId: "u1",
  ringSize: 12,
  status: "awaiting_payment" as const,
  amountCents: RING_PRICE_CENTS,
  currency: "usd",
  stripeSessionId: "cs_test_1",
  createdAt: new Date() as never,
  updatedAt: new Date() as never,
};

describe("ring order", () => {
  it("costs $99 and covers the whole sizes 7 to 13 (Pebble's size 6 is gold only)", () => {
    expect(RING_PRICE_CENTS).toBe(9900);
    expect([...RING_SIZES]).toEqual([7, 8, 9, 10, 11, 12, 13]);
  });

  it("accepts an order awaiting payment", () => {
    expect(ringOrderSchema.safeParse(base).success).toBe(true);
  });

  it("rejects a size Pebble does not sell", () => {
    expect(ringOrderSchema.safeParse({ ...base, ringSize: 12.5 }).success).toBe(false);
    expect(ringOrderSchema.safeParse({ ...base, ringSize: 15 }).success).toBe(false);
    expect(ringOrderSchema.safeParse({ ...base, ringSize: 6 }).success).toBe(false);
  });

  it("takes a shipping address once paid", () => {
    const paid = {
      ...base,
      status: "paid" as const,
      shipping: {
        name: "A Person",
        line1: "1 Main St",
        city: "Austin",
        state: "TX",
        postalCode: "78701",
        country: "US",
      },
    };
    expect(ringOrderSchema.safeParse(paid).success).toBe(true);
  });

  it("counts an order as in progress until it is delivered, cancelled or expired", () => {
    expect(ringOrderInProgress("awaiting_payment")).toBe(true);
    expect(ringOrderInProgress("paid")).toBe(true);
    expect(ringOrderInProgress("shipped")).toBe(true);
    expect(ringOrderInProgress("delivered")).toBe(false);
    expect(ringOrderInProgress("cancelled")).toBe(false);
    expect(ringOrderInProgress("expired")).toBe(false);
  });
});
