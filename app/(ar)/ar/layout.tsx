import { Document, documentMetadata } from "@/components/document";

export const metadata = documentMetadata("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="ar">{children}</Document>;
}
