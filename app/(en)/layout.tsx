import { Document, documentMetadata } from "@/components/document";

export const metadata = documentMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
