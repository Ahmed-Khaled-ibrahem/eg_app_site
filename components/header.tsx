"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import type { Dictionary } from "@/content/en";
import { localePath, type Locale } from "@/content/locale";

type Props = { locale: Locale; nav: Dictionary["nav"]; switchTo: string };

export function Header({ locale, nav, switchTo }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();
  const englishPath = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  const other: Locale = locale === "en" ? "ar" : "en";
  const switchLink = (
    <Link
      href={localePath(other, englishPath)}
      hrefLang={other}
      lang={other}
      className={`border border-white/40 px-3.5 py-2 leading-none hover:border-sun hover:text-sun ${other === "ar" ? "font-arabic" : ""}`}
    >
      {switchTo}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 bg-night text-white">
      <div className="shell flex h-20 items-center justify-between">
        <Link href={localePath(locale, "/")} onClick={close} aria-label={nav.homeLabel}>
          <Logo />
        </Link>

        <nav aria-label={nav.primary} className="hidden items-center gap-8 md:flex">
          {nav.items.map((item) => (
            <Link key={item.path} href={localePath(locale, item.path)} className="py-2 hover:text-sun">
              {item.label}
            </Link>
          ))}
          {switchLink}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {switchLink}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.close : nav.open}
          onClick={() => setOpen(!open)}
          className="-me-3 grid size-12 place-items-center"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={nav.mobile}
        hidden={!open}
        className="border-t border-white/15 md:hidden"
      >
        <ul className="shell py-3">
          {[...nav.items, ...nav.legal].map((item) => (
            <li key={item.path}>
              <Link href={localePath(locale, item.path)} onClick={close} className="block py-3">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
