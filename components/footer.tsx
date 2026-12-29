import Link from "next/link";
import { Logo } from "@/components/logo";
import { DICTIONARIES } from "@/content/i18n";
import { localePath, type Locale } from "@/content/locale";
import { CONTACT } from "@/content/site";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, contact, copyright } = DICTIONARIES[locale];
  return (
    <footer className="text-white">
      <div className="bg-linear-to-r from-[#0a6fc2] to-[#7a35c4]">
        <div className="shell grid gap-10 py-12 md:grid-cols-[1fr_2fr_1fr] md:items-center">
          <Logo />
          <div id="contact">
            <h2 className="mb-3 text-xl font-semibold text-white">{contact.title}</h2>
            <address className="space-y-1 not-italic">
              <p>
                <strong>{contact.email} :</strong>{" "}
                <a href={`mailto:${CONTACT.email}`} className="break-words hover:underline">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <strong>{contact.phone} :</strong>{" "}
                <a href={`tel:${CONTACT.phone}`} dir="ltr" className="hover:underline">
                  {CONTACT.phone}
                </a>
              </p>
              <p>
                <strong>{contact.addressLabel} :</strong> {contact.address}
              </p>
            </address>
          </div>
          <nav aria-label={nav.footer}>
            <ul>
              {nav.legal.map((item) => (
                <li key={item.path}>
                  <Link href={localePath(locale, item.path)} className="block py-1.5 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <p className="bg-night px-5 py-5 text-center text-sm font-semibold">
        {copyright}
      </p>
    </footer>
  );
}
