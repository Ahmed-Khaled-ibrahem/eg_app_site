import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { alternates } from "@/content/i18n";
import { privacyPolicy } from "@/content/legal/en/privacy-policy";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  alternates: alternates("en", "/privacy-policy"),
};

export default function Page() {
  return <LegalPage locale="en" document={privacyPolicy} />;
}
