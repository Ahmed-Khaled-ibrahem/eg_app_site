export type Locale = "en" | "ar";

/** English lives at the root, Arabic under /ar. `path` is the English path, e.g. "/#faq". */
export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  return `/ar${path.replace(/^\/(?=#|$)/, "")}`;
}
