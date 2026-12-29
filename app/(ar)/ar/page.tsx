import type { Metadata } from "next";
import { Home } from "@/components/home";
import { alternates } from "@/content/i18n";

export const metadata: Metadata = { alternates: alternates("ar", "/") };

export default function ArabicHome() {
  return <Home locale="ar" />;
}
