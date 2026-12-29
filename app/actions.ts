"use server";

import { CONTACT, SITE } from "@/content/site";

type Values = { first: string; last: string; email: string; message: string };

export type ContactError = "required" | "tooLong" | "email" | "unavailable";

export type ContactState =
  | { status: "idle"; values?: undefined }
  | { status: "sent"; values?: undefined }
  | { status: "error"; error: ContactError; values: Values };

const LIMITS: Record<keyof Values, number> = {
  first: 100,
  last: 100,
  email: 254,
  message: 5000,
};

export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: keyof Values) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const values: Values = {
    first: read("first"),
    last: read("last"),
    email: read("email"),
    message: read("message"),
  };
  const fail = (error: ContactError): ContactState => ({ status: "error", error, values });

  if (formData.get("website")) return { status: "sent" };

  const keys = Object.keys(LIMITS) as (keyof Values)[];
  if (keys.some((key) => !values[key])) return fail("required");
  if (keys.some((key) => values[key].length > LIMITS[key])) {
    return fail("tooLong");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return fail("email");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY and CONTACT_FROM must be set.");
    return fail("unavailable");
  }

  const name = `${values.first} ${values.last}`.replace(/\s+/g, " ");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO || CONTACT.email],
        reply_to: values.email,
        subject: `${SITE.name}: new message from ${name}`,
        text: `Name: ${name}\nEmail: ${values.email}\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: email provider returned", response.status);
      return fail("unavailable");
    }
  } catch (error) {
    console.error("Contact form: email request failed", error);
    return fail("unavailable");
  }
  return { status: "sent" };
}
