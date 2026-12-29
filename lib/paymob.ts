import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { deposit, DEPOSIT_PERCENT, type PackageId } from "./packages";

const API = "https://accept.paymob.com/v1/intention/";
const CHECKOUT = "https://eg.checkout.paymob.com/";

export type Customer = { first: string; last: string; email: string; phone: string };

function credentials() {
  const secretKey = process.env.PAYMOB_SECRET_KEY;
  const publicKey = process.env.PAYMOB_PUBLIC_KEY;
  const hmacSecret = process.env.PAYMOB_HMAC_SECRET;
  const methods = (process.env.PAYMOB_INTEGRATION_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .map((id) => (/^\d+$/.test(id) ? Number(id) : id));
  if (!secretKey || !publicKey || !hmacSecret || !methods.length) return null;
  return { secretKey, publicKey, methods };
}

export function paymentsEnabled() {
  return credentials() !== null;
}

/** Creates a payment intention and returns the Paymob page to send the customer to. */
export async function createCheckout(id: PackageId, customer: Customer, returnUrl: string) {
  const keys = credentials();
  if (!keys) throw new Error("Paymob environment variables are not set");

  const amount = deposit(id) * 100; // Paymob expects piastres
  const response = await fetch(API, {
    method: "POST",
    headers: { Authorization: `Token ${keys.secretKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount,
      currency: "EGP",
      payment_methods: keys.methods,
      items: [{ name: `${id} package - ${DEPOSIT_PERCENT}% deposit`, amount, quantity: 1 }],
      billing_data: {
        first_name: customer.first,
        last_name: customer.last,
        email: customer.email,
        phone_number: customer.phone,
      },
      special_reference: `${id}-${randomUUID()}`,
      expiration: 3600,
      redirection_url: returnUrl,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new Error(`Paymob returned ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  const { client_secret: clientSecret } = await response.json();
  if (typeof clientSecret !== "string" || !clientSecret) {
    throw new Error("Paymob response had no client_secret");
  }
  return `${CHECKOUT}?${new URLSearchParams({ publicKey: keys.publicKey, clientSecret })}`;
}

type Query = Record<string, string | string[] | undefined>;

/** Order matters: this is the sequence Paymob signs. */
const SIGNED_FIELDS = [
  "amount_cents",
  "created_at",
  "currency",
  "error_occured",
  "has_parent_transaction",
  "id",
  "integration_id",
  "is_3d_secure",
  "is_auth",
  "is_capture",
  "is_refunded",
  "is_standalone_payment",
  "is_voided",
  "order",
  "owner",
  "pending",
  "source_data.pan",
  "source_data.sub_type",
  "source_data.type",
  "success",
];

export type PaymentResult =
  | { status: "unverified" }
  | { status: "paid" | "pending" | "failed"; id: string; amount: number };

/** Reads the query Paymob adds to the return URL, trusting it only if the signature matches. */
export function readResult(query: Query): PaymentResult {
  const secret = process.env.PAYMOB_HMAC_SECRET;
  const received = query.hmac;
  if (!secret || typeof received !== "string") return { status: "unverified" };

  const values = SIGNED_FIELDS.map((field) =>
    field === "order" ? (query.order ?? query.order_id) : query[field],
  );
  if (values.some((value) => typeof value !== "string")) return { status: "unverified" };

  const expected = createHmac("sha512", secret).update(values.join("")).digest();
  const actual = Buffer.from(received, "hex");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return { status: "unverified" };
  }

  const settled =
    query.success === "true" && query.is_voided === "false" && query.is_refunded === "false";
  return {
    status: query.pending === "true" ? "pending" : settled ? "paid" : "failed",
    id: String(query.id),
    amount: Number(query.amount_cents) / 100,
  };
}
