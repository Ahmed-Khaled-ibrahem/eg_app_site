import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { alternates } from "@/content/i18n";
import { refundPolicy } from "@/content/legal/ar/refund";

export const metadata: Metadata = {
  title: refundPolicy.title,
  description: refundPolicy.description,
  alternates: alternates("ar", "/refund"),
};

export default function Page() {
  return <LegalPage locale="ar" document={refundPolicy} />;
}
