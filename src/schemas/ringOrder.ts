import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/** The Impulse ring, in US cents: Pebble's price for the Index 01, shipping included. */
export const RING_PRICE_CENTS = 9900;
export const RING_CURRENCY = "usd";

/** Pebble Index 01 whole sizes we sell (US sizing). */
export const RING_SIZES = [6, 7, 8, 9, 10, 11, 12, 13] as const;

/**
 * Where an order is. `awaiting_payment` until Stripe confirms; then we flash
 * and repackage (`paid` → `preparing`), ship and deliver. `expired` is a
 * checkout nobody finished, `cancelled` one we stopped.
 */
export const ringOrderStatusSchema = z.enum([
  "awaiting_payment",
  "paid",
  "preparing",
  "shipped",
  "delivered",
  "cancelled",
  "expired",
]);
export type RingOrderStatus = z.infer<typeof ringOrderStatusSchema>;

export const ringShippingAddressSchema = z.object({
  name: z.string(),
  line1: z.string(),
  line2: z.string().nullable().optional(),
  city: z.string(),
  state: z.string().nullable().optional(),
  postalCode: z.string(),
  country: z.string(),
});
export type RingShippingAddress = z.infer<typeof ringShippingAddressSchema>;

/** `users/{userId}/ringOrders/{orderId}`. */
export const ringOrderSchema = z.object({
  /** The doc id, filled in when read (WithId). */
  id: z.string().optional(),
  userId: z.string(),
  ringSize: z
    .number()
    .int()
    .refine((n) => (RING_SIZES as readonly number[]).includes(n), {
      message: "Not a size we sell",
    }),
  status: ringOrderStatusSchema,
  amountCents: z.number().int().nonnegative(),
  currency: z.string(),
  stripeSessionId: z.string(),
  /** Stripe-hosted checkout page; absent once the session is over. */
  checkoutUrl: z.string().optional(),
  /** Amount actually charged, after any promo code. Set when paid. */
  amountPaidCents: z.number().int().nonnegative().optional(),
  shipping: ringShippingAddressSchema.optional(),
  trackingNumber: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
  paidAt: timestampSchema.optional(),
  shippedAt: timestampSchema.optional(),
  deliveredAt: timestampSchema.optional(),
});
export type RingOrder = z.infer<typeof ringOrderSchema>;

/** An order still on its way to the person (not finished, dropped or abandoned). */
export function ringOrderInProgress(status: RingOrderStatus): boolean {
  return status !== "delivered" && status !== "cancelled" && status !== "expired";
}
