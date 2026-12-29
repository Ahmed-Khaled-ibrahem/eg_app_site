import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout-page";
import { DICTIONARIES } from "@/content/i18n";
import { PACKAGE_IDS } from "@/lib/packages";

export const metadata: Metadata = {
  title: DICTIONARIES.ar.checkout.title,
  robots: { index: false },
};

export function generateStaticParams() {
  return PACKAGE_IDS.map((id) => ({ package: id }));
}

export default function Page({ params }: { params: Promise<{ package: string }> }) {
  return <CheckoutPage locale="ar" params={params} />;
}
