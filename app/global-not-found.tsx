import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/document";

export const metadata: Metadata = { title: "Page not found — egApp" };

export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <div className="shell py-24 text-center">
        <h1 className="text-4xl">Page not found</h1>
        <p lang="ar" dir="rtl" className="mt-3 font-arabic text-2xl">
          الصفحة غير موجودة
        </p>
        <p className="mt-8 flex justify-center gap-8 text-brand underline">
          <Link href="/">Home</Link>
          <Link href="/ar" lang="ar" className="font-arabic">
            الرئيسية
          </Link>
        </p>
      </div>
    </Document>
  );
}
