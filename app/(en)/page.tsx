import type { Metadata } from "next";
import { Home } from "@/components/home";
import { alternates } from "@/content/i18n";

export const metadata: Metadata = { alternates: alternates("en", "/") };

export default function EnglishHome() {
  return <Home locale="en" />;
}
