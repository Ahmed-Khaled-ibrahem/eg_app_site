import type { MetadataRoute } from "next";
import { localePath, type Locale } from "@/content/locale";
import { SITE } from "@/content/site";

const PATHS = ["/", "/privacy-policy", "/refund", "/terms", "/contact"];
const LOCALES: Locale[] = ["en", "ar"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: Locale, path: string) => new URL(localePath(locale, path), SITE.url).href;
  return PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: url(locale, path),
      alternates: { languages: { en: url("en", path), ar: url("ar", path) } },
    })),
  );
}
