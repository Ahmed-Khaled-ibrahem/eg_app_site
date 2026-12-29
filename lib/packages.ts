export type PackageId = "starter" | "professional" | "business";

/** Full prices in EGP. Payments use these numbers; the text on the cards is in content/en.ts and content/ar.ts. */
export const PRICES: Record<PackageId, number> = {
  starter: 14_000,
  professional: 35_000,
  business: 110_000,
};

/** Share of the price charged online. The terms page promises a 50% deposit. */
export const DEPOSIT_PERCENT = 50;

export const PACKAGE_IDS = Object.keys(PRICES) as PackageId[];

export function isPackageId(value: unknown): value is PackageId {
  return typeof value === "string" && Object.hasOwn(PRICES, value);
}

export function deposit(id: PackageId) {
  return Math.round((PRICES[id] * DEPOSIT_PERCENT) / 100);
}
