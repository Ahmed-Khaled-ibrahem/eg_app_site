"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";
import type { Dictionary } from "@/content/en";
import { CONTACT } from "@/content/site";

const INITIAL: ContactState = { status: "idle" };
const INPUT =
  "w-full border border-[#8b8fa8] bg-white px-3.5 py-3 text-ink focus:border-brand";

export function ContactForm({ t }: { t: Dictionary["form"] }) {
  const [state, action, pending] = useActionState(sendMessage, INITIAL);

  if (state.status === "sent") {
    return (
      <p role="status" className="bg-white p-6 text-lg text-ink">
        {t.sent}
      </p>
    );
  }

  const values = state.values;
  return (
    <form action={action} className="grid gap-6">
      <fieldset className="max-w-2xl">
        <legend className="mb-2 font-semibold text-ink">{t.name} *</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <input
              name="first"
              required
              maxLength={100}
              autoComplete="given-name"
              defaultValue={values?.first}
              className={`${INPUT} mb-1 text-base`}
            />
            {t.first}
          </label>
          <label className="text-sm">
            <input
              name="last"
              required
              maxLength={100}
              autoComplete="family-name"
              defaultValue={values?.last}
              className={`${INPUT} mb-1 text-base`}
            />
            {t.last}
          </label>
        </div>
      </fieldset>

      <label className="max-w-2xl">
        <span className="mb-2 block font-semibold text-ink">{t.email} *</span>
        <input
          type="email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={values?.email}
          className={INPUT}
        />
      </label>

      <label>
        <span className="mb-2 block font-semibold text-ink">{t.message} *</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={5000}
          defaultValue={values?.message}
          className={INPUT}
        />
      </label>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div hidden>
        <input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="border-s-4 border-red-700 bg-red-50 p-4 text-red-800">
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
        disabled={pending}
        className="justify-self-start bg-brand px-8 py-3.5 font-heading font-medium text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
