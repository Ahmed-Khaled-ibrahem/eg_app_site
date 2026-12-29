import type { Metadata } from "next";
import { Cairo, Open_Sans, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { DICTIONARIES } from "@/content/i18n";
import type { Locale } from "@/content/locale";
import { SITE } from "@/content/site";
import "@/app/globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"] });
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  preload: false,
});

export function documentMetadata(locale: Locale): Metadata {
  const t = DICTIONARIES[locale];
  return {
    metadataBase: new URL(SITE.url),
    title: { default: `${SITE.name} — ${t.tagline}`, template: `%s — ${SITE.name}` },
    description: t.description,
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: t.ogLocale,
      images: ["/icon.png"],
    },
  };
}

/** The html shell shared by the English and Arabic root layouts. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = DICTIONARIES[locale];
  return (
    <html
      lang={locale}
      dir={t.dir}
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${openSans.variable} ${cairo.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only z-50 bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t.skip}
        </a>
        <Header locale={locale} nav={t.nav} switchTo={t.switchTo} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
