import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { alternates } from "@/content/i18n";
import { refundPolicy } from "@/content/legal/en/refund";

export const metadata: Metadata = {
  title: refundPolicy.title,
  description: refundPolicy.description,
  alternates: alternates("en", "/refund"),
};

export default function Page() {
  return <LegalPage locale="en" document={refundPolicy} />;
}
