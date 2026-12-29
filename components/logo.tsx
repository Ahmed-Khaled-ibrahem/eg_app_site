import { SITE } from "@/content/site";

/** Wordmark. Its short form, "e.", is app/icon.png and app/favicon.ico. */
export function Logo() {
  return (
    <span
      role="img"
      dir="ltr"
      aria-label={SITE.name}
      className="inline-block font-logo text-4xl leading-none font-bold tracking-[-0.04em] text-white"
    >
      egapp<span className="text-sun">.</span>
    </span>
  );
}
