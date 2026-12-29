import type { Metadata } from "next";
import { CheckoutResult } from "@/components/checkout-result";
import { DICTIONARIES } from "@/content/i18n";

export const metadata: Metadata = {
  title: DICTIONARIES.en.checkout.resultTitle,
  robots: { index: false },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function Page({ searchParams }: Props) {
  return <CheckoutResult locale="en" searchParams={searchParams} />;
}
