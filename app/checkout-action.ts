"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { localePath, type Locale } from "@/content/locale";
import { SITE } from "@/content/site";
import { isPackageId } from "@/lib/packages";
import { createCheckout, type Customer } from "@/lib/paymob";

export type CheckoutState =
  | { status: "idle"; values?: undefined }
  | { status: "error"; error: "required" | "email" | "phone" | "unavailable"; values: Customer };

export async function startCheckout(
  _previous: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const read = (key: string, limit: number) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim().slice(0, limit) : "";
  };
  const values: Customer = {
    first: read("first", 50),
    last: read("last", 50),
    email: read("email", 254),
    phone: read("phone", 30),
  };
  const fail = (error: Extract<CheckoutState, { status: "error" }>["error"]): CheckoutState => ({
    status: "error",
    error,
    values,
  });

  const id = formData.get("package");
  const locale: Locale = formData.get("locale") === "ar" ? "ar" : "en";
  if (!isPackageId(id)) return fail("unavailable");
  if (Object.values(values).some((value) => !value)) return fail("required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return fail("email");
  const phone = values.phone.replace(/[\s().-]/g, "");
  if (!/^\+?\d{8,15}$/.test(phone)) return fail("phone");

  // Next.js has already checked that Origin matches this host.
  const origin = (await headers()).get("origin") ?? SITE.url;
  const returnUrl = new URL(localePath(locale, "/checkout/result"), origin).href;

  let checkoutUrl: string;
  try {
    checkoutUrl = await createCheckout(id, { ...values, phone }, returnUrl);
  } catch (error) {
    console.error("Checkout failed:", error);
    return fail("unavailable");
  }
  redirect(checkoutUrl);
}
