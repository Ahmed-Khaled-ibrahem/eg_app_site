import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { alternates, DICTIONARIES } from "@/content/i18n";

export const metadata: Metadata = {
  title: DICTIONARIES.en.contact.pageTitle,
  description: DICTIONARIES.en.contact.pageText,
  alternates: alternates("en", "/contact"),
};

export default function Page() {
  return <ContactPage locale="en" />;
}
