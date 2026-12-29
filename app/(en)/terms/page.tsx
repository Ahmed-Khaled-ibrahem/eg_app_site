import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { alternates } from "@/content/i18n";
import { terms } from "@/content/legal/en/terms";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: alternates("en", "/terms"),
};

export default function Page() {
  return <LegalPage locale="en" document={terms} />;
}
