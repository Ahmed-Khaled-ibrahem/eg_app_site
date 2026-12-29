import type { Metadata } from "next";
import { ar } from "./ar";
import { en, type Dictionary } from "./en";
import { localePath, type Locale } from "./locale";

export const DICTIONARIES: Record<Locale, Dictionary> = { en, ar };

export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: { en: path, ar: localePath("ar", path), "x-default": path },
  };
}
