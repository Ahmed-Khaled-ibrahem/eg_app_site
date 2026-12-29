"use client";

import { useActionState } from "react";
import { startCheckout, type CheckoutState } from "@/app/checkout-action";
import type { Dictionary } from "@/content/en";
import type { Locale } from "@/content/locale";
import { CONTACT } from "@/content/site";
import type { PackageId } from "@/lib/packages";

const INITIAL: CheckoutState = { status: "idle" };
const INPUT = "w-full border border-[#8b8fa8] bg-white px-3.5 py-3 text-ink focus:border-brand";

type Props = { id: PackageId; locale: Locale; t: Dictionary["checkout"]; payLabel: string; enabled: boolean };

export function CheckoutForm({ id, locale, t, payLabel, enabled }: Props) {
  const [state, action, pending] = useActionState(startCheckout, INITIAL);
  const fields = [
    { name: "first", label: t.first, type: "text", autoComplete: "given-name", max: 50 },
    { name: "last", label: t.last, type: "text", autoComplete: "family-name", max: 50 },
    { name: "email", label: t.email, type: "email", autoComplete: "email", max: 254 },
    { name: "phone", label: t.phone, type: "tel", autoComplete: "tel", max: 30 },
  ] as const;

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="package" value={id} />
      <input type="hidden" name="locale" value={locale} />
      {fields.map((field) => (
        <label key={field.name}>
          <span className="mb-2 block font-semibold text-ink">{field.label}</span>
          <input
            type={field.type}
            name={field.name}
            required
            maxLength={field.max}
            autoComplete={field.autoComplete}
            defaultValue={state.values?.[field.name]}
            dir={field.type === "text" ? "auto" : "ltr"}
            className={`${INPUT} rtl:text-right`}
          />
        </label>
      ))}
      {state.status === "error" && (
        <p
          role="alert"
          className="border-s-4 border-red-700 bg-red-50 p-4 text-red-800 sm:col-span-2"
        >
          {t.errors[state.error]}
          {state.error === "unavailable" && (
            <>
              {" "}
              <a href={`mailto:${CONTACT.email}`} className="underline">
                {CONTACT.email}
              </a>
            </>
          )}
        </p>
      )}
      <button
        disabled={pending || !enabled}
        className="bg-brand px-8 py-4 font-heading text-lg font-semibold text-white enabled:hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {pending ? t.redirecting : payLabel}
      </button>
    </form>
  );
}
