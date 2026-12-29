import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { alternates, DICTIONARIES } from "@/content/i18n";

export const metadata: Metadata = {
  title: DICTIONARIES.ar.contact.pageTitle,
  description: DICTIONARIES.ar.contact.pageText,
  alternates: alternates("ar", "/contact"),
};

export default function Page() {
  return <ContactPage locale="ar" />;
}
